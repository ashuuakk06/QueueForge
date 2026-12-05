
import { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Workflow,
  Zap
} from 'lucide-react';

import { authenticate } from '../services/api';

function BrandMark() {
  return (
    <span className="brand-mark">
      <span /><span /><span /><span />
    </span>
  );
}

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);

    try {
      const data = await authenticate(mode, {
        ...(mode === 'register' ? { name } : {}),
        email,
        password
      });

      onLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  function useDemoAccount() {
    setMode('login');
    setEmail('demo@queueforge.dev');
    setPassword('QueueForge!2026');
    setError('');
  }

  return (
    <main className="login-screen">
      <div className="login-left">
        <div className="login-brand">
          <BrandMark />
          <span>queueforge<span className="brand-dot">.</span></span>
        </div>

        <div className="login-story">
          <span className="login-overline">
            <span /> DISTRIBUTED JOB EXECUTION
          </span>

          <h1>Work moves<br />better <em>together.</em></h1>

          <p>
            One reliable place to submit, schedule,
            and observe every background job.
          </p>

          <div className="login-proof">
            <span><Check size={14} /> Dependency aware</span>
            <span><Check size={14} /> Retries built in</span>
            <span><Check size={14} /> Workers recover</span>
          </div>
        </div>

        <div className="login-visual">
          <div className="login-grid" />

          <div className="login-flow flow-a">
            <span className="flow-badge"><Zap size={15} /></span>
            <span>
              <b>Import customer data</b>
              <small>COMPLETED · 240 ms</small>
            </span>
            <CheckCircle2 size={17} />
          </div>

          <div className="login-flow flow-b">
            <span className="flow-badge violet">
              <Workflow size={15} />
            </span>
            <span>
              <b>Send notification</b>
              <small>WAITING ON DEPENDENCY</small>
            </span>
            <Clock3 size={16} />
          </div>

          <div className="login-orbit orbit-one" />
          <div className="login-orbit orbit-two" />

          <div className="login-caption">
            <i /> LIVE QUEUE · REDIS COORDINATED
          </div>
        </div>

        <div className="login-left-footer">
          <span>BUILT FOR THE WORK THAT HAPPENS AFTER THE REQUEST.</span>
          <span>© QUEUEFORGE 2026</span>
        </div>
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleSubmit}>
          <span className="login-form-eyebrow">WELCOME BACK</span>

          <h2>
            {mode === 'login'
              ? 'Sign in to QueueForge'
              : 'Create your workspace'}
          </h2>

          <p>
            {mode === 'login'
              ? 'Your queues are ready when you are.'
              : 'Start processing jobs in a few seconds.'}
          </p>

          {mode === 'register' && (
            <label>
              Full name
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </label>

          <label>
            Password
            <input
              type="password"
              minLength={8}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </label>

          {error && (
            <div className="login-error">
              <TriangleAlert size={15} />
              {error}
            </div>
          )}

          <button
            className="button-primary login-submit"
            type="submit"
            disabled={busy}
          >
            {busy
              ? <LoaderCircle size={16} className="spin" />
              : <ArrowRight size={16} />}

            {busy
              ? 'Connecting...'
              : mode === 'login' ? 'Sign in' : 'Create account'}
          </button>

          <div className="login-switch">
            {mode === 'login'
              ? 'New to QueueForge?'
              : 'Already have an account?'}

            <button
              type="button"
              onClick={() => {
                setMode(mode === 'login' ? 'register' : 'login');
                setError('');
              }}
            >
              {mode === 'login' ? 'Create account' : 'Sign in'}
            </button>
          </div>

          <div className="login-demo">
            <div>
              <Sparkles size={15} />
              <span>
                <b>Demo workspace</b>
                <small>Explore a seeded account with live jobs</small>
              </span>
            </div>

            <button type="button" onClick={useDemoAccount}>
              Use demo <ArrowRight size={13} />
            </button>
          </div>

          <div className="login-secure">
            <ShieldCheck size={14} />
            Passwords are encrypted · Sessions use signed JWT
          </div>
        </form>

        <div className="login-right-foot">
          <span>QUEUEFORGE ENGINE</span>
          <span>JAVA · REDIS · POSTGRESQL</span>
        </div>
      </div>
    </main>
  );
}
