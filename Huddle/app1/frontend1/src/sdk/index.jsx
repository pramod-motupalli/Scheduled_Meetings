import React from "react";
import { createRoot } from "react-dom/client";
import { EmbeddedApp } from "../App.jsx";
import { configureSdkApi } from "../services/api.js";
import appCss from "../index.css?inline";
import sdkCss from "./sdk.css?inline";

function createShadowHost(targetEl, { fullHeight = false } = {}) {
  const host = document.createElement("div");
  host.setAttribute("data-huddle-sdk", "true");
  if (fullHeight) {
    host.style.width = "100%";
    host.style.height = "100%";
    host.style.display = "block";
  }
  targetEl.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `${appCss}\n${sdkCss}`;
  shadow.appendChild(style);

  const mountNode = document.createElement("div");
  if (fullHeight) {
    mountNode.style.width = "100%";
    mountNode.style.height = "100%";
  }
  shadow.appendChild(mountNode);

  return { host, root: createRoot(mountNode), mountNode };
}

function decodeJwtPayload(token) {
  try {
    const parts = String(token || "").split(".");
    if (parts.length !== 3) return null;
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
}

function decodeJwtExpMs(token) {
  const payload = decodeJwtPayload(token);
  return payload && typeof payload.exp === "number" ? payload.exp * 1000 : null;
}

function decodeJwtUser(token) {
  const payload = decodeJwtPayload(token);
  if (!payload || !payload.email) return null;
  return {
    id: payload.user_id || payload.sub || "",
    external_user_id: payload.external_user_id || "",
    email: payload.email,
    name: payload.name || payload.email.split("@")[0],
    role: payload.role || "participant",
  };
}

function createHuddleInstance(config = {}) {
  const {
    publicKey,
    sessionToken: initialToken,
    user: initialUser = null,
    sessionEndpoint = "",
    sessionRequestInit = {},
    getSession,
    apiBaseUrl = "",
    wsUrl = "",
    livekitUrl = "",
    meetingCode: defaultMeetingCode = "",
    refreshSessionToken,
    onEvent,
    homeUrl = "",
    onReturnHome = null,
  } = config;

  if (!publicKey || !publicKey.startsWith("pk_")) {
    throw new Error("Huddle requires a valid publicKey starting with 'pk_'.");
  }

  let currentToken = initialToken || "";
  let currentUser = initialUser || (currentToken ? decodeJwtUser(currentToken) : null);
  let activeInstance = null;
  let refreshTimerId = null;
  let pendingRefreshPromise = null;
  let pendingBootstrapPromise = null;

  const clearRefreshTimer = () => {
    if (refreshTimerId !== null) {
      clearTimeout(refreshTimerId);
      refreshTimerId = null;
    }
  };

  const applySessionToken = (token, user = currentUser) => {
    currentToken = token || "";
    currentUser = user || (currentToken ? decodeJwtUser(currentToken) : null);
    configureSdkApi({
      apiBaseUrl,
      wsUrl,
      livekitUrl,
      publicKey,
      sessionToken: currentToken,
      user: currentUser,
      refreshSession,
      homeUrl,
      onReturnHome,
      onClose: () => {
        unmount();
        if (typeof onEvent === "function") {
          onEvent({ type: "closed", detail: {} });
        }
      },
    });
    scheduleProactiveRefresh(currentToken);
  };

  const bootstrapSession = async (options = {}) => {
    if (pendingBootstrapPromise) {
      return pendingBootstrapPromise;
    }

    pendingBootstrapPromise = (async () => {
      let data = null;
      const meetingCode = options.meetingCode || defaultMeetingCode || "";

      if (typeof getSession === "function") {
        data = await getSession({ meetingCode });
      } else if (sessionEndpoint) {
        const method = (sessionRequestInit.method || "POST").toUpperCase();
        const headers = {
          "Content-Type": "application/json",
          ...(sessionRequestInit.headers || {}),
        };
        const init = {
          credentials: "include",
          ...sessionRequestInit,
          method,
          headers,
        };
        if (method !== "GET" && method !== "HEAD" && !init.body) {
          init.body = JSON.stringify(meetingCode ? { meeting_code: meetingCode } : {});
        }
        const res = await fetch(sessionEndpoint, init);
        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error(errBody.error || errBody.detail || `Session request failed (${res.status}).`);
        }
        data = await res.json();
      } else {
        throw new Error("Huddle SDK requires a sessionToken, sessionEndpoint, or getSession callback.");
      }

      const token =
        typeof data === "string" ? data : data?.session_token || data?.sessionToken || "";
      if (!token) {
        throw new Error("Host session endpoint did not return a session_token.");
      }

      const user = (typeof data === "object" && data?.user) || decodeJwtUser(token);
      applySessionToken(token, user);
      if (typeof onEvent === "function") {
        onEvent({ type: "authenticated", detail: { user: currentUser } });
      }
      return currentToken;
    })().finally(() => {
      pendingBootstrapPromise = null;
    });

    return pendingBootstrapPromise;
  };

  const refreshSession = async () => {
    if (pendingRefreshPromise) {
      return pendingRefreshPromise;
    }

    pendingRefreshPromise = (async () => {
      const base = apiBaseUrl.replace(/\/$/, "");
      if (currentToken) {
        try {
          const res = await fetch(`${base}/api/v1/sdk/session/refresh/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-Api-Key": publicKey,
              Authorization: `Bearer ${currentToken}`,
            },
            body: JSON.stringify(defaultMeetingCode ? { meeting_code: defaultMeetingCode } : {}),
          });
          if (res.ok) {
            const data = await res.json();
            if (data?.session_token) {
              applySessionToken(data.session_token, currentUser);
              if (typeof onEvent === "function") {
                onEvent({ type: "tokenRefreshed", detail: { expiresIn: data.expires_in } });
              }
              return data.session_token;
            }
          }
        } catch {
          // Fall through to host callback or bootstrap
        }
      }

      if (typeof refreshSessionToken === "function") {
        const hostToken = await refreshSessionToken();
        if (hostToken) {
          applySessionToken(hostToken, currentUser);
          if (typeof onEvent === "function") {
            onEvent({ type: "tokenRefreshed", detail: {} });
          }
          return hostToken;
        }
      }

      if (sessionEndpoint || typeof getSession === "function") {
        return bootstrapSession();
      }

      throw new Error("Unable to refresh Huddle session token.");
    })().finally(() => {
      pendingRefreshPromise = null;
    });

    return pendingRefreshPromise;
  };

  function scheduleProactiveRefresh(token) {
    clearRefreshTimer();
    const expMs = decodeJwtExpMs(token);
    if (!expMs) return;

    const remainingMs = expMs - Date.now();
    if (remainingMs <= 0) return;

    // Refresh 60s before expiry (or halfway through if TTL is under 2 minutes).
    const leadMs = Math.min(60_000, Math.floor(remainingMs / 2));
    const delayMs = Math.min(Math.max(remainingMs - leadMs, 5_000), 2_147_483_647);

    refreshTimerId = setTimeout(() => {
      refreshSession().catch(() => {
        // Silent in background; next API call or host callback can still recover.
      });
    }, delayMs);
  }

  applySessionToken(currentToken, currentUser);

  if (!currentToken && (sessionEndpoint || typeof getSession === "function")) {
    bootstrapSession().catch(() => {
      // Retried when ensureReady() is awaited by open/mount/API calls.
    });
  }

  const ensureReady = async (options = {}) => {
    if (currentToken) {
      return currentToken;
    }
    if (pendingBootstrapPromise) {
      return pendingBootstrapPromise;
    }
    if (sessionEndpoint || typeof getSession === "function") {
      return bootstrapSession(options);
    }
    throw new Error("Huddle SDK requires a sessionToken minted by your backend.");
  };

  const unmount = () => {
    clearRefreshTimer();
    configureSdkApi({ portalContainer: null });
    if (activeInstance) {
      activeInstance.root.unmount();
      activeInstance.host.remove();
      activeInstance = null;
    }
  };

  const resolveInitialRoute = (options = {}) => {
    if (options.route) {
      return options.route;
    }

    const view = options.view || "lobby";
    if (view === "app" || view === "schedule") {
      return "/dashboard";
    }

    const meetingCode = options.meetingCode || defaultMeetingCode;
    if (!meetingCode) {
      throw new Error("meetingCode is required.");
    }

    if (view === "room") {
      const params = new URLSearchParams();
      if (options.name) params.set("name", options.name);
      if (options.role) params.set("role", options.role);
      const query = params.toString();
      return `/room/${encodeURIComponent(meetingCode)}${query ? `?${query}` : ""}`;
    }

    return `/lobby/${encodeURIComponent(meetingCode)}`;
  };

  const renderApp = async (targetEl, mode, options = {}) => {
    await ensureReady(options);
    applySessionToken(currentToken, currentUser);
    const initialRoute = resolveInitialRoute(options);

    unmount();
    const isInline = mode === "inline";
    const { host, root, mountNode } = createShadowHost(targetEl, { fullHeight: isInline });
    configureSdkApi({ portalContainer: mountNode });
    activeInstance = { host, root };

    if (isInline) {
      root.render(
        <div style={{ width: "100%", height: "100%", minHeight: "600px", position: "relative", overflow: "auto" }}>
          <EmbeddedApp initialRoute={initialRoute} />
        </div>
      );
      return;
    }

    root.render(
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 2147483647,
          background: "rgba(15, 23, 42, 0.72)",
          backdropFilter: "blur(6px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "1360px",
            height: "92vh",
            background: "#f7f8fa",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.45)",
          }}
        >
          <button
            type="button"
            onClick={unmount}
            aria-label="Close Huddle"
            style={{
              position: "absolute",
              top: "12px",
              right: "12px",
              zIndex: 50,
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              border: "1px solid rgba(15, 23, 42, 0.12)",
              background: "#ffffff",
              color: "#0f172a",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ✕
          </button>
          <div style={{ width: "100%", height: "100%", overflow: "auto" }}>
            <EmbeddedApp initialRoute={initialRoute} />
          </div>
        </div>
      </div>
    );
  };

  const renderScreen = (targetEl, mode, options = {}) => {
    return renderApp(targetEl, mode, options);
  };

  const sdkFetch = async (path, init = {}) => {
    await ensureReady();
    const base = apiBaseUrl.replace(/\/$/, "");
    const doFetch = (token) =>
      fetch(`${base}${path}`, {
        ...init,
        headers: {
          ...init.headers,
          "X-Api-Key": publicKey,
          Authorization: `Bearer ${token}`,
        },
      });

    let res = await doFetch(currentToken);
    if (res.status === 401) {
      try {
        const nextToken = await refreshSession();
        res = await doFetch(nextToken);
      } catch {
        // Return original 401 response so caller handles the error message.
      }
    }
    return res;
  };

  const scheduleInterview = async ({
    title,
    datetime,
    endDatetime,
    participantEmails = [],
    description = "",
    isWaitingRoomEnabled = false,
  } = {}) => {
    await ensureReady();
    if (!title || !datetime) {
      throw new Error("title and datetime are required to schedule an interview.");
    }
    const res = await sdkFetch("/api/v1/sdk/meetings/schedule/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        datetime,
        end_datetime: endDatetime,
        participant_emails: participantEmails,
        is_waiting_room_enabled: isWaitingRoomEnabled,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || data.detail || "Unable to schedule interview.");
    }
    if (typeof onEvent === "function") {
      onEvent({ type: "scheduled", detail: { meeting: data.meeting } });
    }
    return data.meeting;
  };

  const listMeetings = async () => {
    const res = await sdkFetch("/api/v1/sdk/meetings/", { method: "GET" });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || data.detail || "Unable to fetch meetings.");
    }
    return data.meetings || [];
  };

  return {
    open(options = {}) {
      return renderScreen(document.body, "modal", options);
    },
    openSchedule(options = {}) {
      return renderScreen(document.body, "modal", { ...options, view: "schedule" });
    },
    openApp(options = {}) {
      return renderScreen(document.body, "modal", { ...options, view: "app" });
    },
    mount(selectorOrEl, options = {}) {
      const el =
        typeof selectorOrEl === "string"
          ? document.querySelector(selectorOrEl)
          : selectorOrEl;
      if (!el) {
        throw new Error("Huddle.mount target element not found.");
      }
      return renderScreen(el, "inline", options);
    },
    mountApp(selectorOrEl, options = {}) {
      const el =
        typeof selectorOrEl === "string"
          ? document.querySelector(selectorOrEl)
          : selectorOrEl;
      if (!el) {
        throw new Error("Huddle.mountApp target element not found.");
      }
      return renderScreen(el, "inline", { ...options, view: "app" });
    },
    ready: ensureReady,
    getUser: () => currentUser,
    scheduleInterview,
    scheduleMeeting: scheduleInterview,
    listMeetings,
    refreshSession,
    setSessionToken(token, user) {
      applySessionToken(token, user);
    },
    destroy: unmount,
  };
}

/**
 * Supports both Razorpay-style (`new Huddle(config).open()`)
 * and Stripe-style (`Huddle.init(config).open({ meetingCode })`).
 */
function Huddle(config = {}) {
  return createHuddleInstance(config);
}

Huddle.init = createHuddleInstance;

if (typeof window !== "undefined") {
  window.Huddle = Huddle;
}

export default Huddle;
