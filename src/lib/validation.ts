// Form checks for Sign up and Log in. Each returns an error message that says
// how to fix it, or undefined when the value is fine. No React here.

export const MIN_PASSWORD_LENGTH = 8

const NU_EMAIL = /^[^\s@]+@northeastern\.edu$/i

export function checkName(name: string): string | undefined {
  if (!name.trim()) return 'Enter your name so your group knows who you are.'
}

export function checkEmail(email: string): string | undefined {
  const value = email.trim()
  if (!value) return 'Enter your Northeastern email.'
  if (!NU_EMAIL.test(value)) return 'Use your Northeastern official email.'
}

export function checkPassword(password: string): string | undefined {
  if (!password) return 'Enter a password.'
  if (password.length < MIN_PASSWORD_LENGTH) return `Use at least ${MIN_PASSWORD_LENGTH} characters.`
}

/** Emails are saved lowercase so "Bachchani.Dinesh@Northeastern.edu" and "bachchani.dinesh@northeastern.edu" match */
export const normalizeEmail = (email: string) => email.trim().toLowerCase()
