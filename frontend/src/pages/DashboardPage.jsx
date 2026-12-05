
import {
  Layers3, Clock3, Activity, CheckCircle2, TriangleAlert,
  ArrowRight, ArrowUpRight, ArrowDownLeft
} from 'lucide-react';

import JobsTable from '../components/JobsTable';

function PageHeading({ title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">YOUR WORKSPACE</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function MetricCard({ label, value, icon: Icon, tone, detail, trend }) {
  return (
    <article className="metric-card">
      <div className="metric-top">
        <span>{label}</span>
        <span className={`metric-icon ${tone}`}>
          <Icon size={17} />
        </span>
      </div>
      <div className="metric-value">{value.toLocaleString()}</div>
      <div className="metric-foot">
        <span className="trend">
          {trend === 'down' ? <ArrowDownLeft size={13} /> : <ArrowUpRight size={13} />}
          Live
        </span>
        <span>{detail}</span>
      </div>
    </article>
  );
}

export default function DashboardPage({
  dashboard, setPage, onSelect, onRetry,
  onCancel, onNewJob, user
}) {
  const completeRate = dashboard.totalJobs
    ? Math.round((dashboard.completed / dashboard.totalJobs) * 100)
    : 0;

  return (
    <div className="page-content">
      <PageHeading
        title={`Good morning, ${(user?.name || 'there').split(' ')[0]}.`}
        subtitle="Here's what's happening across your queues today."
        action={
          <button className="button-primary" onClick={onNewJob}>
            + Create a job
          </button>
        }
      />

      <div className="metric-grid">
        <MetricCard label="Total jobs" value={dashboard.totalJobs}
          icon={Layers3} tone="mint"
          detail={`${dashboard.jobsToday} submitted today`} />

        <MetricCard label="Queued" value={dashboard.queued}
          icon={Clock3} tone="amber"
          detail={`${dashboard.waiting} waiting`} />

        <MetricCard label="Currently running" value={dashboard.running}
          icon={Activity} tone="blue"
          detail={`${dashboard.workers} worker slots online`} />

        <MetricCard label="Completed" value={dashboard.completed}
          icon={CheckCircle2} tone="lavender"
          detail={`${completeRate}% of all jobs`} />

        <MetricCard label="Failed" value={dashboard.failed}
          icon={TriangleAlert} tone="peach"
          detail="Jobs that exhausted retries" trend="down" />
      </div>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent jobs</h2>
            <p>Latest jobs in your workspace</p>
          </div>
          <button className="text-action" onClick={() => setPage('jobs')}>
            All jobs <ArrowRight size={14} />
          </button>
        </div>

        <JobsTable
          jobs={dashboard.recentJobs}
          onSelect={onSelect}
          onRetry={onRetry}
          onCancel={onCancel}
          compact
        />
      </section>
    </div>
  );
}

