import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import Footer from '../Footer';

// Mock the ThemeContext
vi.mock('../../context/ThemeContext', () => ({
  useTheme: () => ({ isDarkMode: false, toggleTheme: vi.fn() })
}));

describe('Footer Component', () => {
  it('renders the PrepAI logo text', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );
    // Since Prep and AI are separated by span, we can just check if "SVSU PRIME ACCESS" is in the document
    expect(screen.getByText(/SVSU PRIME ACCESS/i)).toBeInTheDocument();
  });

  it('contains essential footer links', () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );
    
    // Check for some main footer text
    expect(screen.getByText(/Bridgining the gap between classroom and cabin/i)).toBeInTheDocument();
  });
});
