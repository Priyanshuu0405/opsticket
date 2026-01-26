import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // Proxy is set in vite.config.js
});

export const getDashboardSummary = async () => {
  const response = await api.get('/dashboard/summary');
  return response.data;
};

export const getVolumeData = async () => {
  const response = await api.get('/dashboard/volume');
  return response.data;
};

export const getTicketOverview = async () => {
  const response = await api.get('/tickets/overview');
  return response.data;
};

export const getOperatorPerformance = async () => {
  const response = await api.get('/operators/performance');
  return response.data;
};

export const getLogs = async () => {
  const response = await api.get('/logs');
  return response.data;
};
