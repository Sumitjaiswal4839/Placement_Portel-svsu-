import { useState } from 'react';

export function useFormValidation() {
    const [errors, setErrors] = useState({});

    const validate = (data) => {
        const errs = {};
        if (!data.email) errs.email = 'Email required';
        if (!data.password) errs.password = 'Password required';
        if (data.password !== data.confirmPassword) {
            errs.confirmPassword = 'Passwords do not match';
        }
        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    return { errors, validate };
}
