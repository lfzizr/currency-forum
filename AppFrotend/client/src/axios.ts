import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:3000/api',
});

instance.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) {
    // 修改后
    config.headers.Authorization = token.replace(/^Bearer\s+/i, '');
  }
  return config;
});

export default instance;
