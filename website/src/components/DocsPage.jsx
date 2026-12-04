import { useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  ExternalLink,
  Info,
  Search,
  Server,
  ShieldAlert,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';

const SECTIONS = [
  { id: 'architecture-overview', number: '1', title: 'Architecture Overview' },
  { id: 'keys-urls-env', number: '2', title: 'Keys, URLs & Environment Variables' },
  { id: 'cors-config', number: '3', title: 'Microservice CORS Configuration' },
  { id: 'backend-integration', number: '4', title: 'Host Backend Integration' },
  { id: 'frontend-integration', number: '5', title: 'Host Frontend Integration' },
  { id: 'routing-deep-links', number: '6', title: 'Routing, Deep Links & Full-Screen UX' },
  { id: 'api-websocket-ref', number: '7', title: 'Microservice API & WebSocket Reference' },
  { id: 'troubleshooting', number: '8', title: 'Troubleshooting' },
];

const SUMMARY_TABLE = [
  {
    item: 'HUDDLE_SECRET_KEY (sk_live_...)',
    where: 'Host Backend .env only',
    safe: false,
    safeText: 'NO — server-to-server only',
  },
  {
    item: 'HUDDLE_MICROSERVICE_URL (https://microservice.gahiresync.com)',
    where: 'Host Backend .env',
    safe: true,
    safeText: 'Yes',
  },
  {
    item: 'PUBLIC_KEY (pk_live_...)',
    where: 'Host Frontend .env',
    safe: true,
    safeText: 'YES — sent in X-Api-Key',
  },
  {
    item: 'API_URL (https://microservice.gahiresync.com)',
    where: 'Host Frontend .env',
    safe: true,
    safeText: 'Yes',
  },
  {
    item: 'WS_URL (wss://microservice.gahiresync.com)',
    where: 'Host Frontend .env',
    safe: true,
    safeText: 'Yes',
  },
  {
    item: 'SDK Bundle (.../sdk/huddle.iife.js)',
    where: 'Host index.html <script> tag',
    safe: true,
    safeText: 'Yes',
  },
];

const ROUTES = [
  { route: '/dashboard', desc: 'Full Huddle dashboard (Create Huddle, Calendar, Ongoing / Scheduled / Completed tabs)' },
  { route: '/lobby/<meeting_id>', desc: 'Pre-join camera/microphone lobby' },
  { route: '/room/<meeting_id>', desc: 'Full LiveKit video meeting room' },
  { route: '/audio/<meeting_id>', desc: 'Audio / classic meeting room' },
  { route: '/message', desc: 'Chat list and chat window' },
  { route: '/thank-you', desc: 'Post-meeting screen' },
];

const SDK_ENDPOINTS = [
  { method: 'POST', path: '/api/v1/sdk/session/', desc: 'Mint session_token (X-Api-Secret)' },
  { method: 'POST', path: '/api/v1/sdk/session/refresh/', desc: 'Refresh token (X-Api-Key + Bearer)' },
  { method: 'GET', path: '/api/v1/sdk/meetings/', desc: 'List meetings (X-Api-Key + Bearer)' },
  { method: 'POST', path: '/api/v1/sdk/meetings/schedule/', desc: 'Schedule meeting (X-Api-Key + Bearer)' },
  { method: 'GET', path: '/api/v1/sdk/meetings/<meeting_id>/join/', desc: 'Get LiveKit token (X-Api-Key + Bearer)' },
];

const WS_ENDPOINTS = [
  { path: 'ws/participants/<meeting_id>/', desc: 'Live participant grid updates' },
  { path: 'ws/chat/<meeting_id>/', desc: 'Real-time meeting chat' },
];

const TROUBLESHOOTING_ROWS = [
  {
    issue: 'Token endpoint returns 503',
    cause: 'Backend started before HUDDLE_SECRET_KEY was added to .env',
    solution: 'Restart the backend process',
  },
  {
    issue: '403 / Browser CORS error',
    cause: 'Host origin not registered with --origin, or microservice CORS blocks origin / X-Api-Key / Authorization / OPTIONS',
    solution: 'Register exact scheme + host + port via create_sdk_keys and update microservice CORS config',
  },
  {
    issue: 'WebSocket fails',
    cause: 'Microservice running with Django runserver instead of Daphne',
    solution: 'Run microservice with Daphne (backend.asgi:application)',
  },
  {
    issue: '401 Token expired',
    cause: 'session_token expired after 15 min (900s)',
    solution: 'Pass refreshSessionToken in Huddle.init() or call huddle.setSessionToken(newToken)',
  },
  {
    issue: '404 on /<org>/b/<code>',
    cause: 'Host router missing /:orgSlug/b/:meetingCode',
    solution: 'Add the route and mount Huddle full-screen',
  },
  {
    issue: 'Logged-out meeting link redirects to /',
    cause: 'Login page hardcodes redirect to /',
    solution: 'Save pre-login URL and navigate back after auth',
  },
  {
    issue: 'Meeting controls clipped inside sidebar',
    cause: 'Parent container has overflow: hidden or constrained height',
    solution: 'Promote wrapper to position: fixed; inset: 0; width: 100vw; height: 100vh during lobby/meeting',
  },
];

const CLI_REGISTER_CODE = `venv\\Scripts\\python.exe Huddle\\microservices\\manage.py create_sdk_keys ^
  --product your_app_slug ^
  --name "Your App Name" ^
  --origin http://localhost:3000 ^
  --origin http://localhost:5173 ^
  --origin https://app.yourdomain.com`;

const BACKEND_ENV_CODE = `HUDDLE_SECRET_KEY=sk_live_YOUR_SECRET_KEY
HUDDLE_MICROSERVICE_URL=https://microservice.gahiresync.com`;

const FRONTEND_ENV_CODE = `VITE_HUDDLE_PUBLIC_KEY=pk_live_YOUR_PUBLIC_KEY
VITE_HUDDLE_API_URL=https://microservice.gahiresync.com
VITE_HUDDLE_WS_URL=wss://microservice.gahiresync.com`;

const DJANGO_CODE = `# views.py
import os
import requests
from django.conf import settings
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def huddle_token_exchange(request):
    secret_key = os.getenv("HUDDLE_SECRET_KEY") or getattr(settings, "HUDDLE_SECRET_KEY", "")
    microservice_url = (
        os.getenv("HUDDLE_MICROSERVICE_URL")
        or getattr(settings, "HUDDLE_MICROSERVICE_URL", "https://microservice.gahiresync.com")
    ).rstrip("/")

    if not secret_key:
        return Response(
            {"error": "HUDDLE_SECRET_KEY is not configured on the server."},
            status=status.HTTP_503_SERVICE_UNAVAILABLE,
        )

    user = request.user
    # Determine role strictly server-side (never trust client-sent role for guests/candidates)
    is_host = getattr(user, "is_staff", False) or getattr(user, "can_host_meetings", False)
    role = "host" if is_host else "participant"
    meeting_code = request.data.get("meeting_code", "")

    payload = {
        "external_user_id": str(user.id),
        "email": user.email,
        "name": user.get_full_name() or user.username or user.email,
        "role": role,
        "meeting_code": meeting_code,
    }

    try:
        resp = requests.post(
            f"{microservice_url}/api/v1/sdk/session/",
            headers={
                "X-Api-Secret": secret_key,
                "Content-Type": "application/json",
            },
            json=payload,
            timeout=10,
        )
    except requests.RequestException:
        return Response(
            {"error": "Unable to reach Huddle microservice."},
            status=status.HTTP_502_BAD_GATEWAY,
        )

    try:
        data = resp.json()
    except ValueError:
        return Response(
            {"error": "Invalid response from Huddle microservice."},
            status=status.HTTP_502_BAD_GATEWAY,
        )

    return Response(data, status=resp.status_code)


# urls.py
from django.urls import path
from .views import huddle_token_exchange

urlpatterns = [
    path("api/huddle/token/", huddle_token_exchange, name="huddle-token"),
]`;

const EXPRESS_CODE = `// routes/huddle.js
import express from "express";
const router = express.Router();

router.post("/api/huddle/token/", requireAuth, async (req, res) => {
  const secretKey = process.env.HUDDLE_SECRET_KEY;
  const microserviceUrl = (
    process.env.HUDDLE_MICROSERVICE_URL || "https://microservice.gahiresync.com"
  ).replace(/\\/$/, "");

  if (!secretKey) {
    return res.status(503).json({ error: "HUDDLE_SECRET_KEY is not configured." });
  }

  const role = req.user.canHostMeetings ? "host" : "participant";
  const meetingCode = req.body?.meeting_code || "";

  try {
    const response = await fetch(\`\${microserviceUrl}/api/v1/sdk/session/\`, {
      method: "POST",
      headers: {
        "X-Api-Secret": secretKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        external_user_id: String(req.user.id),
        email: req.user.email,
        name: req.user.name,
        role,
        meeting_code: meetingCode,
      }),
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch {
    return res.status(502).json({ error: "Unable to reach Huddle microservice." });
  }
});

export default router;`;

const SCRIPT_TAG_CODE = `<script src="https://<your-huddle-ui-domain>/sdk/huddle.iife.js"></script>`;

const TOKEN_FETCHER_CODE = `export async function fetchHuddleToken({ meetingCode = "" } = {}) {
  const res = await fetch("/api/huddle/token/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: \`Bearer \${yourHostAuthToken}\`,
    },
    body: JSON.stringify({ meeting_code: meetingCode }),
  });

  if (!res.ok) {
    throw new Error("Failed to fetch Huddle session token");
  }

  const data = await res.json();
  return data.session_token;
}`;

const REACT_CONTAINER_CODE = `import { useEffect, useRef } from "react";
import { fetchHuddleToken } from "./huddleAuth";

export function HuddleContainer({ route = "/dashboard" }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let huddle = null;
    let cancelled = false;

    async function start() {
      const sessionToken = await fetchHuddleToken();
      if (cancelled || !window.Huddle) return;

      huddle = window.Huddle.init({
        publicKey: import.meta.env.VITE_HUDDLE_PUBLIC_KEY,
        sessionToken,
        apiBaseUrl: import.meta.env.VITE_HUDDLE_API_URL || "https://microservice.gahiresync.com",
        wsUrl: import.meta.env.VITE_HUDDLE_WS_URL || "wss://microservice.gahiresync.com",
        refreshSessionToken: () => fetchHuddleToken(),
        onEvent: (evt) => console.log("Huddle event:", evt),
      });

      // Option 1: Mount full Huddle app into container
      huddle.mountApp(containerRef.current, { route });

      // Option 2: Open full app in a fullscreen modal overlay
      // huddle.openApp({ route: "/dashboard" });

      // Option 3: Open a specific room popup overlay
      // huddle.open({ meetingCode: "abc-123" });

      // Option 4: Open scheduling modal
      // huddle.openSchedule();
    }

    start();

    // Always destroy the SDK instance on unmount
    return () => {
      cancelled = true;
      huddle?.destroy();
    };
  }, [route]);

  return <div ref={containerRef} id="huddle-container" style={{ width: "100%", height: "100%" }} />;
}`;

const PROGRAMMATIC_CODE = `await huddle.listMeetings();

await huddle.scheduleInterview({
  title: "Technical Round",
  datetime: "2026-12-05T10:00:00Z",
  endDatetime: "2026-12-05T11:00:00Z",
  participantEmails: ["candidate@example.com"],
  isWaitingRoomEnabled: true,
});

huddle.setSessionToken(newToken); // Update token manually
huddle.destroy();                 // Clean unmount`;

const DEEPLINK_MOUNT_CODE = `huddle.mountApp("#huddle-container", { route: window.location.pathname });`;

export function DocsPage() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [backendTab, setBackendTab] = useState('django');
  const [troubleshootQuery, setTroubleshootQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const filteredTroubleshooting = TROUBLESHOOTING_ROWS.filter(
    (row) =>
      row.issue.toLowerCase().includes(troubleshootQuery.toLowerCase()) ||
      row.cause.toLowerCase().includes(troubleshootQuery.toLowerCase()) ||
      row.solution.toLowerCase().includes(troubleshootQuery.toLowerCase())
  );

  const jumpToSection = (id) => {
    setActiveSection(id);
    setMobileNavOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-white">
      {/* Top Docs Banner */}
      <div className="border-b border-orange-200 bg-orange-50/70">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-orange-600 px-3 py-0.5 text-xs font-semibold text-white">
                Host Application Integration README
              </span>
              <h1 className="mt-3 text-2xl font-extrabold tracking-[-0.02em] text-gray-900 sm:text-3xl">
                Gatherly (Huddle) Integration Documentation
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-700 sm:text-base">
                Everything required to integrate the Gatherly (Huddle) video &amp; meeting
                microservice (
                <a
                  href="https://microservice.gahiresync.com"
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-sm font-medium text-orange-700 underline hover:text-orange-800"
                >
                  https://microservice.gahiresync.com
                </a>
                ) into your host application.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { id: 'keys-urls-env', label: 'Keys & .env' },
                  { id: 'backend-integration', label: 'Backend Token' },
                  { id: 'frontend-integration', label: 'React SDK' },
                  { id: 'troubleshooting', label: 'Troubleshooting' },
                ].map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => jumpToSection(q.id)}
                    className="rounded-full border border-orange-200 bg-white px-3 py-1 text-xs font-semibold text-orange-800 hover:bg-orange-100"
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="https://microservice.gahiresync.com/api/docs/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-orange-300 bg-white px-4 py-2 text-sm font-semibold text-orange-800 hover:bg-orange-100"
            >
              <span>Open Swagger Docs</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Section Selector */}
      <div className="sticky top-20 z-30 border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm lg:hidden">
        <button
          type="button"
          onClick={() => setMobileNavOpen((prev) => !prev)}
          className="flex w-full items-center justify-between rounded-lg border border-orange-200 bg-orange-50 px-3.5 py-2 text-sm font-semibold text-orange-900"
        >
          <span>Jump to section</span>
          <ChevronDown className="h-4 w-4" />
        </button>

        {mobileNavOpen && (
          <nav className="mt-2 space-y-1 rounded-lg border border-gray-200 bg-white p-2">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => jumpToSection(sec.id)}
                className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm font-medium ${
                  activeSection === sec.id
                    ? 'bg-orange-600 text-white'
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'
                }`}
              >
                <span className="font-mono text-xs opacity-80">{sec.number}.</span>
                <span>{sec.title}</span>
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Main 2-Column Docs Body */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <p className="px-2 text-xs font-bold uppercase tracking-wider text-gray-500">
                Contents
              </p>
              <nav className="mt-3 space-y-1" aria-label="Documentation sections">
                {SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className={`flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-sm font-medium ${
                        isActive
                          ? 'bg-orange-600 text-white'
                          : 'text-gray-700 hover:bg-orange-50 hover:text-orange-800'
                      }`}
                    >
                      <span className="mt-0.5 font-mono text-xs opacity-80">{sec.number}.</span>
                      <span>{sec.title}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Documentation Content */}
          <main className="min-w-0 space-y-14 lg:col-span-9">
            {/* Section 1 */}
            <section id="architecture-overview" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                1. Architecture Overview
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                Gatherly keeps <strong>user authentication</strong> on your host application and
                delegates <strong>real-time video, audio, and chat</strong> to the Huddle
                microservice and LiveKit:
              </p>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Server className="h-4 w-4 text-orange-600" />
                    <span>Host Backend (Server-to-Server)</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    Verifies your logged-in user and calls{' '}
                    <code className="break-all rounded bg-white px-1.5 py-0.5 font-mono text-xs text-orange-800">
                      https://microservice.gahiresync.com/api/v1/sdk/session/
                    </code>{' '}
                    using your Secret Key (<code className="font-mono text-xs">sk_live_...</code>)
                    to mint a short-lived <code className="font-mono text-xs">session_token</code>{' '}
                    (15 minutes / 900 seconds).
                  </p>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center gap-2 font-bold text-gray-900">
                    <Info className="h-4 w-4 text-orange-600" />
                    <span>Host Frontend (Browser)</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    Loads the Huddle Shadow DOM SDK (
                    <code className="font-mono text-xs">huddle.iife.js</code>), initializes{' '}
                    <code className="font-mono text-xs">window.Huddle.init(...)</code> with your
                    Public Key (<code className="font-mono text-xs">pk_live_...</code>) and{' '}
                    <code className="font-mono text-xs">session_token</code>, and connects directly
                    to <code className="font-mono text-xs">https://microservice.gahiresync.com</code>{' '}
                    and LiveKit.
                  </p>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 2 */}
            <section id="keys-urls-env" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                2. Keys, URLs &amp; Environment Variables
              </h2>

              <h3 className="mt-6 text-lg font-bold text-gray-900">
                Step 1: Register Your Host App (Tenant)
              </h3>
              <p className="mt-2 text-sm text-gray-700 sm:text-base">
                Run this from the <code className="font-mono text-xs">Gatherly-Connecting Space</code>{' '}
                root, replacing <code className="font-mono text-xs">--origin</code> with all exact
                frontend URLs (dev, staging, prod):
              </p>

              <CodeBlock code={CLI_REGISTER_CODE} label="Windows CMD / PowerShell" />

              <p className="text-sm text-gray-700">This generates:</p>
              <ul className="mt-2 space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-orange-600" />
                  <span>
                    <code className="rounded bg-orange-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-orange-800">
                      pk_live_...
                    </code>{' '}
                    <strong>(Public Key)</strong>: Safe to use in frontend JavaScript (
                    <code className="font-mono text-xs">window.Huddle.init</code>).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red-600" />
                  <span>
                    <code className="rounded bg-red-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-red-800">
                      sk_live_...
                    </code>{' '}
                    <strong>(Secret Key)</strong>: <strong>Server-only.</strong> Never expose this
                    in frontend code or browser <code className="font-mono text-xs">.env</code>{' '}
                    files.
                  </span>
                </li>
              </ul>

              <h3 className="mt-8 text-lg font-bold text-gray-900">
                Step 2: Add Environment Variables
              </h3>

              <div className="mt-4 space-y-5">
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Host Backend .env</h4>
                  <CodeBlock code={BACKEND_ENV_CODE} label="backend/.env" />
                </div>

                <div>
                  <h4 className="text-sm font-bold text-gray-900">Host Frontend .env</h4>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm">
                    (Prefix with <code className="font-mono">VITE_</code> for Vite,{' '}
                    <code className="font-mono">NEXT_PUBLIC_</code> for Next.js, or{' '}
                    <code className="font-mono">REACT_APP_</code> for CRA)
                  </p>
                  <CodeBlock code={FRONTEND_ENV_CODE} label="frontend/.env" />
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-r-xl border border-orange-200 border-l-4 border-l-orange-600 bg-orange-50/80 p-4 text-sm text-orange-950">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-orange-600" />
                <p>
                  <strong>Tip:</strong> Always restart both your backend and frontend dev servers
                  after editing <code className="font-mono text-xs">.env</code> files—most
                  frameworks do not hot-reload <code className="font-mono text-xs">.env</code>{' '}
                  changes.
                </p>
              </div>

              <h3 className="mt-8 text-lg font-bold text-gray-900">Summary Table</h3>
              <div className="mt-3 overflow-x-auto rounded-xl border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Item</th>
                      <th className="px-4 py-3 font-semibold">Where to Store</th>
                      <th className="px-4 py-3 font-semibold">Safe in Browser?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {SUMMARY_TABLE.map((row) => (
                      <tr key={row.item} className="hover:bg-orange-50/40">
                        <td className="px-4 py-3 font-mono text-xs font-medium text-orange-800">
                          {row.item}
                        </td>
                        <td className="px-4 py-3 text-gray-700">{row.where}</td>
                        <td className="px-4 py-3">
                          <span
                            className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                              row.safe
                                ? 'bg-orange-100 text-orange-900'
                                : 'bg-red-100 text-red-800'
                            }`}
                          >
                            {row.safeText}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 3 */}
            <section id="cors-config" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                3. Microservice CORS Configuration
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                Because the Huddle SDK runs in your host app&apos;s browser origin and calls{' '}
                <code className="rounded bg-orange-50 px-1.5 py-0.5 font-mono text-xs text-orange-800">
                  https://microservice.gahiresync.com
                </code>{' '}
                directly, ensure the Huddle microservice allows:
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-mono text-xs font-bold text-gray-900">
                    CORS_ALLOWED_ORIGINS
                  </h3>
                  <ul className="mt-2 space-y-1 text-xs text-gray-700 sm:text-sm">
                    <li>• Local dev URLs (e.g. http://localhost:3000, http://localhost:5173)</li>
                    <li>• Staging / Production host app URLs</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <h3 className="font-mono text-xs font-bold text-gray-900">CORS_ALLOW_HEADERS</h3>
                  <ul className="mt-2 space-y-1 font-mono text-xs text-orange-800">
                    <li>• x-api-key</li>
                    <li>• authorization</li>
                    <li>• content-type</li>
                  </ul>
                </div>

                <div className="rounded-xl border border-orange-200 bg-orange-50 p-4">
                  <h3 className="text-xs font-bold text-gray-900">Preflight (OPTIONS)</h3>
                  <p className="mt-2 text-xs leading-relaxed text-gray-700 sm:text-sm">
                    Ensure <code className="font-mono font-semibold">OPTIONS</code> requests are not
                    blocked by authentication middleware or reverse-proxy rules before CORS headers
                    are added.
                  </p>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 4 */}
            <section id="backend-integration" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                4. Host Backend Integration (
                <code className="font-mono text-lg text-orange-700">POST /api/huddle/token/</code>)
              </h2>
              <p className="mt-3 text-sm text-gray-700 sm:text-base">
                Create one authenticated endpoint on your host backend that exchanges the logged-in
                user for a Huddle <code className="font-mono text-xs">session_token</code>:
              </p>

              <ol className="mt-4 list-inside list-decimal space-y-2 rounded-xl border border-gray-200 bg-gray-50 p-5 text-sm text-gray-800">
                <li>Verify the user is authenticated in your host app.</li>
                <li>
                  Assign role <strong>server-side</strong>:{' '}
                  <code className="font-mono text-xs text-orange-800">&quot;host&quot;</code> for
                  users allowed to create/manage meetings (e.g., interviewers, recruiters, admins);{' '}
                  <code className="font-mono text-xs text-orange-800">&quot;participant&quot;</code>{' '}
                  for external/guest/candidate users so they cannot elevate themselves to{' '}
                  <code className="font-mono text-xs">&quot;host&quot;</code>.
                </li>
                <li>
                  Call{' '}
                  <code className="font-mono text-xs">
                    POST https://microservice.gahiresync.com/api/v1/sdk/session/
                  </code>{' '}
                  with <code className="font-mono text-xs">X-Api-Secret: &lt;HUDDLE_SECRET_KEY&gt;</code>.
                </li>
                <li>
                  Return <code className="font-mono text-xs">503</code> if{' '}
                  <code className="font-mono text-xs">HUDDLE_SECRET_KEY</code> is missing, and{' '}
                  <code className="font-mono text-xs">502</code> if the microservice cannot be
                  reached.
                </li>
              </ol>

              {/* Backend Framework Switcher */}
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setBackendTab('django')}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                      backendTab === 'django'
                        ? 'bg-orange-600 text-white'
                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-800'
                    }`}
                  >
                    Option A: Django / DRF
                  </button>
                  <button
                    type="button"
                    onClick={() => setBackendTab('express')}
                    className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                      backendTab === 'express'
                        ? 'bg-orange-600 text-white'
                        : 'border border-gray-200 bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-800'
                    }`}
                  >
                    Option B: Node.js / Express
                  </button>
                </div>

                {backendTab === 'django' ? (
                  <div className="mt-3">
                    <p className="text-sm text-gray-700">
                      Install <code className="font-mono text-xs">requests</code> (
                      <code className="font-mono text-xs">pip install requests</code>) if not
                      already installed, then add the view and URL route:
                    </p>
                    <CodeBlock code={DJANGO_CODE} label="views.py & urls.py" />
                    <p className="text-xs text-gray-600 sm:text-sm">
                      (If using plain Django without DRF, replace{' '}
                      <code className="font-mono">@api_view</code> with{' '}
                      <code className="font-mono">@login_required</code> +{' '}
                      <code className="font-mono">JsonResponse</code>, parse{' '}
                      <code className="font-mono">json.loads(request.body or &quot;&#123;&#125;&quot;)</code>,
                      and enforce <code className="font-mono">POST</code>.)
                    </p>
                  </div>
                ) : (
                  <div className="mt-3">
                    <CodeBlock code={EXPRESS_CODE} label="routes/huddle.js" />
                  </div>
                )}
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 5 */}
            <section id="frontend-integration" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                5. Host Frontend Integration
              </h2>

              <h3 className="mt-5 text-lg font-bold text-gray-900">
                Step A: Load the SDK Bundle in index.html
              </h3>
              <CodeBlock code={SCRIPT_TAG_CODE} label="index.html" />

              <h3 className="mt-6 text-lg font-bold text-gray-900">Step B: Token Fetcher Helper</h3>
              <CodeBlock code={TOKEN_FETCHER_CODE} label="huddleAuth.js" />

              <h3 className="mt-6 text-lg font-bold text-gray-900">
                Step C: Initialize, Mount &amp; Clean Up (React Example)
              </h3>
              <CodeBlock code={REACT_CONTAINER_CODE} label="HuddleContainer.jsx" />

              <h3 className="mt-8 text-lg font-bold text-gray-900">
                Available Routes &amp; Programmatic Methods
              </h3>
              <h4 className="mt-3 text-sm font-bold text-gray-800">Routes (mountApp / openApp)</h4>
              <div className="mt-2 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
                {ROUTES.map((r) => (
                  <div
                    key={r.route}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:gap-4"
                  >
                    <code className="w-48 shrink-0 font-mono text-xs font-semibold text-orange-700">
                      {r.route}
                    </code>
                    <span className="text-sm text-gray-700">{r.desc}</span>
                  </div>
                ))}
              </div>

              <h4 className="mt-6 text-sm font-bold text-gray-800">
                Programmatic SDK Methods (no UI required)
              </h4>
              <CodeBlock code={PROGRAMMATIC_CODE} label="Programmatic API" />
            </section>

            <hr className="border-gray-200" />

            {/* Section 6 */}
            <section id="routing-deep-links" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                6. Routing, Deep Links &amp; Full-Screen UX
              </h2>

              <div className="mt-5 space-y-5">
                <div className="rounded-xl border border-gray-200 bg-white p-5">
                  <h3 className="text-base font-bold text-gray-900">
                    1. Register Deep-Link Route (
                    <code className="font-mono text-sm text-orange-700">
                      /:orgSlug/b/:meetingCode
                    </code>
                    )
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-gray-700">
                    <li>
                      • Register <code className="font-mono text-xs">/:orgSlug/b/:meetingCode</code>{' '}
                      in your frontend router.
                    </li>
                    <li>
                      • Render it in a dedicated full-screen container (
                      <code className="font-mono text-xs">
                        position: fixed; inset: 0; width: 100vw; height: 100vh
                      </code>
                      ) with no host sidebar, no header, and no popup modal:
                    </li>
                  </ul>
                  <CodeBlock code={DEEPLINK_MOUNT_CODE} label="Deep-link mount" />
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5">
                  <h3 className="text-base font-bold text-gray-900">
                    2. Preserve Deep Links Across Login
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-700">
                    If an unauthenticated user opens{' '}
                    <code className="font-mono text-xs">/&lt;org&gt;/b/&lt;meetingCode&gt;</code>{' '}
                    directly and gets redirected to <code className="font-mono text-xs">/login</code>,
                    store the intended URL (e.g.,{' '}
                    <code className="font-mono text-xs">sessionStorage</code> + router state) and
                    redirect back to that exact meeting URL after sign-in instead of{' '}
                    <code className="font-mono text-xs">/</code>.
                  </p>
                </div>

                <div className="rounded-xl border border-orange-200 bg-orange-50 p-5">
                  <h3 className="text-base font-bold text-gray-900">
                    3. Full-Screen Lobby &amp; Meeting Room Inside an App Shell
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-gray-800">
                    <li>
                      • If <code className="font-mono text-xs">/dashboard</code> is mounted inside
                      an app shell (sidebar + top header), promote the Huddle wrapper to full-screen
                      (<code className="font-mono text-xs">position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: 999999</code>)
                      whenever the user enters a lobby or meeting room, and restore the layout when
                      returning to <code className="font-mono text-xs">/dashboard</code>.
                    </li>
                    <li>
                      • <strong>Shadow DOM Note:</strong> The SDK renders inside a Shadow DOM (
                      <code className="font-mono text-xs">data-huddle-sdk=&quot;true&quot;</code>).
                      Standard <code className="font-mono text-xs">querySelector</code> /{' '}
                      <code className="font-mono text-xs">MutationObserver</code> calls on the outer
                      container cannot see inside <code className="font-mono text-xs">shadowRoot</code>
                      —traverse <code className="font-mono text-xs">el.shadowRoot</code> recursively
                      if your app inspects active video/lobby/meeting UI.
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 7 */}
            <section id="api-websocket-ref" className="scroll-mt-24">
              <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                7. Microservice API &amp; WebSocket Reference
              </h2>

              <div className="mt-4 flex flex-wrap gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm">
                <div>
                  <span className="font-semibold text-gray-900">Base URL: </span>
                  <code className="font-mono text-xs text-orange-800">
                    https://microservice.gahiresync.com
                  </code>
                </div>
                <div>
                  <span className="font-semibold text-gray-900">Swagger Docs: </span>
                  <a
                    href="https://microservice.gahiresync.com/api/docs/"
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-xs text-orange-700 underline hover:text-orange-800"
                  >
                    https://microservice.gahiresync.com/api/docs/
                  </a>
                </div>
              </div>

              <h3 className="mt-6 text-base font-bold text-gray-900">SDK Endpoints</h3>
              <div className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
                {SDK_ENDPOINTS.map((ep) => (
                  <div
                    key={ep.path}
                    className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                          ep.method === 'POST'
                            ? 'bg-orange-600 text-white'
                            : 'bg-orange-100 text-orange-900'
                        }`}
                      >
                        {ep.method}
                      </span>
                      <code className="break-all font-mono text-xs font-medium text-gray-900 sm:text-sm">
                        {ep.path}
                      </code>
                    </div>
                    <span className="text-xs text-gray-600 sm:text-sm">{ep.desc}</span>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 text-base font-bold text-gray-900">
                WebSocket Endpoints (
                <code className="font-mono text-sm text-orange-700">
                  wss://microservice.gahiresync.com
                </code>
                )
              </h3>
              <div className="mt-3 divide-y divide-gray-200 rounded-xl border border-gray-200 bg-white">
                {WS_ENDPOINTS.map((ws) => (
                  <div
                    key={ws.path}
                    className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="rounded bg-gray-900 px-2 py-0.5 font-mono text-xs font-bold text-orange-400">
                        WS
                      </span>
                      <code className="font-mono text-xs font-medium text-gray-900 sm:text-sm">
                        {ws.path}
                      </code>
                    </div>
                    <span className="text-xs text-gray-600 sm:text-sm">{ws.desc}</span>
                  </div>
                ))}
              </div>
            </section>

            <hr className="border-gray-200" />

            {/* Section 8 */}
            <section id="troubleshooting" className="scroll-mt-24">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-6 w-6 text-orange-600" />
                  <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                    8. Troubleshooting
                  </h2>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    value={troubleshootQuery}
                    onChange={(e) => setTroubleshootQuery(e.target.value)}
                    placeholder="Filter errors or codes..."
                    className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-9 pr-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200"
                  />
                </div>
              </div>

              <div className="mt-4 overflow-x-auto rounded-xl border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Issue</th>
                      <th className="px-4 py-3 font-semibold">Likely Cause</th>
                      <th className="px-4 py-3 font-semibold">Solution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {filteredTroubleshooting.length > 0 ? (
                      filteredTroubleshooting.map((row) => (
                        <tr key={row.issue} className="hover:bg-orange-50/40">
                          <td className="px-4 py-3 font-semibold text-orange-800">{row.issue}</td>
                          <td className="px-4 py-3 text-gray-700">{row.cause}</td>
                          <td className="px-4 py-3 text-gray-900">{row.solution}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="px-4 py-6 text-center text-gray-500">
                          No matching troubleshooting entries found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
