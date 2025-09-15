import axios from 'axios';

export function createAxiosInstance(token) {
  const instance = axios.create({
    baseURL: process.env.API_BASE_URL || 'http://localhost:3000',
    timeout: 10000,
  });

  
  instance.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  
  instance.interceptors.response.use(
    (response) => response,
    (error) => {
      // we can handle different httpcode 
      console.error("API error:", error.response?.status);
      return Promise.reject(error);
    }
  );

  return instance;
}