export function validateEmail(email: string) {
  const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return isValid ? null : 'Enter a valid email address';
}

export function validatePassword(password: string) {
  if (!password) return 'Password is required';
  if (password.length < 6) return 'Password must be at least 6 characters';
  return null;
}

export function validateName(name: string) {
  if (!name) return 'Name is required';
  if (name.trim().length < 2) return 'Enter your full name';
  return null;
}
