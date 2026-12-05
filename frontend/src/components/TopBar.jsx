
import {
  ChevronRight,
  Menu,
  Plus,
  RefreshCw
} from 'lucide-react';

function IconButton({ title, children, onClick }) {
  return (
    <button
      className="icon-button"
      title={title}
      aria-label={title}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default function TopBar({
  page,
  setPage,
  user,
  onNewJob,
  onMenu,
  onRefresh
}) {
  const titles = {
    dashboard: 'Overview',
    jobs: 'Jobs',
    pipelines: 'Pipelines',
    workers: 'Workers',
    settings: 'Settings',
    api: 'API reference'
  };

  const today = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    month: 'long',
    day: 'numeric'
  }).format(new Date());

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu" onClick={onMenu}>
          <Menu size={19} />
        </button>

        <div className="breadcrumbs">
          <span>Workspace</span>
          <ChevronRight size={14} />
          <b>{titles[page] || 'Overview'}</b>
        </div>
      </div>

      <div className="topbar-right">
        <span className="today-date">{today}</span>

        <span className="topbar-divider" />

        <span className="connection-pill">
          <i />
          Refreshes every 5 sec
        </span>

        <IconButton title="Refresh data" onClick={onRefresh}>
          <RefreshCw size={16} />
        </IconButton>

        <button
          className="top-avatar"
          onClick={() => setPage('settings')}
          title="Profile"
        >
          {(user?.name || 'A').slice(0, 1).toUpperCase()}
        </button>

        <button className="top-create" onClick={onNewJob}>
          <Plus size={16} />
          New job
        </button>
      </div>
    </header>
  );
}

