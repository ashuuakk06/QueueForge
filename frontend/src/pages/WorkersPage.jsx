

import { Cpu, Database, Activity } from 'lucide-react';

export default function WorkersPage({ dashboard }) {
  const workers = dashboard.workerIds || [];

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">COMPUTE</div>
          <h1>Workers</h1>
          <p>Monitor background worker processes.</p>
        </div>
      </div>

      <div className="worker-stats">
        <div className="worker-stat">
          <span>Worker threads online</span>
          <b>{dashboard.workers}</b>
          <small>{dashboard.workerInstances} processes online</small>
        </div>

        <div className="worker-stat">
          <span>Currently executing</span>
          <b>{dashboard.running}</b>
          <small>Active jobs</small>
        </div>

        <div className="worker-stat">
          <span>Redis ready queue</span>
          <b>{dashboard.redisReady}</b>
          <small>Waiting jobs</small>
        </div>

        <div className="worker-stat">
          <span>Processing list</span>
          <b>{dashboard.redisProcessing}</b>
          <small>Active jobs in Redis</small>
        </div>
      </div>

      <section className="panel workers-panel">
        <div className="panel-heading">
          <div>
            <h2>Worker processes</h2>
            <p>{workers.length} active workers</p>
          </div>
        </div>

        {workers.length ? (
          <div className="worker-cards">
            {workers.map(worker => (
              <article className="worker-card" key={worker}>
                <div className="worker-card-top">
                  <span className="worker-avatar">
                    <Cpu size={17} />
                  </span>
                  <span className="worker-state idle">
                    <i /> Online
                  </span>
                </div>

                <h3>{worker}</h3>
                <p>Background worker process</p>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Cpu size={20} />
            <b>No workers online</b>
            <span>Start the worker service to process jobs.</span>
          </div>
        )}
      </section>

      <section className="panel redis-panel">
        <div className="panel-heading">
          <div>
            <h2>Redis queue</h2>
            <p>Current queue information</p>
          </div>
        </div>

        <div className="redis-grid">
          <div>
            <Database size={17} />
            <code>queueforge:jobs:ready</code>
            <b>{dashboard.redisReady}</b>
          </div>

          <Activity size={17} />

          <div>
            <code>queueforge:jobs:processing</code>
            <b>{dashboard.redisProcessing}</b>
          </div>
        </div>
      </section>
    </div>
  );
}
