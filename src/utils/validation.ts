// Validation utilities for forms across the application

export interface ValidationResult {
  isValid: boolean;
  message?: string;
}

export interface FormErrors {
  [key: string]: string;
}

// Email validation
export const validateEmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email is required' };
  }

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'Please enter a valid email address' };
  }

  return { isValid: true };
};

// Gmail validation (for registration)
export const validateGmail = (email: string): ValidationResult => {
  if (!email.trim()) {
    return { isValid: false, message: 'Email is required' };
  }

  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  if (!gmailRegex.test(email)) {
    return { isValid: false, message: 'Only Gmail addresses are allowed' };
  }

  return { isValid: true };
};

// Password validation
export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return { isValid: false, message: 'Password is required' };
  }

  if (password.length < 8) {
    return { isValid: false, message: 'Password must be at least 8 characters long' };
  }

  if (!/[A-Z]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one uppercase letter' };
  }

  if (!/[a-z]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one lowercase letter' };
  }

  if (!/[0-9]/.test(password)) {
    return { isValid: false, message: 'Password must contain at least one number' };
  }

  return { isValid: true };
};

// Confirm password validation
export const validateConfirmPassword = (password: string, confirmPassword: string): ValidationResult => {
  if (!confirmPassword) {
    return { isValid: false, message: 'Please confirm your password' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, message: 'Passwords do not match' };
  }

  return { isValid: true };
};

// Name validation
export const validateName = (name: string): ValidationResult => {
  if (!name.trim()) {
    return { isValid: false, message: 'Name is required' };
  }

  if (name.length < 2) {
    return { isValid: false, message: 'Name must be at least 2 characters long' };
  }

  // Allow only letters and spaces
  const nameRegex = /^[a-zA-Z]+(\s[a-zA-Z]+)*$/;
  if (!nameRegex.test(name.trim())) {
    return { isValid: false, message: 'Name should not contain numbers or special characters' };
  }

  return { isValid: true };
};

// Phone validation
export const validatePhone = (phone: string): ValidationResult => {
  if (!phone.trim()) {
    return { isValid: false, message: 'Phone number is required' };
  }

  // Indian phone validation (exactly 10 digits)
  const phoneRegex = /^[6-9]\d{9}$/;
  const cleanPhone = phone.replace(/[\s\-\(\)]/g, '');

  if (!phoneRegex.test(cleanPhone)) {
    return { isValid: false, message: 'Please enter a valid 10-digit Indian phone number' };
  }

  return { isValid: true };
};

// Required field validation
export const validateRequired = (value: string, fieldName: string): ValidationResult => {
  if (!value.trim()) {
    return { isValid: false, message: `${fieldName} is required` };
  }

  return { isValid: true };
};

// Minimum length validation
export const validateMinLength = (value: string, minLength: number, fieldName: string): ValidationResult => {
  if (value.length < minLength) {
    return { isValid: false, message: `${fieldName} must be at least ${minLength} characters long` };
  }

  return { isValid: true };
};

// Address validation
export const validateAddress = (address: string): ValidationResult => {
  if (!address.trim()) {
    return { isValid: false, message: 'Address is required' };
  }

  if (address.length < 10) {
    return { isValid: false, message: 'Please provide a complete address' };
  }

  return { isValid: true };
};

// City validation
export const validateCity = (city: string): ValidationResult => {
  if (!city.trim()) {
    return { isValid: false, message: 'City is required' };
  }

  const cityRegex = /^[a-zA-Z]+(\s[a-zA-Z]+)*$/;
  if (!cityRegex.test(city.trim())) {
    return { isValid: false, message: 'City name should only contain letters and spaces' };
  }

  return { isValid: true };
};

// State validation
export const validateState = (state: string): ValidationResult => {
  if (!state.trim()) {
    return { isValid: false, message: 'State is required' };
  }

  const stateRegex = /^[a-zA-Z]+(\s[a-zA-Z]+)*$/;
  if (!stateRegex.test(state.trim())) {
    return { isValid: false, message: 'State name should only contain letters and spaces' };
  }

  return { isValid: true };
};

// ZIP/Postal code validation
export const validateZipCode = (zipCode: string, country: string = 'India'): ValidationResult => {
  if (!zipCode.trim()) {
    return { isValid: false, message: 'ZIP/Postal code is required' };
  }

  // Indian PIN code validation (exactly 6 digits)
  if (country === 'India') {
    const pinCodeRegex = /^\d{6}$/;
    if (!pinCodeRegex.test(zipCode.trim())) {
      return { isValid: false, message: 'PIN code must be exactly 6 digits' };
    }
  } else {
    // Basic validation for other countries
    if (zipCode.length < 3) {
      return { isValid: false, message: 'Please enter a valid ZIP/Postal code' };
    }
  }

  return { isValid: true };
};

// Card number validation (basic)
export const validateCardNumber = (cardNumber: string): ValidationResult => {
  if (!cardNumber.trim()) {
    return { isValid: false, message: 'Card number is required' };
  }

  // Remove spaces and dashes
  const cleanNumber = cardNumber.replace(/[\s\-]/g, '');

  // Specific length check (exactly 12 digits)
  if (cleanNumber.length !== 12) {
    return { isValid: false, message: 'Card number must be exactly 12 digits' };
  }

  // Check if all characters are digits
  if (!/^\d+$/.test(cleanNumber)) {
    return { isValid: false, message: 'Card number should only contain digits' };
  }

  return { isValid: true };
};

// Account number validation (10 digits)
export const validateAccountNumber = (accountNumber: string): ValidationResult => {
  if (!accountNumber.trim()) {
    return { isValid: false, message: 'Account number is required' };
  }

  if (!/^\d{10}$/.test(accountNumber.replace(/\s/g, ''))) {
    return { isValid: false, message: 'Account number must be exactly 10 digits' };
  }

  return { isValid: true };
};

// Expiry date validation
export const validateExpiryDate = (expiryDate: string): ValidationResult => {
  if (!expiryDate.trim()) {
    return { isValid: false, message: 'Expiry date is required' };
  }

  const expiryRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;
  if (!expiryRegex.test(expiryDate)) {
    return { isValid: false, message: 'Please enter expiry date in MM/YY format' };
  }

  const [month, year] = expiryDate.split('/');
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear() % 100;
  const currentMonth = currentDate.getMonth() + 1;

  const expMonth = parseInt(month, 10);
  const expYear = parseInt(year, 10);

  if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
    return { isValid: false, message: 'Card has expired' };
  }

  return { isValid: true };
};

// CVV validation
export const validateCVV = (cvv: string): ValidationResult => {
  if (!cvv.trim()) {
    return { isValid: false, message: 'CVV is required' };
  }

  if (!/^\d{3}$/.test(cvv)) {
    return { isValid: false, message: 'CVV must be exactly 3 digits' };
  }

  return { isValid: true };
};

// Form validation helper
export const validateForm = (fields: { [key: string]: any }, rules: { [key: string]: (value: any) => ValidationResult }): FormErrors => {
  const errors: FormErrors = {};

  Object.keys(rules).forEach(fieldName => {
    const validation = rules[fieldName](fields[fieldName]);
    if (!validation.isValid) {
      errors[fieldName] = validation.message || `${fieldName} is invalid`;
    }
  });

  return errors;
};

// Check if form has any errors
export const hasFormErrors = (errors: FormErrors): boolean => {
  return Object.keys(errors).length > 0;
};
