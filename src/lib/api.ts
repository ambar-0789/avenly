const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

type ApiOptions = RequestInit;

export function getAuthToken(): string {
  return sessionStorage.getItem('av_token') || '';
}

export function setAuthSession({ token, user }: { token?: string; user?: unknown }) {
  if (token) sessionStorage.setItem('av_token', token);
  if (user) sessionStorage.setItem('av_user', JSON.stringify(user));
}

export function clearAuthSession() {
  sessionStorage.removeItem('av_token');
  sessionStorage.removeItem('av_user');
}

export async function apiRequest(path: string, options: ApiOptions = {}) {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const body = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error((body as { message?: string })?.message || 'Request failed') as Error & {
      status?: number;
      body?: unknown;
    };
    error.status = response.status;
    error.body = body;
    throw error;
  }

  return body;
}

export const api = {
  signup: (payload: unknown) => apiRequest('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  verifyOtp: (payload: unknown) => apiRequest('/auth/verify-otp', { method: 'POST', body: JSON.stringify(payload) }),
  setPassword: (payload: unknown) => apiRequest('/auth/set-password', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload: unknown) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => apiRequest('/auth/me'),
  saveProfile: (role: string, payload: unknown) => apiRequest(`/profiles/${role}`, { method: 'POST', body: JSON.stringify(payload) }),
  getProfile: (role: string) => apiRequest(`/profiles/${role}`),
  wordWoodsAdjust: (payload: unknown) => apiRequest('/games/word-woods/adjust', { method: 'POST', body: JSON.stringify(payload) }),
  saveWordWoodsSession: (payload: unknown) => apiRequest('/games/word-woods/session', { method: 'POST', body: JSON.stringify(payload) }),
  getWordWoodsHistory: (studentId: string) => apiRequest(`/games/word-woods/history/${encodeURIComponent(studentId)}`),
  sendAnalytics: (events: unknown[]) => apiRequest('/analytics/events', { method: 'POST', body: JSON.stringify({ events }) }),
  teacherDashboard: () => apiRequest('/dashboards/teacher'),
  parentDashboard: () => apiRequest('/dashboards/parent'),
  studentDashboard: () => apiRequest('/dashboards/student'),
};

