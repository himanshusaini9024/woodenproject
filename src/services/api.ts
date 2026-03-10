import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL, // Use environment variable for base URL
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;
