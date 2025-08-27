import axios from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000',
});

export const uploadContract = (file) => {
  const form = new FormData();
  form.append('file', file);
  return api.post('/contracts/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const getContracts = (params) => api.get('/contracts', { params });
export const getStatus = (id) => api.get(`/contracts/${id}/status`);
export const getContract = (id) => api.get(`/contracts/${id}`);



