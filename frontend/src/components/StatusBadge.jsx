const STATUS_CLASS_MAP = {
  Applied: 'applied',
  'Interview Scheduled': 'interview',
  Selected: 'selected',
  Rejected: 'rejected',
};

export default function StatusBadge({ status }) {
  const variant = STATUS_CLASS_MAP[status] || 'applied';
  return <span className={`status-badge ${variant}`}>{status}</span>;
}
