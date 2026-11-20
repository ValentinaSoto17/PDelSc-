// src/services/api.js
import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const enviarMensaje = async (data) => {
  const res = await api.post('/contacto', data);
  return res.data;
};