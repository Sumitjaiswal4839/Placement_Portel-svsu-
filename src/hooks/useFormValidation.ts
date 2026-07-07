import { useState } from 'react';
import { 
    isValidEmailFormat, 
    isInstitutionEmail, 
    isStrongPassword, 
    isValidInviteCode 
} from '../utils/validators';

export function useFormValidation() {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validate = (data: Record<string, any>, isLogin = false, isStudent = true) => {
        const errs: Record<string, string> = {};
        
        // Email Validation
        if (!data.email) {
            errs.email = 'Email is required';
        } else if (!isValidEmailFormat(data.email)) {
            errs.email = 'Invalid email format';
        } else if (!isInstitutionEmail(data.email)) {
            errs.email = 'Access Restricted: Please use your institution email (@svsu.ac.in).';
        }

        // Password Validation
        if (!data.password) {
            errs.password = 'Password is required';
        } else if (!isLogin && !isStrongPassword(data.password)) {
            errs.password = 'Password must be at least 8 chars long, include 1 uppercase, 1 lowercase, 1 number, and 1 special character.';
        }

        // Confirm Password Validation (only for registration)
        if (!isLogin) {
            if (data.password !== data.confirmPassword) {
                errs.confirmPassword = 'Passwords do not match';
            }
        }

        // Invite Code Validation (only for student registration)
        if (!isLogin && isStudent) {
            if (!data.inviteCode) {
                errs.inviteCode = 'Institution Code is required';
            } else if (!isValidInviteCode(data.inviteCode)) {
                errs.inviteCode = 'Invalid Institution Code';
            }
        }

        setErrors(errs);
        return { isValid: Object.keys(errs).length === 0, errs };
    };

    return { errors, validate, setErrors };
}
