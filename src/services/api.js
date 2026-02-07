import axios from 'axios';

// Leemos la URL del backend desde las variables de entorno
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Creamos una instancia de axios con configuración base
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar el token en cada petición
api.interceptors.request.use(
  (config) => {
    // Antes de cada petición, revisamos si hay token y lo agregamos
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el backend responde 401 (no autenticado), limpiamos el token
    // y redirigimos al login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Endpoints de autenticación
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

// Endpoints de usuarios
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data)
};

// Endpoints de publicaciones
export const postsAPI = {
  // Obtener todas las publicaciones con filtros opcionales
  getAll: (params) => api.get('/posts', { params }),
  
  // Obtener una publicación específica
  getById: (id) => api.get(`/posts/${id}`),
  
  // Crear nueva publicación (con imágenes)
  create: (data) => api.post('/posts', data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  
  // Actualizar publicación
  update: (id, data) => api.put(`/posts/${id}`, data),
  
  // Eliminar publicación
  delete: (id) => api.delete(`/posts/${id}`),
  
  // Obtener mis publicaciones
  getMyPosts: () => api.get('/posts/my-posts')
};

// Endpoints de favoritos
export const favoritesAPI = {
  // Obtener mis favoritos
  getAll: () => api.get('/favorites'),
  
  // Agregar a favoritos
  add: (postId) => api.post('/favorites', { post_id: postId }),
  
  // Quitar de favoritos
  remove: (postId) => api.delete(`/favorites/${postId}`)
};

// Exportamos la instancia de axios por si necesitamos hacer peticiones personalizadas
export default api;
