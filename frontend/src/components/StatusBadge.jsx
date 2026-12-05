
function StatusBadge({ status }) {
  const statusList = {
    COMPLETED: ['complete', 'Completed'],
    RUNNING: ['running', 'Running'],
    QUEUED: ['queued', 'Queued'],
    WAITING: ['waiting', 'Waiting'],
    SCHEDULED: ['waiting', 'Scheduled'],
    RETRY_WAIT: ['retry', 'Retrying'],
    FAILED: ['failed', 'Failed'],
    CANCELLED: ['cancelled', 'Cancelled']
  };

  const [className, label] = statusList[status] || [
    'queued',
    status || 'Unknown'
  ];

  return (
    <span className={`status-badge ${className}`}>
      <i></i>
      {label}
    </span>
  );
}

export default StatusBadge;
