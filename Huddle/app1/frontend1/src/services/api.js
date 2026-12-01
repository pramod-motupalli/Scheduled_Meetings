import axios from "axios";

const api = axios.create({
  baseURL: "",  // relative; backend1 routes live under /socket.io via proxy
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

api.interceptors.request.use(
  (config) => {
    // You can modify the config here before sending the request
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const attachRefreshInterceptor = (instance) => {
  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;
      if (error.response?.status === 401 && !originalRequest?._retry) {
        originalRequest._retry = true;
        try {
          const refreshToken = localStorage.getItem("refresh");
          if (refreshToken) {
            const res = await axios.post(`/api/auth/refresh/`, { refresh: refreshToken });
            if (res.data && res.data.access) {
              localStorage.setItem("token", res.data.access);
              originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
              return instance(originalRequest);
            }
          }
        } catch (refreshError) {
          localStorage.removeItem("token");
          localStorage.removeItem("refresh");
          window.location.href = "/login";
          return Promise.reject(refreshError);
        }
      }
      return Promise.reject(error);
    }
  );
};

attachRefreshInterceptor(api);

export const microserviceApi = axios.create({
  baseURL: "",  // relative; all /api/* calls are proxied to :8000 by Vite
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

microserviceApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // X-Api-Key is injected by the API Gateway for first-party traffic.
    // Only attach if explicitly provided in sessionStorage for developer testing.
    const apiKey = sessionStorage.getItem("api_key") || "";
    if (apiKey && apiKey !== "null" && apiKey !== "undefined") {
      config.headers["X-Api-Key"] = apiKey;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

attachRefreshInterceptor(microserviceApi);

export default api;