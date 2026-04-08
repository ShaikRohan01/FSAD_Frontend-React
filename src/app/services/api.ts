import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),

  register: (userData: { name: string; email: string; password: string; role: string }) =>
    api.post('/auth/register', userData),
};

export const courseAPI = {
  getAllCourses: () => api.get('/courses'),
  getCourseById: (id: number) => api.get(`/courses/${id}`),
  createCourse: (course: any) => api.post('/courses', course),
  updateCourse: (id: number, course: any) => api.put(`/courses/${id}`, course),
  deleteCourse: (id: number) => api.delete(`/courses/${id}`),
  searchCourses: (keyword: string) => api.get(`/courses/search?keyword=${keyword}`),
};

export const enrollmentAPI = {
  enroll: (userId: number, courseId: number) =>
    api.post('/enrollments', null, { params: { userId, courseId } }),
  getUserEnrollments: (userId: number) => api.get(`/enrollments/user/${userId}`),
  updateProgress: (enrollmentId: number, progress: number) =>
    api.put(`/enrollments/${enrollmentId}/progress`, null, { params: { progress } }),
};

export default api;