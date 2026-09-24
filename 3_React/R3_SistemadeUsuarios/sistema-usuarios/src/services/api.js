import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

export const loginRequest = async (data) => {
  const res = await api.post('/login', data);
  return res.data;
};

export const registerRequest = async (data) => {
  const res = await api.post('/register', data);
  return res.data;
};