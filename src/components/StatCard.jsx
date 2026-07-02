import PropTypes from 'prop-types';

function StatCard({ title, value, color }) {
  const style = color ? { borderTopColor: color } : undefined;

  return (
    <div className="stat-card" style={style}>
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  color: PropTypes.string,
};

export default StatCard;
