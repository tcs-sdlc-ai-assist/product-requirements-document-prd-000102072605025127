/**
 * Session-storage utilities for HireHub admin authentication.
 *
 * All exports are named — no default export.
 */

export const AUTH_KEY = 'hirehub_admin_auth';

const ADMIN_USERNAME = 'admin';
const ADMIN_PASSWORD = 'admin';

/**
 * Check whether the current session is authenticated as admin.
 * @returns {boolean}
 */
export function isAdminAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

/**
 * Attempt to log in with the provided credentials.
 * @param {string} username
 * @param {string} password
 * @returns {boolean} true if login succeeded, false otherwise.
 */
export function loginAdmin(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    return true;
  }
  return false;
}

/**
 * Log out the current admin session.
 */
export function logoutAdmin() {
  sessionStorage.removeItem(AUTH_KEY);
}
