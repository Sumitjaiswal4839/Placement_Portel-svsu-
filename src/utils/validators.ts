/**
 * validators.js
 * 
 * Provides utility functions to validate various input fields
 * across the application.
 */

// Basic email regex for formatting
export const isValidEmailFormat = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Ensure email ends with @svsu.ac.in
export const isInstitutionEmail = (email: string) => {
    return email.toLowerCase().endsWith('@svsu.ac.in');
};

// Password strength validation:
// Minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, 1 special character
export const isStrongPassword = (password: string) => {
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongPasswordRegex.test(password);
};

// Validate the invite code against a hardcoded value (or future Firestore logic)
export const isValidInviteCode = (code: string) => {
    // For now, statically require SVSU-2026. 
    // In the future, this can be an async function querying Firestore.
    return code === 'SVSU-2026';
};
