
import {
  Zap,
  Sparkles,
  Clock3,
  TriangleAlert
} from 'lucide-react';

function PageHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </div>
  );
}

const endpoints = [
  ['POST', '/api/auth/register', 'Create an account'],
  ['POST', '/api/auth/login', 'Issue an access token'],
  ['GET', '/api/dashboard', 'Read live queue metrics'],
  ['GET', '/api/jobs', 'List your jobs'],
  ['POST', '/api/jobs', 'Submit a job'],
  ['POST', '/api/jobs/{id}/retry', 'Retry a failed job'],
  ['POST', '/api/jobs/{id}/cancel', 'Cancel pending work'],
  ['GET', '/api/jobs/{id}/events', 'Read execution history']
];

const exampleRequest = `curl -X POST http://localhost:8080/api/jobs \\
  -H "Authorization: Bearer <your-token>" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Normalize customer data",
    "type": "TRANSFORM",
    "payload": {
      "text": "acme supply order 4821"
    },
    "maxAttempts": 4,
    "retryDelaySeconds": 10,
    "priority": 7
  }'`;

export default function ApiPage() {
  return (
    <div className="page-content">
      <PageHeading
        eyebrow="DEVELOPER TOOLS"
        title="API reference"
        subtitle="QueueForge exposes a REST API for submitting and managing work."
      />

      <div className="api-layout">
        <section className="panel api-methods">
          <div className="panel-heading">
            <div>
              <h2>Core endpoints</h2>
              <p>All job endpoints require a JWT bearer token.</p>
            </div>

            <span className="api-version">v1</span>
          </div>

          {endpoints.map(([method, path, description]) => (
            <div className="api-endpoint" key={path}>
              <code className={`method ${method.toLowerCase()}`}>
                {method}
              </code>

              <code className="endpoint-path">{path}</code>

              <span>{description}</span>
            </div>
          ))}
        </section>

        <section className="panel code-panel">
          <div className="panel-heading">
            <div>
              <h2>Submit your first job</h2>
              <p>Example request using a transformed payload.</p>
            </div>

            <span className="language-tag">HTTP</span>
          </div>

          <pre>
            <code>{exampleRequest}</code>
          </pre>

          <div className="supported-types">
            <b>Built-in handlers</b>

            <span><Zap size={13} /> ECHO</span>
            <span><Sparkles size={13} /> TRANSFORM</span>
            <span><Clock3 size={13} /> DELAY</span>
            <span><TriangleAlert size={13} /> SIMULATE_FAILURE</span>
          </div>
        </section>
      </div>
    </div>
  );
}
