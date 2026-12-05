
const API_URL = '/api';

// Common function for API requests
async function request(path, options = {}) {
  const { token, ...otherOptions } = options;

  const response = await fetch(`${API_URL}${path}`, {
    ...otherOptions,
    headers: {
      ...(otherOptions.body && {
        'Content-Type': 'application/json'
      }),
      ...(token && {
        Authorization: `Bearer ${token}`
      }),
      ...otherOptions.headers
    }
  });

  const text = await response.text();

  let data = null;

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!response.ok) {
    const error = new Error(
  data?.message || data?.error || 'Something went wrong'
);

error.status = response.status;
throw error;
  }

  return data;
}

// Get dashboard information
export function getDashboard(token) {
  return request('/dashboard', { token });
}

// Get all jobs
export function getJobs(token) {
  return request('/jobs', { token });
}

// Create a new job
export function createJob(token, jobData) {
  return request('/jobs', {
    token,
    method: 'POST',
    body: JSON.stringify(jobData)
  });
}

// Retry or cancel a job
export function updateJob(token, jobId, action) {
  return request(`/jobs/${jobId}/${action}`, {
    token,
    method: 'POST'
  });
}

// Get job execution history
export function getJobEvents(token, jobId) {
  return request(`/jobs/${jobId}/events`, { token });
}

// Login or register
export function authenticate(mode, userData) {
  return request(`/auth/${mode}`, {
    method: 'POST',
    body: JSON.stringify(userData)
  });
}

// Get logged-in user
export function getCurrentUser(token) {
  return request('/auth/me', { token });
}

