import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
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

  register: (userData: {
    name: string;
    email: string;
    password: string;
    role: 'STUDENT' | 'EDUCATOR';
  }) => api.post('/auth/register', userData),
};

export const courseAPI = {
  getAllCourses: () => api.get('/courses'),
  getMyCourses: () => api.get('/courses/my'),
  getCourseById: (id: number) => api.get(`/courses/${id}`),
  createCourse: (course: {
    title: string;
    description: string;
    price: number;
  }) => api.post('/courses', course),
  updateCourse: (
    id: number,
    course: {
      title: string;
      description: string;
      price: number;
    }
  ) => api.put(`/courses/${id}`, course),
  deleteCourse: (id: number) => api.delete(`/courses/${id}`),
};

export const enrollmentAPI = {
  enroll: (courseId: number) => api.post(`/enrollments/${courseId}`),
  getMyEnrollments: () => api.get('/enrollments/my-courses'),
  getEducatorStudents: () => api.get('/enrollments/educator/students'),
};

export default api;
