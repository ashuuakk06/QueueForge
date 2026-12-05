
import { useState, useEffect } from 'react';
import { Plus, X, Check, TriangleAlert, ShieldCheck } from 'lucide-react';

const JOB_TYPES = ['ECHO', 'TRANSFORM', 'DELAY', 'SIMULATE_FAILURE'];

function shortId(id) {
  return id ? `#${id.slice(0, 8)}` : '';
}

export default function JobModal({
  jobs,
  onClose,
  onSubmit,
  busy
}) {
  const [name, setName] = useState('');
  const [type, setType] = useState('TRANSFORM');
  const [payload, setPayload] = useState('{\n  "text": "hello queueforge"\n}');
  const [attempts, setAttempts] = useState(3);
  const [retryDelay, setRetryDelay] = useState(10);
  const [priority, setPriority] = useState(5);
  const [runAt, setRunAt] = useState('');
  const [dependsOn, setDependsOn] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const examples = {
      ECHO: '{\n  "message": "hello queueforge"\n}',
      TRANSFORM: '{\n  "text": "hello queueforge"\n}',
      DELAY: '{\n  "milliseconds": 1500\n}',
      SIMULATE_FAILURE: '{\n  "failUntilAttempt": 1\n}'
    };

    setPayload(examples[type]);
  }, [type]);

  function toggleDependency(id) {
    setDependsOn(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    let parsedPayload;

    try {
      parsedPayload = JSON.parse(payload);
    } catch {
      setError('Please enter valid JSON.');
      return;
    }

    if (
      !parsedPayload ||
      typeof parsedPayload !== 'object' ||
      Array.isArray(parsedPayload)
    ) {
      setError('Payload must be a JSON object.');
      return;
    }

    if (!name.trim()) {
      setError('Please enter a job name.');
      return;
    }

    if (Number(attempts) < 1 || Number(attempts) > 10) {
      setError('Attempts must be between 1 and 10.');
      return;
    }

    if (Number(retryDelay) < 1 || Number(retryDelay) > 3600) {
      setError('Retry delay must be between 1 and 3600 seconds.');
      return;
    }

    await onSubmit({
      name: name.trim(),
      type,
      payload: parsedPayload,
      maxAttempts: Number(attempts),
      retryDelaySeconds: Number(retryDelay),
      priority: Number(priority),
      ...(runAt ? { runAt: new Date(runAt).toISOString() } : {}),
      dependsOn
    });
  }

  const availableJobs = jobs.filter(
    job => !['FAILED', 'CANCELLED'].includes(job.status)
  );

  return (
    <div
      className="modal-backdrop"
      onMouseDown={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-card job-modal">
        <div className="modal-heading">
          <div>
            <span className="modal-kicker">
              <Plus size={13} /> NEW JOB
            </span>
            <h2>Submit a job</h2>
            <p>Create a background task.</p>
          </div>

          <button className="icon-button" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="form-label">
            Job name
            <input
              value={name}
              onChange={event => setName(event.target.value)}
              placeholder="Enter job name"
              maxLength={160}
            />
          </label>

          <div className="form-two-col">
            <label className="form-label">
              Job type
              <select
                value={type}
                onChange={event => setType(event.target.value)}
              >
                {JOB_TYPES.map(item => (
                  <option key={item} value={item}>
                    {item.replace('_', ' ')}
                  </option>
                ))}
              </select>
            </label>

            <label className="form-label">
              Priority
              <select
                value={priority}
                onChange={event => setPriority(event.target.value)}
              >
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(value => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="form-label">
            Payload (JSON)
            <textarea
              className="json-input"
              rows={5}
              value={payload}
              onChange={event => setPayload(event.target.value)}
            />
          </label>

          <div className="form-three-col">
            <label className="form-label">
              Max attempts
              <input
                type="number"
                min="1"
                max="10"
                value={attempts}
                onChange={event => setAttempts(event.target.value)}
              />
            </label>

            <label className="form-label">
              Retry delay (sec)
              <input
                type="number"
                min="1"
                max="3600"
                value={retryDelay}
                onChange={event => setRetryDelay(event.target.value)}
              />
            </label>

            <label className="form-label">
              Run at
              <input
                type="datetime-local"
                value={runAt}
                onChange={event => setRunAt(event.target.value)}
              />
            </label>
          </div>

          {availableJobs.length > 0 && (
            <div className="form-label dependency-picker">
              <span>Wait for jobs (optional)</span>

              <div className="dependency-options">
                {availableJobs.slice(0, 8).map(job => (
                  <label key={job.id} className="dependency-option">
                    <input
                      type="checkbox"
                      checked={dependsOn.includes(job.id)}
                      onChange={() => toggleDependency(job.id)}
                    />

                    <span className="check-square">
                      <Check size={12} />
                    </span>

                    <span>
                      <b>{job.name}</b>
                      <small>
                        {shortId(job.id)} · {job.status.toLowerCase()}
                      </small>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {error && (
            <div className="form-error">
              <TriangleAlert size={15} />
              {error}
            </div>
          )}

          <div className="modal-footer">
            <span>
              <ShieldCheck size={14} /> Background job
            </span>

            <div>
              <button
                type="button"
                className="button-secondary"
                onClick={onClose}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="button-primary"
                disabled={busy}
              >
                <Plus size={15} />
                {busy ? 'Submitting...' : 'Submit job'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
