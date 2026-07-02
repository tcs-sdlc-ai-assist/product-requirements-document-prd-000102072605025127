import PropTypes from 'prop-types';

function SubmissionTable({ submissions, onEdit, onDelete, onView }) {
  return (
    <div className="table-wrapper">
      <table className="data-table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Mobile</th>
            <th scope="col">Department</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {submissions.length === 0 ? (
            <tr>
              <td colSpan={5} className="empty-row">
                No submissions yet
              </td>
            </tr>
          ) : (
            submissions.map((sub) => (
              <tr key={sub.email}>
                <td>{sub.fullName}</td>
                <td>{sub.email}</td>
                <td>{sub.mobile}</td>
                <td>{sub.department}</td>
                <td className="actions-cell">
                  <button
                    type="button"
                    className="btn btn-sm btn-secondary"
                    onClick={() => onView(sub)}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-primary"
                    onClick={() => onEdit(sub)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(sub)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

SubmissionTable.propTypes = {
  submissions: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  onView: PropTypes.func.isRequired,
};

export default SubmissionTable;
