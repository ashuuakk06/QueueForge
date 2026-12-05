
import { useState, useEffect, useCallback } from 'react';

// Components
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import JobModal from './components/JobModal';
import JobDetails from './components/JobDetails';
import Toast from './components/Toast';

// Pages
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import JobsPage from './pages/JobsPage';
import WorkersPage from './pages/WorkersPage';
import SettingsPage from './pages/SettingsPage';
import PipelinesPage from './pages/PipelinesPage';
import ApiPage from './pages/ApiPage';

// API
import {
  getDashboard,
  getJobs,
  createJob,
  updateJob,
  getCurrentUser
} from './services/api';

const EMPTY_DASHBOARD = {
  totalJobs: 0,
  jobsToday: 0,
  queued: 0,
  waiting: 0,
  running: 0,
  completed: 0,
  failed: 0,
  redisReady: 0,
  redisProcessing: 0,
  workers: 0,
  workerInstances: 0,
  workerIds: [],
  recentJobs: [],
  activity: []
};

export default function App() {
  const [token, setToken] = useState(
    () => localStorage.getItem('queueforge.token')
  );

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('queueforge.user'));
    } catch {
      return null;
    }
  });

  const [page, setPage] = useState('dashboard');
  const [dashboard, setDashboard] = useState(EMPTY_DASHBOARD);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Load dashboard and job list
  const loadData = useCallback(async () => {
    if (!token) return;

    try {
      const [summary, jobList] = await Promise.all([
        getDashboard(token),
        getJobs(token)
      ]);

      setDashboard({ ...EMPTY_DASHBOARD, ...summary });
      setJobs(jobList || []);
      setApiError('');
    } catch (error) {
      if (error.status === 401) {
        logout();
      } else {
        setApiError(error.message);
      }
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Refresh data every 5 seconds
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    loadData();

    const timer = setInterval(loadData, 5000);
    return () => clearInterval(timer);
  }, [token, loadData]);

  // Get user details if not already saved
  useEffect(() => {
    if (!token || user) return;

    getCurrentUser(token)
      .then(data => {
        setUser(data);
        localStorage.setItem(
          'queueforge.user',
          JSON.stringify(data)
        );
      })
      .catch(() => {});
  }, [token, user]);

  // Automatically close notifications
  useEffect(() => {
    if (!toast) return;

    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  function login(data) {
    localStorage.setItem('queueforge.token', data.token);
    localStorage.setItem('queueforge.user', JSON.stringify(data.user));

    setToken(data.token);
    setUser(data.user);
    setPage('dashboard');
    setLoading(true);

    setToast({
      message: `Welcome back, ${data.user.name.split(' ')[0]}.`
    });
  }

  function logout() {
    localStorage.removeItem('queueforge.token');
    localStorage.removeItem('queueforge.user');

    setToken(null);
    setUser(null);
    setJobs([]);
    setDashboard(EMPTY_DASHBOARD);
    setSelectedJob(null);
    setLoading(false);
  }

  // Create a new job
  async function submitJob(data) {
    setSubmitting(true);

    try {
      const created = await createJob(token, data);

      setShowCreate(false);
      setToast({ message: `${created.name} added to the queue.` });
      setSelectedJob(created);

      await loadData();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  }

  // Retry or cancel a job
  async function jobAction(job, action) {
    try {
      const updated = await updateJob(token, job.id, action);

      setSelectedJob(current =>
        current?.id === updated.id ? updated : current
      );

      setToast({
        message: action === 'retry'
          ? `${job.name} queued for retry.`
          : `${job.name} cancelled.`
      });

      await loadData();
    } catch (error) {
      setToast({ type: 'error', message: error.message });
    }
  }

  const retryJob = job => jobAction(job, 'retry');
  const cancelJob = job => jobAction(job, 'cancel');
  const newJob = () => setShowCreate(true);

  if (!token) {
    return (
      <>
        <LoginPage onLogin={login} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        setPage={setPage}
        user={user}
        jobsToday={dashboard.jobsToday}
        onLogout={logout}
        mobileOpen={mobileOpen}
        closeMobile={() => setMobileOpen(false)}
      />

      <div className="main-shell">
        <TopBar
          page={page}
          setPage={setPage}
          user={user}
          onNewJob={newJob}
          onMenu={() => setMobileOpen(true)}
          onRefresh={loadData}
        />

        {apiError && (
          <div className="api-warning">
            <span>{apiError}</span>
            <button onClick={loadData}>Retry</button>
          </div>
        )}

        {loading ? (
          <div className="loading-page">
            Connecting to your queue...
          </div>
        ) : (
          <>
            {page === 'dashboard' && (
              <DashboardPage
                dashboard={dashboard}
                setPage={setPage}
                onSelect={setSelectedJob}
                onRetry={retryJob}
                onCancel={cancelJob}
                onNewJob={newJob}
                user={user}
              />
            )}

            {page === 'jobs' && (
              <JobsPage
                jobs={jobs}
                onSelect={setSelectedJob}
                onRetry={retryJob}
                onCancel={cancelJob}
                onNewJob={newJob}
              />
            )}

            {page === 'workers' && (
              <WorkersPage dashboard={dashboard} />
            )}

            {page === 'pipelines' && (
              <PipelinesPage
                jobs={jobs}
                onSelect={setSelectedJob}
                onNewJob={newJob}
              />
            )}

            {page === 'settings' && (
              <SettingsPage
                user={user}
                onLogout={logout}
              />
            )}

            {page === 'api' && <ApiPage />}
          </>
        )}

        <footer className="app-footer">
          <span>QUEUEFORGE ENGINE</span>
          <span>POSTGRESQL · REDIS · SPRING BOOT</span>
        </footer>
      </div>

      {showCreate && (
        <JobModal
          jobs={jobs}
          onClose={() => setShowCreate(false)}
          onSubmit={submitJob}
          busy={submitting}
        />
      )}

      {selectedJob && (
        <JobDetails
          job={jobs.find(item => item.id === selectedJob.id) || selectedJob}
          jobs={jobs}
          token={token}
          onClose={() => setSelectedJob(null)}
          onRetry={retryJob}
          onCancel={cancelJob}
        />
      )}

      <Toast
        toast={toast}
        onClose={() => setToast(null)}
      />
    </div>
  );
}
