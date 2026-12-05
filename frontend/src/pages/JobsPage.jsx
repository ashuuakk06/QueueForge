

import { useState, useMemo } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import JobsTable from '../components/JobsTable';

export default function JobsPage({
  jobs, onSelect, onRetry, onCancel, onNewJob
}) {
  const [tab, setTab] = useState('ALL');
  const [search, setSearch] = useState('');
  const [priority, setPriority] = useState('ALL');

  const tabs = [
    'ALL', 'RUNNING', 'QUEUED', 'WAITING',
    'RETRY_WAIT', 'COMPLETED', 'FAILED', 'CANCELLED'
  ];

  const filtered = useMemo(() => {
    return jobs.filter(job =>
      (tab === 'ALL' ||
        (tab === 'WAITING'
          ? ['WAITING', 'SCHEDULED'].includes(job.status)
          : job.status === tab)) &&
      (priority === 'ALL' || job.priority === Number(priority)) &&
      `${job.name} ${job.type} ${job.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [jobs, tab, priority, search]);

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">EXECUTION LOG</div>
          <h1>Jobs</h1>
          <p>Manage and track your background jobs.</p>
        </div>

        <button className="button-primary" onClick={onNewJob}>
          <Plus size={16} /> New job
        </button>
      </div>

      <section className="panel jobs-panel">
        <div className="jobs-toolbar">
          <div className="filter-tabs">
            {tabs.map(name => (
              <button
                key={name}
                className={tab === name ? 'selected' : ''}
                onClick={() => setTab(name)}
              >
                {name === 'ALL' ? 'All jobs' : name}
              </button>
            ))}
          </div>

          <div className="table-tools">
            <label className="search-field">
              <Search size={15} />
              <input
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search jobs..."
              />
            </label>

            <label className="priority-filter">
              <Filter size={14} />
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option value="ALL">Any priority</option>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(value => (
                  <option key={value} value={value}>
                    Priority {value}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <JobsTable
          jobs={filtered}
          onSelect={onSelect}
          onRetry={onRetry}
          onCancel={onCancel}
          emptyMessage={jobs.length ? 'No jobs match these filters' : undefined}
        />

        <div className="table-footer">
          Showing <b>{filtered.length}</b> of <b>{jobs.length}</b> jobs
        </div>
      </section>
    </div>
  );
}
