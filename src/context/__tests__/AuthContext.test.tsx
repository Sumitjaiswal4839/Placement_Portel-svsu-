import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { AuthProvider, useAuth } from '../AuthContext';
import { MemoryRouter } from 'react-router-dom';

// Mock Firebase
vi.mock('../../lib/firebase', () => ({
  auth: {},
  db: {}
}));

const mockOnAuthStateChanged = vi.fn();
const mockSignInWithEmailAndPassword = vi.fn();
const mockSignOut = vi.fn();

vi.mock('firebase/auth', () => ({
  onAuthStateChanged: (auth: any, callback: any) => mockOnAuthStateChanged(auth, callback),
  signInWithEmailAndPassword: (...args: any) => mockSignInWithEmailAndPassword(...args),
  signOut: (...args: any) => mockSignOut(...args),
  createUserWithEmailAndPassword: vi.fn(),
}));

const mockOnSnapshot = vi.fn();

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  setDoc: vi.fn(),
  onSnapshot: (...args: any) => mockOnSnapshot(...args),
}));

// Test component to consume AuthContext
const TestComponent = () => {
  const { currentUser, userProfile, login, logout, loading, isStudent, isAdmin } = useAuth();
  
  if (loading) return <div>Loading Auth...</div>;
  
  return (
    <div>
      <div data-testid="user-status">{currentUser ? 'Logged In' : 'Logged Out'}</div>
      <div data-testid="user-role">{userProfile?.role || 'No Role'}</div>
      <div data-testid="is-student">{isStudent ? 'true' : 'false'}</div>
      <div data-testid="is-admin">{isAdmin ? 'true' : 'false'}</div>
      <button onClick={() => login('test@test.com', 'password')}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

describe('AuthContext Integration', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders loading state initially, then resolves to unauthenticated', () => {
    // Simulate auth resolving to null (not logged in)
    mockOnAuthStateChanged.mockImplementation((auth, cb) => {
      cb(null); 
      return vi.fn(); // unsubscribe fn
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByTestId('user-status')).toHaveTextContent('Logged Out');
    expect(screen.getByTestId('user-role')).toHaveTextContent('No Role');
  });

  it('handles authenticated user and fetches firestore profile', async () => {
    // 1. Simulate Auth State Changed with a user
    mockOnAuthStateChanged.mockImplementation((auth, cb) => {
      cb({ uid: '123', email: 'test@svsu.ac.in' }); 
      return vi.fn(); // unsubscribe fn
    });

    // 2. Simulate Firestore returning user profile
    mockOnSnapshot.mockImplementation((docRef, cb) => {
      cb({
        exists: () => true,
        data: () => ({ role: 'student', name: 'Test Student' })
      });
      return vi.fn(); // unsubscribe fn
    });

    render(
      <MemoryRouter>
        <AuthProvider>
          <TestComponent />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByTestId('user-status')).toHaveTextContent('Logged In');
    expect(screen.getByTestId('user-role')).toHaveTextContent('student');
    expect(screen.getByTestId('is-student')).toHaveTextContent('true');
    expect(screen.getByTestId('is-admin')).toHaveTextContent('false');
  });
});
