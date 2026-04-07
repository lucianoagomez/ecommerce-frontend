import api from './api';

export const login = async (email: string, password: string) => {
  try {
    // Ajusta la ruta '/auth/signin' a la que tengas en tu NestJS
    const response = await api.post('/auth/signin', { email, password });
    
    if (response.data && response.data.token) {
      // Guardamos el JWT en el LocalStorage
      localStorage.setItem('token', response.data.token);
      // Opcional: guardar datos básicos del usuario si tu API los envía
      // localStorage.setItem('userData', JSON.stringify(response.data.user));
    }
    
    return response.data;
  } catch (error: any) {
    // Aquí manejamos el error que viene de NestJS (BadRequest, Unauthorized, etc.)
    throw error.response?.data?.message || 'Error al iniciar sesión';
  };



};