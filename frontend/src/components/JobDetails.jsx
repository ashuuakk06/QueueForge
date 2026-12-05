
import { useEffect, useState } from 'react';
import { X, RefreshCw, Clock3, TriangleAlert } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { getJobEvents } from '../services/api';

function formatDate(date) {
  if (!date) return '—';

  return new Date(date).toLocaleString();
}

export default function JobDetails({
  job,
  jobs,
  token,
  onClose,
  onRetry,
  onCancel
}) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    let active = true;

    async function loadEvents() {
      try {
        const data = await getJobEvents(token, job.id);

        if (active) {
          setEvents(data || []);
        }
      } catch (error) {
        console.error('Could not load job history:', error);
      }
    }

    loadEvents();

    return () => {
      active = false;
    };
  }, [job.id, token]);

  const canRetry = ['FAILED', 'CANCELLED'].includes(job.status);

  const canCancel = [
    'QUEUED',
    'WAITING',
    'SCHEDULED',
    'RETRY_WAIT'
  ].includes(job.status);

  const dependencies = (job.dependsOn || []).map(id =>
    jobs.find(item => item.id === id)
  ).filter(Boolean);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="details-drawer"
        onClick={event => event.stopPropagation()}
      >
        <div className="drawer-head">
          <div>
            <span className="drawer-kicker">JOB DETAILS</span>
            <h2>{job.name}</h2>
            <small>{job.id}</small>
          </div>

          <button className="icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="drawer-status">
          <StatusBadge status={job.status} />
          <span>{job.type}</span>
        </div>

        {job.errorMessage && (
          <div className="error-callout">
            <TriangleAlert size={16} />
            <span>{job.errorMessage}</span>
          </div>
        )}

        <div className="detail-stats">
          <div>
            <span>Attempts</span>
            <b>{job.attempts} / {job.maxAttempts}</b>
          </div>

          <div>
            <span>Priority</span>
            <b>{job.priority}</b>
          </div>
        </div>

        <section className="drawer-section">
          <h3>Job information</h3>

          <div className="job-timing">
            <div>
              <span>Created</span>
              <time>{formatDate(job.createdAt)}</time>
            </div>

            <div>
              <span>Started</span>
              <time>{formatDate(job.startedAt)}</time>
            </div>

            <div>
              <span>Finished</span>
              <time>{formatDate(job.finishedAt)}</time>
            </div>
          </div>
        </section>

        <section className="drawer-section">
          <h3>Payload</h3>
          <pre className="payload-block">
            {JSON.stringify(job.payload || {}, null, 2)}
          </pre>
        </section>

        {job.result && (
          <section className="drawer-section">
            <h3>Result</h3>
            <pre className="payload-block">
              {JSON.stringify(job.result, null, 2)}
            </pre>
          </section>
        )}

        {dependencies.length > 0 && (
          <section className="drawer-section">
            <h3>Dependencies</h3>

            {dependencies.map(item => (
              <div key={item.id} className="prerequisite-chips">
                {item.name}
              </div>
            ))}
          </section>
        )}

        <section className="drawer-section">
          <h3>Execution history</h3>

          {events.length ? (
            <div className="timeline">
              {events.map(event => (
                <div className="timeline-item" key={event.id}>
                  <div>
                    <b>{event.event}</b>
                    <p>{event.message}</p>
                    <small>{formatDate(event.occurredAt)}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="timeline-empty">No events available.</p>
          )}
        </section>

        <div className="drawer-footer">
          {canRetry && (
            <button
              className="button-secondary"
              onClick={() => onRetry(job)}
            >
              <RefreshCw size={14} /> Retry
            </button>
          )}

          {canCancel && (
            <button
              className="button-secondary"
              onClick={() => onCancel(job)}
            >
              Cancel job
            </button>
          )}

          <button className="button-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
