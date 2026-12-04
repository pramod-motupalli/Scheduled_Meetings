import { ArrowRight, BookOpen, Lock, Monitor, Radio, Server, ShieldCheck } from 'lucide-react';

export function ArchitecturePage({ onNavigate }) {
  return (
    <div className="bg-gray-50 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-xs font-semibold text-orange-800">
            System Architecture
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-gray-900 sm:text-4xl">
            Host Backend, Browser SDK &amp; Huddle Microservice Flow
          </h1>
          <p className="mt-3 text-base leading-relaxed text-gray-600">
            Gatherly keeps user authentication on your host application and delegates real-time
            video, audio, and chat to the Huddle microservice and LiveKit.
          </p>
        </div>

        {/* Connected Sequence Flow */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-11">
          {/* Step 1 */}
          <div className="flex flex-col justify-between rounded-2xl border border-orange-200 bg-white p-6 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                  1
                </span>
                <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-orange-800">
                  Server-to-Server
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-gray-900">
                <Server className="h-4 w-4 text-orange-600" />
                <h2 className="text-base font-bold">Host Backend</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Verifies your logged-in user, assigns role server-side (
                <code className="font-mono text-xs text-orange-800">host</code> or{' '}
                <code className="font-mono text-xs text-orange-800">participant</code>), and calls{' '}
                <code className="font-mono text-xs">/api/v1/sdk/session/</code> with{' '}
                <code className="font-mono text-xs">sk_live_...</code>.
              </p>
            </div>
            <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2 font-mono text-xs text-gray-700 ring-1 ring-gray-200">
              Mints 900s session_token
            </div>
          </div>

          {/* Connector 1 -> 2 */}
          <div className="hidden items-center justify-center lg:col-span-1 lg:flex">
            <div className="flex flex-col items-center gap-1 text-orange-600">
              <ArrowRight className="h-5 w-5" />
              <span className="font-mono text-[10px] font-semibold text-gray-500">token</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                  2
                </span>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-gray-700">
                  Shadow DOM
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-gray-900">
                <Monitor className="h-4 w-4 text-orange-600" />
                <h2 className="text-base font-bold">Host Frontend</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Loads <code className="font-mono text-xs">huddle.iife.js</code>, calls{' '}
                <code className="font-mono text-xs">window.Huddle.init(...)</code> with{' '}
                <code className="font-mono text-xs">pk_live_...</code> and{' '}
                <code className="font-mono text-xs">session_token</code>, and mounts the UI.
              </p>
            </div>
            <div className="mt-4 rounded-lg bg-orange-50 px-3 py-2 font-mono text-xs text-orange-900 ring-1 ring-orange-200">
              data-huddle-sdk=&quot;true&quot;
            </div>
          </div>

          {/* Connector 2 -> 3 */}
          <div className="hidden items-center justify-center lg:col-span-1 lg:flex">
            <div className="flex flex-col items-center gap-1 text-orange-600">
              <ArrowRight className="h-5 w-5" />
              <span className="font-mono text-[10px] font-semibold text-gray-500">REST/WS</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-600 text-xs font-bold text-white">
                  3
                </span>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-gray-700">
                  Daphne + LiveKit
                </span>
              </div>
              <div className="mt-4 flex items-center gap-2 text-gray-900">
                <Radio className="h-4 w-4 text-orange-600" />
                <h2 className="text-base font-bold">Huddle &amp; LiveKit</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                Browser connects directly to{' '}
                <code className="break-all font-mono text-xs">microservice.gahiresync.com</code>{' '}
                for meeting REST APIs, WebSocket participant/chat updates, and LiveKit rooms.
              </p>
            </div>
            <div className="mt-4 rounded-lg bg-gray-50 px-3 py-2 font-mono text-xs text-gray-700 ring-1 ring-gray-200">
              wss:// + LiveKit media
            </div>
          </div>
        </div>

        {/* Trust Boundary Matrix */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-gray-200 bg-white">
          <div className="border-b border-gray-200 bg-gray-900 px-6 py-4 text-white">
            <h3 className="text-sm font-bold tracking-wide">Trust &amp; Secret Boundary Matrix</h3>
          </div>
          <div className="grid grid-cols-1 divide-y divide-gray-200 md:grid-cols-2 md:divide-x md:divide-y-0">
            <div className="bg-orange-50/50 p-6">
              <div className="flex items-center gap-2 text-orange-900">
                <Lock className="h-4 w-4 text-orange-600" />
                <h4 className="text-sm font-bold">Strictly Server-Side</h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-gray-800">
                <li>
                  • <code className="font-mono text-xs font-semibold">HUDDLE_SECRET_KEY</code> (
                  <code className="font-mono text-xs">sk_live_...</code>) stored only in Host
                  Backend <code className="font-mono text-xs">.env</code>.
                </li>
                <li>
                  • Sent exclusively in the <code className="font-mono text-xs">X-Api-Secret</code>{' '}
                  header to <code className="font-mono text-xs">/api/v1/sdk/session/</code>.
                </li>
                <li>• Host vs. participant role determined on your server, never from client input.</li>
              </ul>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-gray-900">
                <ShieldCheck className="h-4 w-4 text-orange-600" />
                <h4 className="text-sm font-bold">Safe in Browser</h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-gray-700">
                <li>
                  • <code className="font-mono text-xs font-semibold">PUBLIC_KEY</code> (
                  <code className="font-mono text-xs">pk_live_...</code>) sent in{' '}
                  <code className="font-mono text-xs">X-Api-Key</code>.
                </li>
                <li>
                  • Short-lived <code className="font-mono text-xs">session_token</code> (900s TTL,
                  refreshed via <code className="font-mono text-xs">refreshSessionToken</code>).
                </li>
                <li>
                  • <code className="font-mono text-xs font-semibold">API_URL</code>,{' '}
                  <code className="font-mono text-xs font-semibold">WS_URL</code>, and{' '}
                  <code className="font-mono text-xs font-semibold">huddle.iife.js</code>.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => onNavigate('docs')}
            className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700"
          >
            <BookOpen className="h-4 w-4" />
            <span>Go to Full Integration Docs</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
