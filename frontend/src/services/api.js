import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts a human-readable message and optional field errors from an Axios error.
 */
export function extractApiError(error) {
  if (error.response?.data) {
    return {
      message:
        error.response.data.message ||
        `Request failed with status ${error.response.status}.`,
      fieldErrors: error.response.data.errors || null,
      status: error.response.status,
    };
  }

  if (error.request) {
    return {
      message:
        'Unable to reach the InternTrack API server. Make sure the backend server and MongoDB are running.',
      fieldErrors: null,
      status: 0,
    };
  }

  return {
    message: error.message || 'An unexpected error occurred.',
    fieldErrors: null,
    status: 0,
  };
}

export async function checkHealth() {
  const response = await api.get('/health');
  return response.data;
}

export async function fetchDashboardStats() {
  const response = await api.get('/internships/stats');
  return response.data.data;
}

export async function fetchInternships({ search = '', status = 'All' } = {}) {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status && status !== 'All') params.status = status;

  const response = await api.get('/internships', { params });
  return response.data.data;
}

export async function fetchInternshipById(id) {
  const response = await api.get(`/internships/${id}`);
  return response.data.data;
}

export async function createInternship(payload) {
  const response = await api.post('/internships', payload);
  return response.data;
}

export async function updateInternship(id, payload) {
  const response = await api.put(`/internships/${id}`, payload);
  return response.data;
}

export async function deleteInternship(id) {
  const response = await api.delete(`/internships/${id}`);
  return response.data;
}

export default api;
