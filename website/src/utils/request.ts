import axios from 'axios';
import { get_access_token } from './token';

export const request = axios.create({
  baseURL: '/',
});

request.interceptors.request.use(
  (config) => {
    const token = get_access_token();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

request.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  },
);
