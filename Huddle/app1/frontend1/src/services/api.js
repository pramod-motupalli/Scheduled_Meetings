import axios from "axios";

let sdkConfig = {
  enabled: false,
  apiBaseUrl: "",
  wsUrl: "",
  livekitUrl: "",
  publicKey: "",
  sessionToken: "",
  user: null,
  refreshSession: null,
  onClose: null,
  homeUrl: "",
  onReturnHome: null,
  portalContainer: null,
};

export function configureSdkApi({
  apiBaseUrl = sdkConfig.apiBaseUrl,
  wsUrl = sdkConfig.wsUrl,
  livekitUrl = sdkConfig.livekitUrl,
  publicKey = sdkConfig.publicKey,
  sessionToken = sdkConfig.sessionToken,
  user = sdkConfig.user,
  refreshSession = sdkConfig.refreshSession,
  onClose = sdkConfig.onClose,
  homeUrl = sdkConfig.homeUrl,
  onReturnHome = sdkConfig.onReturnHome,
  portalContainer = sdkConfig.portalContainer,
} = {}) {
  const normalizedBase = apiBaseUrl ? apiBaseUrl.replace(/\/$/, "") : "";
  const normalizedWs = wsUrl ? wsUrl.replace(/\/$/, "") : "";
  const normalizedLk = livekitUrl ? livekitUrl.replace(/\/$/, "") : "";
  sdkConfig = {
    enabled: Boolean(publicKey || sessionToken),
    apiBaseUrl: normalizedBase,
    wsUrl: normalizedWs,
    livekitUrl: normalizedLk,
    publicKey,
    sessionToken,
    user: user || null,
    refreshSession,
    onClose,
    homeUrl,
    onReturnHome,
    portalContainer,
  };
  if (normalizedBase) {
    api.defaults.baseURL = normalizedBase;
    microserviceApi.defaults.baseURL = normalizedBase;
  }
}

export function getSdkConfig() {
  return sdkConfig;
}

export function getCurrentUser() {
  if (sdkConfig.enabled && sdkConfig.user) {
    return {
      id: sdkConfig.user.id || sdkConfig.user.external_user_id || "",
      email: sdkConfig.user.email || "",
      name: sdkConfig.user.name || "",
      role: sdkConfig.user.role || "participant",
    };
  }
  return {
    id: localStorage.getItem("user_id") || "",
    email: localStorage.getItem("email") || "",
    name: localStorage.getItem("name") || localStorage.getItem("username") || "",
    role: localStorage.getItem("role") || "",
  };
}

const api = axios.create({
  baseURL: "",  // relative; backend1 routes live under /socket.io via proxy
  headers: {
    "Content-Type": "application/json",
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
        if (sdkConfig.enabled) {
          if (typeof sdkConfig.refreshSession === "function") {
            try {
              const nextToken = await sdkConfig.refreshSession();
              if (nextToken) {
                originalRequest.headers.Authorization = `Bearer ${nextToken}`;
                return instance(originalRequest);
              }
            } catch (sdkRefreshError) {
              return Promise.reject(sdkRefreshError);
            }
          }
          return Promise.reject(error);
        }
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
          if (sdkConfig.enabled) {
            return Promise.reject(refreshError);
          }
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
  },
});

let pendingSdkTokenPromise = null;

async function getHuddleSessionToken() {
  const cached = sessionStorage.getItem("huddle_session_token");
  const expiresAt = Number(sessionStorage.getItem("huddle_session_expires_at") || 0);
  if (cached && expiresAt > Date.now() + 30000) {
    return cached;
  }

  if (!pendingSdkTokenPromise) {
    pendingSdkTokenPromise = api
      .post("/api/auth/huddle-token/", {})
      .then((res) => {
        const token = res.data?.session_token;
        const expiresIn = Number(res.data?.expires_in || 900);
        if (token) {
          sessionStorage.setItem("huddle_session_token", token);
          sessionStorage.setItem("huddle_session_expires_at", String(Date.now() + expiresIn * 1000));
        }
        return token || null;
      })
      .catch(() => null)
      .finally(() => {
        pendingSdkTokenPromise = null;
      });
  }

  return pendingSdkTokenPromise;
}

microserviceApi.interceptors.request.use(
  async (config) => {
    if (sdkConfig.enabled) {
      if (sdkConfig.publicKey) {
        config.headers["X-Api-Key"] = sdkConfig.publicKey;
      }
      if (sdkConfig.sessionToken) {
        config.headers.Authorization = `Bearer ${sdkConfig.sessionToken}`;
      }
      return config;
    }

    const authToken = localStorage.getItem("token");
    if (authToken) {
      const sdkToken = await getHuddleSessionToken();
      config.headers.Authorization = `Bearer ${sdkToken || authToken}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

attachRefreshInterceptor(microserviceApi);

export default api;