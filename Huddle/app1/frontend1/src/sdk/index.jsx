import React from "react";
import { createRoot } from "react-dom/client";
import HuddleWidget from "./HuddleWidget.jsx";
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

  return { host, root: createRoot(mountNode) };
}

function createHuddleInstance(config = {}) {
  const {
    publicKey,
    sessionToken: initialToken,
    apiBaseUrl = "",
    wsUrl = "",
    livekitUrl = "",
    meetingCode: defaultMeetingCode = "",
    onEvent,
  } = config;

  if (!publicKey || !publicKey.startsWith("pk_")) {
    throw new Error("Huddle requires a valid publicKey starting with 'pk_'.");
  }

  let currentToken = initialToken || "";
  let activeInstance = null;

  configureSdkApi({ apiBaseUrl, wsUrl, livekitUrl, publicKey, sessionToken: currentToken });

  const ensureToken = () => {
    if (!currentToken) {
      throw new Error("Huddle SDK requires a sessionToken minted by your backend.");
    }
  };

  const unmount = () => {
    if (activeInstance) {
      activeInstance.root.unmount();
      activeInstance.host.remove();
      activeInstance = null;
    }
  };

  const renderApp = (targetEl, mode, options = {}) => {
    ensureToken();
    configureSdkApi({ apiBaseUrl, wsUrl, livekitUrl, publicKey, sessionToken: currentToken });
    const initialRoute = options.route || "/dashboard";

    unmount();
    const isInline = mode === "inline";
    const { host, root } = createShadowHost(targetEl, { fullHeight: isInline });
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

  const renderWidget = (targetEl, mode, options = {}) => {
    if (options.view === "app") {
      return renderApp(targetEl, mode, options);
    }
    ensureToken();
    const view = options.view || "lobby";
    const meetingCode = options.meetingCode || defaultMeetingCode;

    if (view !== "schedule" && !meetingCode) {
      throw new Error("meetingCode is required.");
    }

    unmount();
    const { host, root } = createShadowHost(targetEl);
    activeInstance = { host, root };

    root.render(
      <HuddleWidget
        publicKey={publicKey}
        sessionToken={currentToken}
        apiBaseUrl={apiBaseUrl}
        meetingCode={meetingCode}
        initialView={view}
        mode={mode}
        onEvent={onEvent}
        onClose={unmount}
      />
    );
  };

  const scheduleInterview = async ({
    title,
    datetime,
    endDatetime,
    participantEmails = [],
    description = "",
    isWaitingRoomEnabled = false,
  } = {}) => {
    ensureToken();
    if (!title || !datetime) {
      throw new Error("title and datetime are required to schedule an interview.");
    }
    const base = apiBaseUrl.replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/sdk/meetings/schedule/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Api-Key": publicKey,
        Authorization: `Bearer ${currentToken}`,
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
    ensureToken();
    const base = apiBaseUrl.replace(/\/$/, "");
    const res = await fetch(`${base}/api/v1/sdk/meetings/`, {
      method: "GET",
      headers: {
        "X-Api-Key": publicKey,
        Authorization: `Bearer ${currentToken}`,
      },
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || data.detail || "Unable to fetch meetings.");
    }
    return data.meetings || [];
  };

  return {
    open(options = {}) {
      renderWidget(document.body, "modal", options);
    },
    openSchedule(options = {}) {
      renderWidget(document.body, "modal", { ...options, view: "schedule" });
    },
    openApp(options = {}) {
      renderApp(document.body, "modal", options);
    },
    mount(selectorOrEl, options = {}) {
      const el =
        typeof selectorOrEl === "string"
          ? document.querySelector(selectorOrEl)
          : selectorOrEl;
      if (!el) {
        throw new Error("Huddle.mount target element not found.");
      }
      renderWidget(el, "inline", options);
    },
    mountApp(selectorOrEl, options = {}) {
      const el =
        typeof selectorOrEl === "string"
          ? document.querySelector(selectorOrEl)
          : selectorOrEl;
      if (!el) {
        throw new Error("Huddle.mountApp target element not found.");
      }
      renderApp(el, "inline", options);
    },
    scheduleInterview,
    scheduleMeeting: scheduleInterview,
    listMeetings,
    setSessionToken(token) {
      currentToken = token;
      configureSdkApi({ apiBaseUrl, wsUrl, livekitUrl, publicKey, sessionToken: token });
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
