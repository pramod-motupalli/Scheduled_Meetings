import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
  KeyRound,
  Lock,
  Maximize2,
  ShieldCheck,
  Terminal,
  Video,
} from 'lucide-react';
import { CodeBlock } from './CodeBlock';

const MOUNT_MODES = [
  {
    id: 'mountApp',
    label: 'mountApp()',
    tag: 'Embedded Container',
    summary: 'Embed the full Huddle dashboard or any route directly inside a host DOM container.',
    code: `huddle.mountApp(containerRef.current, { route: "/dashboard" });`,
    previewTitle: 'Host App Shell + Embedded Huddle',
    previewLayout: 'embedded',
  },
  {
    id: 'openApp',
    label: 'openApp()',
    tag: 'Fullscreen Modal',
    summary: 'Launch the full Huddle application in a fullscreen modal overlay above your app.',
    code: `huddle.openApp({ route: "/dashboard" });`,
    previewTitle: 'Fullscreen Modal Overlay',
    previewLayout: 'fullscreen',
  },
  {
    id: 'open',
    label: 'open()',
    tag: 'Room Popup',
    summary: 'Jump straight into a specific meeting room popup overlay using its meeting code.',
    code: `huddle.open({ meetingCode: "abc-123" });`,
    previewTitle: 'Meeting Room Popup (abc-123)',
    previewLayout: 'popup',
  },
  {
    id: 'openSchedule',
    label: 'openSchedule()',
    tag: 'Schedule Modal',
    summary: 'Open the Huddle scheduling modal from any trigger button in your host UI.',
    code: `huddle.openSchedule();`,
    previewTitle: 'Schedule Interview Modal',
    previewLayout: 'schedule',
  },
];

const SECONDARY_SPECS = [
  {
    icon: KeyRound,
    title: 'Server-Side Role Enforcement',
    detail:
      'Assign "host" for interviewers and admins, and "participant" for external candidates on your backend—never trust client payloads.',
  },
  {
    icon: Maximize2,
    title: 'Deep Links & Login Preservation',
    detail:
      'Register /:orgSlug/b/:meetingCode full-screen and preserve the intended meeting URL across /login redirects.',
  },
  {
    icon: Video,
    title: 'LiveKit & WebSocket Media',
    detail:
      'Streams real-time video, audio, participant grids, and chat directly to microservice.gahiresync.com and LiveKit.',
  },
  {
    icon: Terminal,
    title: 'Headless Programmatic API',
    detail:
      'Call listMeetings(), scheduleInterview(), and setSessionToken() without rendering any Huddle UI.',
  },
];

