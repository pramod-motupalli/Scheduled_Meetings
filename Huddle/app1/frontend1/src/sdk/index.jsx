import React from "react";
import { createRoot } from "react-dom/client";
import HuddleWidget from "./HuddleWidget.jsx";
import sdkCss from "./sdk.css?inline";

function createShadowHost(targetEl) {
  const host = document.createElement("div");
  host.setAttribute("data-huddle-sdk", "true");
  targetEl.appendChild(host);

  const shadow = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = sdkCss;
  shadow.appendChild(style);

  const mountNode = document.createElement("div");
  shadow.appendChild(mountNode);

  return { host, root: createRoot(mountNode) };
}

export function init(config = {}) {
  const { publicKey, sessionToken: initialToken, apiBaseUrl = "", onEvent } = config;
  if (!publicKey || !publicKey.startsWith("pk_")) {
    throw new Error("Huddle.init requires a valid publicKey starting with 'pk_'.");
  }

  let currentToken = initialToken || "";
  let activeInstance = null;

  const unmount = () => {
    if (activeInstance) {
      activeInstance.root.unmount();
      activeInstance.host.remove();
      activeInstance = null;
    }
  };

  const renderWidget = (targetEl, mode, { meetingCode }) => {
    if (!currentToken) {
      throw new Error("Huddle SDK requires a sessionToken minted by your backend.");
    }
    if (!meetingCode) {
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
        mode={mode}
        onEvent={onEvent}
        onClose={unmount}
      />
    );
  };

  return {
    open(options) {
      renderWidget(document.body, "modal", options || {});
    },
    mount(selectorOrEl, options) {
      const el = typeof selectorOrEl === "string" ? document.querySelector(selectorOrEl) : selectorOrEl;
      if (!el) {
        throw new Error("Huddle.mount target element not found.");
      }
      renderWidget(el, "inline", options || {});
    },
    setSessionToken(token) {
      currentToken = token;
    },
    destroy: unmount,
  };
}

if (typeof window !== "undefined") {
  window.Huddle = { init };
}

export default { init };
