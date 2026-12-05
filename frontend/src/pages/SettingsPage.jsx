

import { useState } from 'react';
import { LogOut, Copy, Database, ShieldCheck, Zap } from 'lucide-react';

export default function SettingsPage({ user, onLogout }) {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(user?.email || '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <div className="eyebrow">WORKSPACE</div>
          <h1>Settings</h1>
          <p>Manage your account and application details.</p>
        </div>
      </div>

      <div className="settings-layout">
        <section className="panel settings-card">
          <div className="settings-section-head">
            <div>
              <h2>Profile</h2>
              <p>Your account information.</p>
            </div>

            <button className="button-secondary" onClick={onLogout}>
              <LogOut size={14} /> Sign out
            </button>
          </div>

          <div className="profile-large">
            <div className="avatar large">
              {(user?.name || 'A').slice(0, 1).toUpperCase()}
            </div>

            <div>
              <b>{user?.name || 'Workspace member'}</b>
              <span>Workspace member</span>
            </div>
          </div>

          <div className="settings-fields">
            <label>
              Display name
              <input value={user?.name || ''} readOnly />
            </label>

            <label>
              Email address
              <div className="input-with-action">
                <input value={user?.email || ''} readOnly />
                <button onClick={copyEmail}>
                  <Copy size={14} />
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </label>
          </div>
        </section>

        <section className="panel settings-card">
          <div className="settings-section-head">
            <div>
              <h2>Infrastructure</h2>
              <p>Services used by QueueForge.</p>
            </div>
          </div>

          <div className="infra-list">
            <div>
              <Database size={17} />
              <span>
                <b>PostgreSQL</b>
                <small>Database for jobs and history</small>
              </span>
            </div>

            <div>
              <Zap size={17} />
              <span>
                <b>Redis</b>
                <small>Job queue management</small>
              </span>
            </div>
          </div>
        </section>
      </div>

      <section className="panel settings-card">
        <div className="settings-section-head">
          <div>
            <h2>Security</h2>
            <p>Application security information.</p>
          </div>
          <ShieldCheck size={20} />
        </div>

        <div className="security-grid">
          <div>
            <span>Authentication</span>
            <b>JWT tokens</b>
          </div>

          <div>
            <span>Password storage</span>
            <b>BCrypt</b>
          </div>
        </div>
      </section>
    </div>
  );
}