function ModeWireframe({ layout }) {
  if (layout === 'embedded') {
    return (
      <div className="grid h-36 grid-cols-12 overflow-hidden rounded-lg border border-orange-200 bg-white">
        <div className="col-span-3 border-r border-gray-200 bg-gray-50 p-2.5">
          <div className="h-2 w-12 rounded bg-gray-300" />
          <div className="mt-3 space-y-1.5">
            <div className="h-2 w-full rounded bg-gray-200" />
            <div className="h-2 w-4/5 rounded bg-orange-200" />
            <div className="h-2 w-3/4 rounded bg-gray-200" />
          </div>
        </div>
        <div className="col-span-9 flex flex-col p-2.5">
          <div className="flex items-center justify-between border-b border-gray-100 pb-1.5">
            <span className="font-mono text-[10px] font-semibold text-orange-700">
              #huddle-container (/dashboard)
            </span>
            <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-semibold text-orange-800">
              Shadow DOM
            </span>
          </div>
          <div className="mt-2 grid flex-1 grid-cols-3 gap-2">
            <div className="rounded bg-orange-50 p-2 ring-1 ring-orange-200">
              <div className="h-2 w-10 rounded bg-orange-300" />
              <div className="mt-2 h-6 rounded bg-white" />
            </div>
            <div className="col-span-2 rounded bg-gray-50 p-2 ring-1 ring-gray-200">
              <div className="h-2 w-20 rounded bg-gray-300" />
              <div className="mt-2 space-y-1.5">
                <div className="h-3 rounded bg-white ring-1 ring-gray-200" />
                <div className="h-3 rounded bg-white ring-1 ring-gray-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'fullscreen') {
    return (
      <div className="relative flex h-36 flex-col justify-between overflow-hidden rounded-lg border border-orange-300 bg-gray-900 p-3 text-white">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-orange-300">
            position: fixed; inset: 0; z-index: 999999
          </span>
          <span className="rounded bg-orange-600 px-1.5 py-0.5 text-[10px] font-semibold">
            Fullscreen
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex h-16 items-center justify-center rounded bg-gray-800 text-xs text-gray-300 ring-1 ring-gray-700">
            Host Video
          </div>
          <div className="flex h-16 items-center justify-center rounded bg-gray-800 text-xs text-gray-300 ring-1 ring-gray-700">
            Candidate Video
          </div>
        </div>
        <div className="mx-auto flex gap-2">
          <span className="h-2.5 w-8 rounded-full bg-gray-700" />
          <span className="h-2.5 w-8 rounded-full bg-orange-600" />
          <span className="h-2.5 w-8 rounded-full bg-gray-700" />
        </div>
      </div>
    );
  }

  if (layout === 'popup') {
    return (
      <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100 p-3">
        <div className="w-4/5 rounded-lg border border-orange-300 bg-white p-3 shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <span className="font-mono text-[11px] font-semibold text-gray-900">
              Room: abc-123
            </span>
            <span className="rounded bg-orange-600 px-2 py-0.5 text-[10px] font-semibold text-white">
              Live
            </span>
          </div>
          <div className="mt-2.5 flex items-center gap-2">
            <div className="h-12 flex-1 rounded bg-orange-50 ring-1 ring-orange-200" />
            <div className="h-12 flex-1 rounded bg-gray-50 ring-1 ring-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-36 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-100 p-3">
      <div className="w-4/5 rounded-lg border border-orange-300 bg-white p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-gray-900">Schedule Huddle</span>
          <span className="font-mono text-[10px] text-orange-700">openSchedule()</span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          <div className="h-4 rounded border border-gray-200 bg-gray-50 px-2 text-[10px] leading-4 text-gray-500">
            Technical Round — 10:00 UTC
          </div>
          <div className="flex justify-end">
            <span className="rounded bg-orange-600 px-2.5 py-1 text-[10px] font-semibold text-white">
              Create Meeting
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OverviewPage({ onNavigate }) {
  const [selectedMode, setSelectedMode] = useState(MOUNT_MODES[0].id);
  const currentMode = MOUNT_MODES.find((m) => m.id === selectedMode) || MOUNT_MODES[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-6 lg:pt-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
                <span>Shadow DOM Video &amp; Meeting SDK</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold tracking-[-0.03em] text-gray-900 sm:text-5xl sm:leading-[1.08]">
                Real-time video and chat, owned by your host app.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
                Keep user authentication and role permissions on your backend while delegating
                lobbies, LiveKit video rooms, and meeting chat to{' '}
                <code className="rounded bg-orange-50 px-1.5 py-0.5 font-mono text-sm text-orange-800">
                  microservice.gahiresync.com
                </code>
                .
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('docs')}
                  className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Read Integration Docs</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('architecture')}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
                >
                  <span>Explore Architecture</span>
                </button>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-100 pt-6 text-xs font-medium text-gray-600 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-orange-600" />
                  900s short-lived session tokens
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-orange-600" />
                  Zero CSS leaks via Shadow DOM
                </span>
              </div>
            </div>

            {/* Right Interactive SDK Workbench */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-orange-200 bg-orange-50/70 p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-orange-200/80 pb-3.5">
                  <div>
                    <span className="text-sm font-bold text-gray-900">SDK Integration Workbench</span>
                    <p className="text-xs text-gray-600">{currentMode.tag}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs font-semibold text-orange-700 ring-1 ring-orange-200">
                    window.Huddle
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {MOUNT_MODES.map((mode) => {
                    const active = mode.id === selectedMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setSelectedMode(mode.id)}
                        className={`rounded-full px-3 py-1.5 font-mono text-xs font-semibold ${
                          active
                            ? 'bg-orange-600 text-white'
                            : 'bg-white text-gray-700 ring-1 ring-gray-200 hover:bg-orange-100 hover:text-orange-900'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3.5 text-sm text-gray-700">{currentMode.summary}</p>

                <div className="mt-3.5">
                  <ModeWireframe layout={currentMode.previewLayout} />
                </div>

                <div className="-mb-2">
                  <CodeBlock code={currentMode.code} label="HuddleContainer.jsx" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Bento + Specification Strip */}
      <section className="bg-gray-50 py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Designed around strict host boundaries
              </h2>
              <p className="mt-2 text-sm text-gray-600 sm:text-base">
                Your server owns identity and authorization. The browser SDK handles real-time UI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-700 hover:text-orange-800"
            >
              <span>View full integration spec</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* 2 Featured Architectural Pillars */}
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-orange-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-800">
                  <ShieldCheck className="h-4 w-4 text-orange-600" />
                  <span>Token Exchange</span>
                </span>
                <span className="font-mono text-xs font-semibold text-gray-500">15 min / 900s</span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                Server-to-server session minting
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Your host backend authenticates the user and posts to{' '}
                <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs">
                  /api/v1/sdk/session/
                </code>{' '}
                with <code className="font-mono text-xs text-orange-800">sk_live_...</code>. The
                secret key never touches browser code or frontend <code className="font-mono text-xs">.env</code> files.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-800">
                  <Code2 className="h-4 w-4 text-orange-600" />
                  <span>DOM Encapsulation</span>
                </span>
                <span className="font-mono text-xs font-semibold text-gray-500">
                  data-huddle-sdk=&quot;true&quot;
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900">
                Shadow DOM SDK isolation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                <code className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs">
                  huddle.iife.js
                </code>{' '}
                mounts inside an isolated Shadow DOM so Tailwind, Bootstrap, or custom host styles
                never collide with meeting controls or video layouts.
              </p>
            </div>
          </div>

          {/* 4-Item Specification Grid */}
          <div className="mt-5 grid grid-cols-1 divide-y divide-gray-200 overflow-hidden rounded-2xl border border-gray-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {SECONDARY_SPECS.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="p-5 sm:border-b sm:border-gray-200 lg:border-b-0">
                <Icon className="h-5 w-5 text-orange-600" />
                <h3 className="mt-3 text-sm font-bold text-gray-900">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{detail}</p>
              </div>
            ))}
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-orange-200 bg-orange-50 p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <Lock className="mt-0.5 h-5 w-5 shrink-0 text-orange-700" />
              <div>
                <h3 className="text-base font-bold text-gray-900">
                  Ready to wire up your host backend and frontend?
                </h3>
                <p className="mt-0.5 text-sm text-gray-700">
                  Follow the step-by-step integration guide, Django/Express snippets, and
                  troubleshooting matrix in Docs.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('docs')}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700"
            >
              <span>Open Docs</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
