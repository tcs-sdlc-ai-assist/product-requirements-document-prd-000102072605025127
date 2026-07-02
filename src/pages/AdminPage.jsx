import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/Header';
import LoginPage from './LoginPage';
import StatCard from '../components/StatCard';
import SubmissionTable from '../components/SubmissionTable';
import SubmissionModal from '../components/SubmissionModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { isAdminAuthenticated, logoutAdmin } from '../utils/sessionStorageUtils';
import {
  getSubmissions,
  editSubmission,
  deleteSubmission,
  handleCorruptedStorage,
  STORAGE_KEY,
} from '../utils/localStorageUtils';

const DEPARTMENT_COLORS = {
  Engineering: '#118AB2',
  Design: '#9B59B6',
  Marketing: '#FFD166',
  Sales: '#E67E22',
  'Human Resources': '#2D6A4F',
};

function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [corruptedWarning, setCorruptedWarning] = useState(false);

  useEffect(() => {
    if (!isAdminAuthenticated()) {
      setIsAuthenticated(false);
      return;
    }

    setIsAuthenticated(true);

    const rawBefore = localStorage.getItem(STORAGE_KEY);
    const result = handleCorruptedStorage();

    if (rawBefore !== null && result.length === 0) {
      try {
        const parsed = JSON.parse(rawBefore);
        if (!Array.isArray(parsed)) {
          setCorruptedWarning(true);
        }
      } catch {
        setCorruptedWarning(true);
      }
    }

    setSubmissions(getSubmissions());
  }, []);

  const refreshSubmissions = useCallback(() => {
    setSubmissions(getSubmissions());
  }, []);

  const closeModals = useCallback(() => {
    setShowEditModal(false);
    setShowDeleteModal(false);
    setShowViewModal(false);
    setSelectedSubmission(null);
  }, []);

  const handleView = useCallback((submission) => {
    setSelectedSubmission(submission);
    setShowViewModal(true);
  }, []);

  const handleEdit = useCallback((submission) => {
    setSelectedSubmission(submission);
    setShowEditModal(true);
  }, []);

  const handleDelete = useCallback((submission) => {
    setSelectedSubmission(submission);
    setShowDeleteModal(true);
  }, []);

  const handleSave = useCallback(
    (updatedFields) => {
      try {
        editSubmission(selectedSubmission.email, updatedFields);
        refreshSubmissions();
      } catch (err) {
        console.error('Failed to save submission:', err.message);
      }
      closeModals();
    },
    [selectedSubmission, refreshSubmissions, closeModals]
  );

  const handleConfirmDelete = useCallback(() => {
    try {
      deleteSubmission(selectedSubmission.email);
      refreshSubmissions();
    } catch (err) {
      console.error('Failed to delete submission:', err.message);
    }
    closeModals();
  }, [selectedSubmission, refreshSubmissions, closeModals]);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const departmentCounts = submissions.reduce((acc, sub) => {
    const dept = sub.department;
    if (dept) {
      acc[dept] = (acc[dept] || 0) + 1;
    }
    return acc;
  }, {});

  return (
    <>
      <Header />
      <div className="container">
        <main>
          <h1>Admin Dashboard</h1>

          {corruptedWarning && (
            <div className="warning-message" role="alert">
              Storage data was corrupted and has been reset.
            </div>
          )}

          <section className="stats-section">
            <div className="stats-grid">
              <StatCard
                title="Total Submissions"
                value={submissions.length}
                color="var(--color-primary)"
              />
              {Object.entries(departmentCounts).map(([dept, count]) => (
                <StatCard
                  key={dept}
                  title={dept}
                  value={count}
                  color={DEPARTMENT_COLORS[dept] || 'var(--color-accent)'}
                />
              ))}
            </div>
          </section>

          <section className="submissions-section">
            <h2>All Submissions</h2>
            <SubmissionTable
              submissions={submissions}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </section>

          <SubmissionModal
            isOpen={showEditModal}
            submission={selectedSubmission}
            onClose={closeModals}
            onSave={handleSave}
          />

          <ConfirmationModal
            isOpen={showDeleteModal}
            message={`Delete submission for ${selectedSubmission?.email}?`}
            onConfirm={handleConfirmDelete}
            onCancel={closeModals}
          />

          {showViewModal && selectedSubmission && (
            <div className="modal-overlay" onClick={closeModals}>
              <div
                className="modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="view-submission-heading"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="modal-header">
                  <h2 id="view-submission-heading">View Submission</h2>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={closeModals}
                    aria-label="Close"
                  >
                    &times;
                  </button>
                </div>
                <div className="modal-body">
                  <div className="form-group">
                    <span className="form-label">Full Name</span>
                    <p>{selectedSubmission.fullName}</p>
                  </div>
                  <div className="form-group">
                    <span className="form-label">Email</span>
                    <p>{selectedSubmission.email}</p>
                  </div>
                  <div className="form-group">
                    <span className="form-label">Mobile</span>
                    <p>{selectedSubmission.mobile}</p>
                  </div>
                  <div className="form-group">
                    <span className="form-label">Department</span>
                    <p>{selectedSubmission.department}</p>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModals}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </>
  );
}

export default AdminPage;
