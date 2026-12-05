
import {
  GitBranch,
  Boxes,
  Send,
  FileClock,
  Check,
  CheckCircle2,
  Clock3,
  Plus,
  Workflow,
  ArrowDownLeft
} from 'lucide-react';

import StatusBadge from '../components/StatusBadge';

function PageHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

function PipelineExample() {
  return (
    <div className="pipeline-visual">
      <div className="pipeline-rail" />

      <div className="flow-node node-one">
        <span className="flow-node-icon mint">
          <Boxes size={16} />
        </span>
        <span>
          <b>Normalize records</b>
          <small>TRANSFORM · EXAMPLE</small>
        </span>
        <CheckCircle2 size={17} className="flow-success" />
      </div>

      <div className="flow-node node-two">
        <span className="flow-node-icon violet">
          <Send size={16} />
        </span>
        <span>
          <b>Send notification</b>
          <small>WAITING FOR JOB ABOVE</small>
        </span>
        <Clock3 size={17} className="flow-wait" />
      </div>

      <div className="flow-node node-three">
        <span className="flow-node-icon peach">
          <FileClock size={16} />
        </span>
        <span>
          <b>Archive report</b>
          <small>AFTER NOTIFICATION</small>
        </span>
        <Clock3 size={17} className="flow-wait" />
      </div>

      <div className="flow-caption">
        <span className="mini-dot complete-dot" />
        Job succeeded
        <span className="mini-dot queued-dot" />
        Waiting for dependency
      </div>
    </div>
  );
}

export default function PipelinesPage({
  jobs,
  onSelect,
  onNewJob
}) {
  const pipelineJobs = jobs.filter(job =>
    job.dependsOn?.length ||
    jobs.some(other => other.dependsOn?.includes(job.id))
  );

  const rootJobs = pipelineJobs.filter(
    job => !job.dependsOn?.length
  );

  const childJobs = pipelineJobs.filter(
    job => job.dependsOn?.length
  );

  return (
    <div className="page-content">
      <PageHeading
        eyebrow="DEPENDENCY AWARE"
        title="Pipelines"
        subtitle="Jobs wait for their prerequisites and move forward as dependencies complete."
        action={
          <button className="button-primary" onClick={onNewJob}>
            <Plus size={16} /> Build a pipeline
          </button>
        }
      />

      <section className="pipeline-hero">
        <div className="pipeline-hero-copy">
          <div className="pipeline-badge">
            <GitBranch size={15} />
            DEPENDENCY GRAPH
          </div>

          <h2>Work that moves<br />in the right order.</h2>

          <p>
            QueueForge checks job dependencies before
            sending tasks to workers.
          </p>

          <div className="pipeline-feature-list">
            <span><Check size={14} /> Dependency-aware scheduling</span>
            <span><Check size={14} /> Automatic retry and backoff</span>
            <span><Check size={14} /> Failed prerequisites stop the chain</span>
          </div>
        </div>

        <PipelineExample />
      </section>

      <section className="panel dependency-panel">
        <div className="panel-heading">
          <div>
            <h2>Dependency jobs</h2>
            <p>{pipelineJobs.length} jobs connected to a prerequisite</p>
          </div>

          <span className="dependency-count">
            <GitBranch size={14} />
            {childJobs.length} downstream
          </span>
        </div>

        {pipelineJobs.length > 0 ? (
          <div className="dependency-list">
            {rootJobs.map(job => (
              <div className="dependency-root" key={job.id}>
                <button
                  type="button"
                  className="dependency-job"
                  onClick={() => onSelect(job)}
                >
                  <span className="dependency-icon">
                    <Boxes size={15} />
                  </span>

                  <span>
                    <b>{job.name}</b>
                    <small>
                      #{job.id.slice(0, 8)} · prerequisite
                    </small>
                  </span>

                  <StatusBadge status={job.status} />
                </button>

                {pipelineJobs
                  .filter(child => child.dependsOn?.includes(job.id))
                  .map(child => (
                    <div className="dependency-child" key={child.id}>
                      <span className="branch-stem" />

                      <button
                        type="button"
                        className="dependency-job"
                        onClick={() => onSelect(child)}
                      >
                        <span className="dependency-icon child">
                          <ArrowDownLeft size={15} />
                        </span>

                        <span>
                          <b>{child.name}</b>
                          <small>
                            #{child.id.slice(0, 8)} · depends on {job.name}
                          </small>
                        </span>

                        <StatusBadge status={child.status} />
                      </button>
                    </div>
                  ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">
              <Workflow size={20} />
            </div>

            <b>No dependency chains yet</b>

            <span>
              Create a job and choose an existing prerequisite
              to build your first pipeline.
            </span>

            <button
              className="button-secondary"
              onClick={onNewJob}
            >
              <Plus size={15} /> Create dependent job
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
