import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../App';
import { AuthContext } from '../context/AuthContext';
import * as AuthContextModule from '../context/AuthContext';
import * as ThemeContextModule from '../context/ThemeContext';

// Mock the Auth Context
const mockAuthValue = {
  currentUser: null,
  userProfile: null,
  login: vi.fn(),
  signup: vi.fn(),
  logout: vi.fn(),
  isAdmin: false,
  isFaculty: false,
  isStudent: false,
  loading: false,
};

// Mock useAuth
vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue(mockAuthValue);

// Mock useTheme
vi.spyOn(ThemeContextModule, 'useTheme').mockReturnValue({
  isDarkMode: false,
  toggleTheme: vi.fn()
});

describe('Smoke Tests for Core Components', () => {
  it('should render the App without crashing', () => {
    const { container } = render(
      <AuthContext.Provider value={mockAuthValue}>
        <App />
      </AuthContext.Provider>
    );
    expect(container).toBeTruthy();
  });

  // More granular testing can be added here
});
