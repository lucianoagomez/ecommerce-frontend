  // src/services/auth.service.ts

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('userData');
  // Opcional: Redirigir al login
  window.location.href = '/login'; 
};