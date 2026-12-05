
import {
  Gauge,
  Layers3,
  Cpu,
  Workflow,
  TerminalSquare,
  Settings2,
  LogOut,
  ChevronDown,
  ArrowRight,
  X
} from 'lucide-react';

function BrandMark({ small = false }) {
  return (
    <span className={`brand-mark${small ? ' small' : ''}`}>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </span>
  );
}

export default function Sidebar({
  page,
  setPage,
  user,
  jobsToday,
  onLogout,
  mobileOpen,
  closeMobile
}) {
  const navItems = [
    { id: 'dashboard', label: 'Overview', icon: Gauge },
    { id: 'jobs', label: 'Jobs', icon: Layers3 },
    { id: 'pipelines', label: 'Pipelines', icon: Workflow },
    { id: 'workers', label: 'Workers', icon: Cpu }
  ];

  return (
    <>
      {mobileOpen && (
        <button
          className="mobile-scrim"
          onClick={closeMobile}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar${mobileOpen ? ' open' : ''}`}>
        <div className="sidebar-brand">
          <BrandMark />
          <span>
            queueforge<span className="brand-dot">.</span>
          </span>

          <button className="mobile-close" onClick={closeMobile}>
            <X size={18} />
          </button>
        </div>

        <div className="workspace-switcher">
          <div className="workspace-icon">
            {(user?.name || 'Q').slice(0, 1).toUpperCase()}
          </div>

          <div className="workspace-copy">
            <b>{(user?.name || 'My').split(' ')[0]}'s workspace</b>
            <span>Personal workspace</span>
          </div>

          <ChevronDown size={15} />
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="primary-nav">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`nav-item${page === id ? ' active' : ''}`}
              onClick={() => {
                setPage(id);
                closeMobile();
              }}
            >
              <Icon size={17} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="nav-label nav-label-row">
          DEVELOP
          <span className="nav-label-rule" />
        </div>

        <nav className="primary-nav">
          <button
            className={`nav-item${page === 'api' ? ' active' : ''}`}
            onClick={() => {
              setPage('api');
              closeMobile();
            }}
          >
            <TerminalSquare size={17} />
            <span>API reference</span>
          </button>

          <button
            className={`nav-item${page === 'settings' ? ' active' : ''}`}
            onClick={() => {
              setPage('settings');
              closeMobile();
            }}
          >
            <Settings2 size={17} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="usage-box">
            <div className="usage-title">
              <span>Jobs submitted</span>
              <span>Today</span>
            </div>

            <div className="usage-number">
              <b>{jobsToday || 0}</b>
              <span> this workspace</span>
            </div>

            <div className="usage-track">
              <i
                style={{
                  width: `${Math.min((jobsToday || 0) * 4, 100)}%`
                }}
              />
            </div>

            <p>Live count · resets at midnight.</p>
          </div>

          <button
            className="help-link"
            onClick={() => {
              setPage('api');
              closeMobile();
            }}
          >
            Help <ArrowRight size={14} />
          </button>

          <div className="profile-row">
            <div className="avatar">
              {(user?.name || 'A').slice(0, 1).toUpperCase()}
            </div>

            <div className="profile-copy">
              <b>{user?.name || 'Workspace member'}</b>
              <span>{user?.email || 'demo@queueforge.dev'}</span>
            </div>

            <button
              className="logout-button"
              title="Sign out"
              onClick={onLogout}
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}

