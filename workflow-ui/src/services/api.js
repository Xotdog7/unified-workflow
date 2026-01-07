import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

export const getWorkflows = async () => {
  const response = await api.get('/workflows/list');
  return response.data;
};

export const runWorkflow = async (workflowId) => {
  const response = await api.post(`/workflows/run/${workflowId}`);
  return response.data;
};

export const getWorkflowStatus = async (runId) => {
  const response = await api.get(`/workflows/status/${runId}`);
  return response.data;
};

export const getWorkflowData = async (runId) => {
  const response = await api.get(`/workflows/data/${runId}`);
  return response.data;
};

export const runCustomWorkflow = async (workflowDef) => {
  const response = await api.post('/workflows/run', workflowDef);
  return response.data;
};

export default {
  getWorkflows,
  runWorkflow,
  getWorkflowStatus,
  getWorkflowData,
  runCustomWorkflow
};
