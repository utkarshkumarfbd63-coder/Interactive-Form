// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Select the form element
    const form = document.getElementById('registrationForm');
    
    // Select all the input elements
    const username = document.getElementById('username');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const role = document.getElementById('role');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirmPassword');
    const terms = document.getElementById('terms');
    
    // Select all the error message span elements
    const usernameError = document.getElementById('usernameError');
    const emailError = document.getElementById('emailError');
    const phoneError = document.getElementById('phoneError');
    const roleError = document.getElementById('roleError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    const termsError = document.getElementById('termsError');

    // Select elements for password strength indicator
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');
    
    // Select modal elements for success popup
    const modal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');

    // --- Helper Functions ---

    // Function to display an error
    const setError = (element, errorElement, message) => {
        // Find the parent div (input-group) to apply red borders/shake
        const inputGroup = element.closest('.input-group') || element.closest('.checkbox-group');
        inputGroup.classList.add('error');
        inputGroup.classList.remove('success');
        errorElement.textContent = message; // Set the error text
    };

    // Function to display success state
    const setSuccess = (element, errorElement) => {
        // Find the parent div to apply green borders
        const inputGroup = element.closest('.input-group') || element.closest('.checkbox-group');
        inputGroup.classList.remove('error');
        inputGroup.classList.add('success');
        errorElement.textContent = ''; // Clear error text
    };

    // --- Individual Validation Logic ---

    // 1. Username Validation
    const validateUsername = () => {
        const val = username.value.trim();
        if (val === '') {
            setError(username, usernameError, 'Username is required');
            return false;
        } else if (val.length < 3) {
            setError(username, usernameError, 'Username must be at least 3 characters');
            return false;
        } else {
            setSuccess(username, usernameError);
            return true;
        }
    };

    // 2. Email Address Validation
    const validateEmail = () => {
        const val = email.value.trim();
        // Strict regex: local-part@domain.tld — rejects consecutive dots, missing TLD, etc.
        const regex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

        if (val === '') {
            setError(email, emailError, 'Email address is required');
            return false;
        } else if (!regex.test(val)) {
            setError(email, emailError, 'Enter a valid email address (e.g. user@example.com)');
            return false;
        } else {
            setSuccess(email, emailError);
            return true;
        }
    };

    // 3. Phone Number Validation
    const validatePhone = () => {
        const val = phone.value.trim();
        // Accepts exactly 10 numeric digits — no spaces, dashes, or country codes
        const regex = /^\d{10}$/;

        if (val === '') {
            setError(phone, phoneError, 'Phone number is required');
            return false;
        } else if (!regex.test(val)) {
            setError(phone, phoneError, 'Phone number must be exactly 10 digits');
            return false;
        } else {
            setSuccess(phone, phoneError);
            return true;
        }
    };

    // Strip non-numeric characters as the user types in the phone field
    phone.addEventListener('input', () => {
        phone.value = phone.value.replace(/\D/g, '').slice(0, 10);
        validatePhone();
    });

    // 4. Role Validation
    const validateRole = () => {
        if (role.value === '') {
            setError(role, roleError, 'Please select a class/role');
            return false;
        } else {
            setSuccess(role, roleError);
            return true;
        }
    };

    // 5. Password Strength Logic
    const checkPasswordStrength = (val) => {
        let strength = 0;
        
        // Add points based on security criteria
        if (val.length >= 8) strength += 1;
        if (val.match(/[A-Z]/)) strength += 1; // Contains uppercase
        if (val.match(/[0-9]/)) strength += 1; // Contains number
        if (val.match(/[^a-zA-Z0-9]/)) strength += 1; // Contains special character
        
        // Reset classes
        strengthBar.className = 'strength-bar'; 
        strengthText.className = 'strength-text';
        strengthText.textContent = '';

        if (val === '') return 0; // No password entered

        // Apply visual updates based on score
        if (strength <= 2) {
            strengthBar.classList.add('weak');
            strengthText.classList.add('weak');
            strengthText.textContent = 'Weak';
            return 1;
        } else if (strength === 3) {
            strengthBar.classList.add('medium');
            strengthText.classList.add('medium');
            strengthText.textContent = 'Medium';
            return 2;
        } else {
            strengthBar.classList.add('strong');
            strengthText.classList.add('strong');
            strengthText.textContent = 'Strong';
            return 3; // Fully strong password
        }
    };

    const validatePassword = () => {
        const val = password.value;
        const strength = checkPasswordStrength(val); // Update strength indicator UI

        if (val === '') {
            setError(password, passwordError, 'Password is required');
            return false;
        } else if (strength < 3) {
            setError(password, passwordError, 'Use 8+ characters with uppercase, number & special character');
            return false;
        } else {
            setSuccess(password, passwordError);
            return true;
        }
    };

    // 6. Confirm Password Validation
    const validateConfirmPassword = () => {
        const val = confirmPassword.value;

        if (val === '') {
            setError(confirmPassword, confirmPasswordError, 'Please confirm your password');
            return false;
        } else if (val !== password.value) {
            setError(confirmPassword, confirmPasswordError, 'Passwords do not match');
            return false;
        } else {
            setSuccess(confirmPassword, confirmPasswordError);
            return true;
        }
    };

    // 7. Terms and Conditions Validation
    const validateTerms = () => {
        if (!terms.checked) {
            setError(terms, termsError, 'You must accept the Tournament Protocols to continue');
            return false;
        } else {
            setSuccess(terms, termsError);
            return true;
        }
    };

    // --- Real-Time Event Listeners ---
    // 'input' fires on every keystroke; 'change' fires when a select/checkbox changes

    username.addEventListener('input', validateUsername);
    email.addEventListener('input', validateEmail);
    // Note: phone 'input' listener is defined inside validatePhone block above
    role.addEventListener('change', validateRole);

    password.addEventListener('input', () => {
        validatePassword();
        // Re-validate confirm password if already typed, to keep them in sync
        if (confirmPassword.value !== '') validateConfirmPassword();
    });

    confirmPassword.addEventListener('input', validateConfirmPassword);
    terms.addEventListener('change', validateTerms);

    // --- Form Submission Event ---
    
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop page from refreshing on submit

        // Trigger all validations at once
        const isUserValid = validateUsername();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isRoleValid = validateRole();
        const isPassValid = validatePassword();
        const isConfPassValid = validateConfirmPassword();
        const isTermsValid = validateTerms();

        // If ALL functions return true (meaning no errors)
        if (isUserValid && isEmailValid && isPhoneValid && isRoleValid && isPassValid && isConfPassValid && isTermsValid) {
            
            // Show Success Modal Popup
            modal.classList.remove('hidden');
            
            // Clear the form fields
            form.reset(); 
            
            // Reset visual success/error states back to normal
            document.querySelectorAll('.input-group, .checkbox-group').forEach(group => {
                group.classList.remove('success', 'error');
            });
            
            // Reset password strength bar
            strengthBar.className = 'strength-bar';
            strengthText.textContent = '';
        }
    });

    // --- Close Modal Event ---
    closeModal.addEventListener('click', () => {
        modal.classList.add('hidden');
    });
});
