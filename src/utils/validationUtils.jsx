/**
 * Validation utilities for HireHub submission forms.
 *
 * All exports are named — no default export.
 */

/** Allowed department values. */
export const DEPARTMENTS = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'Human Resources',
];

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const MOBILE_REGEX = /^\+?\d{10,15}$/;

/**
 * Validate a submission object.
 *
 * @param {{fullName: string, email: string, mobile: string, department: string}} submission
 * @returns {{valid: boolean, errors: {fullName?: string, email?: string, mobile?: string, department?: string}}}
 */
export function validateSubmission(submission) {
  const errors = {};

  // fullName — required, non-empty after trim
  if (!submission.fullName || !submission.fullName.trim()) {
    errors.fullName = 'Full name is required';
  }

  // email — required + regex
  if (!submission.email || !submission.email.trim()) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(submission.email.trim())) {
    errors.email = 'Invalid email format';
  }

  // mobile — required + regex
  if (!submission.mobile || !submission.mobile.trim()) {
    errors.mobile = 'Mobile number is required';
  } else if (!MOBILE_REGEX.test(submission.mobile.trim())) {
    errors.mobile = 'Invalid mobile number format';
  }

  // department — required + must be in DEPARTMENTS
  if (!submission.department || !submission.department.trim()) {
    errors.department = 'Department is required';
  } else if (!DEPARTMENTS.includes(submission.department)) {
    errors.department = 'Invalid department';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
