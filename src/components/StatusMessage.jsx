

const StatusMessage = ({ loading, error }) => {
  if (loading) return <div className="loading-spinner"></div>;
  if (error) return (
    <div style={{ color: '#ef4444', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '12px', marginTop: '1rem' }}>
      {error}
    </div>
  );
  return null;
};

export default StatusMessage;
