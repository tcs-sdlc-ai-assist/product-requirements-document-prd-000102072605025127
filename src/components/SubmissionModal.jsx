import { useState, useEffect, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { validateSubmission, DEPARTMENTS } from '../utils/validationUtils';

function SubmissionModal({ submission, isOpen, onClose, onSave }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [department, setDepartment] = useState('');
  const [errors, setErrors] = useState({});

  const modalRef = useRef(null);
  const headingId = 'edit-submission-heading';

  // Pre-fill form when submission changes
  useEffect(() => {
    if (submission) {
      setFullName(submission.fullName || '');
      setEmail(submission.email || '');
      setMobile(submission.mobile || '');
      setDepartment(submission.department || '');
      setErrors({});
    }
  }, [submission]);

  // Focus trap and ESC handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus the first focusable element
    const timer = setTimeout(() => {
      if (modalRef.current) {
        const firstFocusable = modalRef.current.querySelector(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (firstFocusable) {
          firstFocusable.focus();
        }
      }
    }, 0);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isOpen, onClose]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      const formData = { fullName, email, mobile, department };
      const result = validateSubmission(formData);

      if (!result.valid) {
        setErrors(result.errors);
        return;
      }

      setErrors({});
      onSave({ fullName, mobile, department });
    },
    [fullName, email, mobile, department, onSave]
  );

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id={headingId}>Edit Submission</h2>
          <button
            type="button"
            className="btn-close"
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
        </div>

        <div className="modal-body">
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="edit-fullName">Full Name</label>
              <input
                id="edit-fullName"
                type="text"
                className={`form-input${errors.fullName ? ' input-error' : ''}`}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.fullName}
                aria-describedby={errors.fullName ? 'edit-fullName-error' : undefined}
              />
              {errors.fullName && (
                <span id="edit-fullName-error" className="error-text" role="alert">
                  {errors.fullName}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="edit-email">Email</label>
              <input
                id="edit-email"
                type="email"
                className="form-input input-muted"
                value={email}
                readOnly
                aria-required="true"
              />
            </div>

            <div className="form-group">
              <label htmlFor="edit-mobile">Mobile</label>
              <input
                id="edit-mobile"
                type="tel"
                className={`form-input${errors.mobile ? ' input-error' : ''}`}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.mobile}
                aria-describedby={errors.mobile ? 'edit-mobile-error' : undefined}
              />
              {errors.mobile && (
                <span id="edit-mobile-error" className="error-text" role="alert">
                  {errors.mobile}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="edit-department">Department</label>
              <select
                id="edit-department"
                className={`form-input${errors.department ? ' input-error' : ''}`}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-required="true"
                aria-invalid={!!errors.department}
                aria-describedby={errors.department ? 'edit-department-error' : undefined}
              >
                <option value="">Select a department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <span id="edit-department-error" className="error-text" role="alert">
                  {errors.department}
                </span>
              )}
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Save
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

SubmissionModal.propTypes = {
  submission: PropTypes.object,
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSave: PropTypes.func.isRequired,
};

export default SubmissionModal;
