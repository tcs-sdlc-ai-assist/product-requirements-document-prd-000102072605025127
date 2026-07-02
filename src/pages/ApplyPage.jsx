import React, { useState } from 'react';
import Header from '../components/Header';
import { validateSubmission, DEPARTMENTS } from '../utils/validationUtils';
import { addSubmission, isDuplicateEmail } from '../utils/localStorageUtils';

const INITIAL_FORM_DATA = {
  fullName: '',
  email: '',
  mobile: '',
  department: '',
};

function ApplyPage() {
  const [formData, setFormData] = useState({ ...INITIAL_FORM_DATA });
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [generalError, setGeneralError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    setSuccessMessage('');
    setGeneralError('');

    const result = validateSubmission(formData);

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    if (isDuplicateEmail(formData.email)) {
      setGeneralError('This email has already been submitted.');
      return;
    }

    try {
      addSubmission(formData);
      setSuccessMessage('Application submitted successfully!');
      setFormData({ ...INITIAL_FORM_DATA });
    } catch (err) {
      setGeneralError(err.message || 'An unexpected error occurred.');
    }
  };

  return (
    <>
      <Header />
      <div className="container">
        <section style={{ paddingTop: '32px', paddingBottom: '32px' }}>
          <h1>Apply Now</h1>
          <p>Fill out the form below to express your interest in joining our team.</p>

          {successMessage && (
            <div className="success-message" role="status" aria-live="polite">
              {successMessage}
            </div>
          )}

          <form className="apply-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">
                Full Name *
              </label>
              <input
                className="form-input"
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.fullName ? 'true' : undefined}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              {errors.fullName && (
                <p className="form-error" role="alert" id="fullName-error">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                Email *
              </label>
              <input
                className="form-input"
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.email ? 'true' : undefined}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p className="form-error" role="alert" id="email-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="mobile">
                Mobile *
              </label>
              <input
                className="form-input"
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.mobile ? 'true' : undefined}
                aria-describedby={errors.mobile ? 'mobile-error' : undefined}
              />
              {errors.mobile && (
                <p className="form-error" role="alert" id="mobile-error">
                  {errors.mobile}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="department">
                Department *
              </label>
              <select
                className="form-select"
                id="department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                aria-required="true"
                aria-invalid={errors.department ? 'true' : undefined}
                aria-describedby={errors.department ? 'department-error' : undefined}
              >
                <option value="">Select Department</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="form-error" role="alert" id="department-error">
                  {errors.department}
                </p>
              )}
            </div>

            {generalError && (
              <div className="error-message" role="alert" aria-live="assertive">
                {generalError}
              </div>
            )}

            <button className="btn btn-primary" type="submit">
              Submit Application
            </button>
          </form>
        </section>
      </div>
    </>
  );
}

export default ApplyPage;
