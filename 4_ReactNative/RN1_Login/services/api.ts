// services/api.ts
const API_URL = 'http://192.168.1.67:3001/api';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
}

export interface LoginResponse {
  existe: boolean;
  usuario?: Usuario;
  error?: string;
}

export const loginRequest = async (
  email: string,
  password: string
): Promise<LoginResponse> => {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    return await res.json();
  } catch (error) {
    return {
      existe: false,
      error: 'Error al conectar con el servidor',
    };
  }
};