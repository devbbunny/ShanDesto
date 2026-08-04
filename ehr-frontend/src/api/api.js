import axios from 'axios';

export const api = axios.create({
  baseURL:import.meta.env.FASTAPI_API_URL,
})


api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem('token');
  const secretKey = sessionStorage.getItem('secretKey');  

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (secretKey) {
    config.headers['X-Secret-Key'] = secretKey;   
  }

  // Optional: add any other global headers (timezone, practice id, etc.)
//   config.headers['Time-Zone'] = sessionStorage.getItem('timezone') || 'UTC';
//   config.headers['Practice-Id'] = sessionStorage.getItem('practiceId') || '';

  return config;
});


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      // e.g. redirect to login or show unauthorized modal
    }
    return Promise.reject(error);
  }
);

export default apiClient;





// export const Clientapi = axios.create({
//   baseURL:import.meta.env.VITE_REACT_APP_CLIENT,
// })

// api.interceptors

// export default apiClient;
