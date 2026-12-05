
import { Clock3, Sparkles, TriangleAlert, Zap, X, RefreshCw, MoreHorizontal } from 'lucide-react';
import StatusBadge from './StatusBadge';

function shortId(id) {
  return id ? `#${id.slice(0, 8)}` : '—';
}

function formatDate(value) {
  if (!value) return '—';

  return new Intl.DateTimeFormat('en-IN', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value));
}

export default function JobsTable({
  jobs,
  onSelect,
  onRetry,
  onCancel,
  compact = false,
  emptyMessage
}) {
  if (!jobs?.length) {
    return (
      <div className="empty-state">
        <b>{emptyMessage || 'No jobs here yet'}</b>
        <span>
          {emptyMessage
            ? 'Try changing the filters.'
            : 'Create a job to see it here.'}
        </span>
      </div>
    );
  }

  return (
    <div className={`table-scroll${compact ? ' compact' : ''}`}>
      <table className="jobs-table">
        <thead>
          <tr>
            <th>JOB</th>
            <th className="column-type">TYPE</th>
            <th className="column-priority">PRIORITY</th>
            <th>STATUS</th>
            <th>ATTEMPTS</th>
            <th className="column-created">CREATED</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {jobs.map(job => (
            <tr
              key={job.id}
              className="job-row"
              onClick={() => onSelect(job)}
            >
              <td>
                <div className="job-name-cell">
                  <span className={`type-glyph ${job.type?.toLowerCase()}`}>
                    {job.type === 'TRANSFORM' ? (
                      <Sparkles size={14} />
                    ) : job.type === 'DELAY' ? (
                      <Clock3 size={14} />
                    ) : job.type === 'SIMULATE_FAILURE' ? (
                      <TriangleAlert size={14} />
                    ) : (
                      <Zap size={14} />
                    )}
                  </span>

                  <span>
                    <b>{job.name}</b>
                    <small>{shortId(job.id)}</small>
                  </span>
                </div>
              </td>

              <td className="column-type">
                {job.type?.replace('_', ' ')}
              </td>

              <td className="column-priority">
                <span className="priority-value">
                  P{job.priority}
                </span>
              </td>

              <td>
                <StatusBadge status={job.status} />
              </td>

              <td>
                <span className="attempts">
                  <b>{job.attempts}</b>
                  <span> / {job.maxAttempts}</span>
                </span>
              </td>

              <td className="column-created">
                {formatDate(job.createdAt)}
              </td>

              <td>
                <div
                  className="row-actions"
                  onClick={event => event.stopPropagation()}
                >
                  {['FAILED', 'CANCELLED'].includes(job.status) && (
                    <button
                      className="icon-button"
                      title="Retry job"
                      onClick={() => onRetry(job)}
                    >
                      <RefreshCw size={15} />
                    </button>
                  )}

                  {['QUEUED', 'WAITING', 'SCHEDULED', 'RETRY_WAIT'].includes(job.status) && (
                    <button
                      className="icon-button"
                      title="Cancel job"
                      onClick={() => onCancel(job)}
                    >
                      <X size={15} />
                    </button>
                  )}

                  <button
                    className="icon-button"
                    title="View details"
                    onClick={() => onSelect(job)}
                  >
                    <MoreHorizontal size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
