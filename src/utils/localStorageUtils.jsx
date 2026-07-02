/**
 * Local-storage utilities for HireHub submissions.
 *
 * Submission shape:
 *   { fullName: string, email: string, mobile: string, department: string }
 *
 * All exports are named — no default export.
 */

export const STORAGE_KEY = 'hirehub_submissions';

/**
 * Retrieve all submissions from localStorage.
 * @returns {Array<{fullName: string, email: string, mobile: string, department: string}>}
 */
export function getSubmissions() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Check whether an email already exists in the submissions list (case-insensitive).
 * @param {string} email
 * @returns {boolean}
 */
export function isDuplicateEmail(email) {
  const submissions = getSubmissions();
  const normalised = email.toLowerCase();
  return submissions.some((s) => s.email.toLowerCase() === normalised);
}

/**
 * Add a new submission. Throws if the email is a duplicate.
 * @param {{fullName: string, email: string, mobile: string, department: string}} submission
 */
export function addSubmission(submission) {
  const submissions = getSubmissions();
  if (isDuplicateEmail(submission.email)) {
    throw new Error('Duplicate email');
  }
  submissions.push(submission);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

/**
 * Edit an existing submission identified by email.
 * The email field itself is read-only and cannot be changed.
 * @param {string} email
 * @param {object} updatedFields
 */
export function editSubmission(email, updatedFields) {
  const submissions = getSubmissions();
  const index = submissions.findIndex(
    (s) => s.email.toLowerCase() === email.toLowerCase(),
  );
  if (index === -1) {
    throw new Error('Submission not found');
  }
  submissions[index] = { ...submissions[index], ...updatedFields, email: submissions[index].email };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(submissions));
}

/**
 * Delete a submission by email.
 * @param {string} email
 */
export function deleteSubmission(email) {
  const submissions = getSubmissions();
  const filtered = submissions.filter(
    (s) => s.email.toLowerCase() !== email.toLowerCase(),
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
}

/**
 * Reset submissions to an empty array.
 */
export function resetSubmissions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
}

/**
 * Handle potentially corrupted localStorage data.
 * If the stored value is not a valid JSON array, reset it and return [].
 * Intended to be called on app/page mount.
 * @returns {Array<{fullName: string, email: string, mobile: string, department: string}>}
 */
export function handleCorruptedStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
    resetSubmissions();
    return [];
  } catch {
    resetSubmissions();
    return [];
  }
}
