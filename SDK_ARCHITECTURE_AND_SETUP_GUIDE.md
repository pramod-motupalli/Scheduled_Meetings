# Huddle Embeddable `<script>` SDK — Architecture & Setup Guide

This document explains **what was changed**, **how the dual-key (`pk_` / `sk_`) and user verification flow works**, **how to run everything locally without Docker**, and **how to embed and scale Huddle**.

---

## 1. What Was Changed

### A. Docker Removal
All `Dockerfile`, `docker-compose.yml`, and `.dockerignore` files were removed from `Huddle/` so the stack runs natively on your machine (`venv` + `npm` + LiveKit/Redis).

### B. Microservice Dual-Key & Session Token Flow (`Huddle/microservices`)
- **Models (`apps/meetings/models.py`)**:
  - `Product` now includes `allowed_origins` (JSON list of permitted browser origins) and `webhook_secret`.
  - `ProductApiKey` now includes `key_type` (`"public"` | `"secret"`), `pair_id`, and `scopes`.
  - Migration `0003_product_allowed_origins_product_webhook_secret_and_more.py` is generated and applied.
- **Permissions (`apps/meetings/permissions.py`)**:
  - `HasSecretAPIKey`: Validates `X-Api-Secret: sk_...` (server-to-server only).
  - `HasPublicAPIKey`: Validates `X-Api-Key: pk_...`, enforces `Origin` / `Referer` against `Product.allowed_origins`, and verifies that the user's `session_token` belongs to the same `Product`.
- **JWT & Auth (`backend/jwt_utils.py`, `backend/authentication.py`)**:
  - `mint_sdk_session_token` / `decode_sdk_session_token` issue and verify short-lived (15 min) scoped SDK JWTs (`iss: "huddle-ms"`, `aud: "huddle-sdk"`).
  - `MicroserviceJWTAuthentication` accepts both SDK Session JWTs and existing `auth-service` JWTs.
- **SDK Endpoints (`apps/meetings/sdk_views.py`, `apps/meetings/urls.py`)**:
  - `POST /api/v1/sdk/session/` — Server-to-server (`X-Api-Secret: sk_...`). Upserts `User(product, external_user_id)` and returns `{ session_token, expires_at, expires_in, user }`.
  - `POST /api/v1/sdk/session/refresh/` — Client SDK (`X-Api-Key: pk_...` + `Authorization: Bearer <session_token>`). Issues a fresh `session_token`.
  - `GET /api/v1/sdk/meetings/<meeting_id>/join/` — Client SDK (`X-Api-Key: pk_...` + `Authorization: Bearer <session_token>`). Validates room & tenant, ensures `MeetingParticipant`, and returns `{ meeting, user, livekit_url, livekit_token }`.
- **Key Generator Command (`apps/meetings/management/commands/create_sdk_keys.py`)**:
  - Generates a paired `pk_live_...` and `sk_live_...` for any `Product`.

### C. Gateway & Host Backend (`Huddle/gateway`, `Huddle/app1/backend1`)
- **`gateway/default.conf.template`**: Removed the `INTERNAL_X_API_KEY` auto-injection fallback; forwards `X-Api-Key`, `X-Api-Secret`, and `Origin` explicitly.
- **`app1/backend1/authentication/views.py` (`HuddleSdkTokenView`)**: Added `POST /api/auth/huddle-token/` so your logged-in host users can exchange their session for a Huddle `session_token` using `HUDDLE_SECRET_KEY` on the server.

### D. Embeddable `<script>` Bundle (`Huddle/app1/frontend1`)
- **`src/sdk/index.jsx`**: Exposes `window.Huddle.init({ publicKey, sessionToken, apiBaseUrl, onEvent })` with `.open({ meetingCode })`, `.mount(el, { meetingCode })`, `.setSessionToken(token)`, and `.destroy()`, mounted inside a **Shadow DOM** for full CSS isolation.
- **`src/sdk/HuddleWidget.jsx` & `src/sdk/sdk.css`**: Pre-join lobby + LiveKit active meeting stage styled with the Obsidian (`#0C0E12`) & Signal Teal (`#2DD4BF`) design system.
- **`vite.config.sdk.js` & `package.json`**: Added `npm run build:sdk` producing `dist-sdk/huddle.iife.js` and `dist-sdk/huddle.es.js`.

---

## 2. How to Run Locally (Without Docker)

### Step 1: Generate Your Public & Secret API Keys
From the workspace root (`Gatherly-Connecting Space`):
```powershell
venv\Scripts\python.exe Huddle\microservices\manage.py create_sdk_keys --product huddle-app1 --origin http://localhost:3000 --origin http://127.0.0.1:3000
```
Copy the printed `PUBLIC KEY (pk_live_...)` and `SECRET KEY (sk_live_...)`.

### Step 2: Configure Environment Variables
1. **`Huddle/app1/backend1/.env`**:
   ```env
   HUDDLE_MICROSERVICE_URL=http://127.0.0.1:8000
   HUDDLE_SECRET_KEY=sk_live_your_secret_key_here
   ```
2. **`Huddle/microservices/.env.local`**:
   Ensure `SDK_JWT_SECRET` (or `SECRET_KEY`), `LIVEKIT_URL`, `LIVEKIT_API_KEY`, and `LIVEKIT_API_SECRET` are set.

### Step 3: Start the Services (4 Terminals)
1. **Auth / Host Backend (`:5000`)**:
   ```powershell
   venv\Scripts\python.exe Huddle\app1\backend1\manage.py runserver 5000
   ```
2. **Meeting Microservice (`:8000`)**:
   ```powershell
   venv\Scripts\python.exe Huddle\microservices\manage.py runserver 8000
   ```
   *(For WebSockets in production/local ASGI, run `daphne -b 0.0.0.0 -p 8000 backend.asgi:application` from `Huddle\microservices`.)*
3. **LiveKit Server (`:7880`)**:
   Start your local LiveKit binary pointing to `Huddle/microservices/livekit.yaml`.
4. **Build the `<script>` SDK Bundle**:
   ```powershell
   npm --prefix Huddle/app1/frontend1 run build:sdk
   ```
   Output files are written to `Huddle/app1/frontend1/dist-sdk/huddle.iife.js` and `huddle.es.js`.

---

## 3. How to Embed in Any Website (`<script>` Tag)

### Step 1: Host Backend Mints a `sessionToken`
When your logged-in user clicks **"Join Meeting"**, your frontend calls your own backend (`POST /api/auth/huddle-token/`), which calls Huddle's `POST /api/v1/sdk/session/` with `X-Api-Secret: sk_live_...` and returns `{ session_token }`.

### Step 2: Host Frontend Loads `huddle.iife.js`
```html
<div id="meeting-box" style="height: 600px;"></div>
<script src="/dist-sdk/huddle.iife.js"></script>
<script>
  async function startMeeting(meetingCode) {
    // 1. Fetch short-lived sessionToken from YOUR backend (never expose sk_ in JS!)
    const res = await fetch("/api/auth/huddle-token/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.getItem("token")
      },
      body: JSON.stringify({ meeting_code: meetingCode })
    });
    const { session_token } = await res.json();

    // 2. Initialize Huddle with your PUBLIC key (pk_) + sessionToken
    const huddle = window.Huddle.init({
      publicKey: "pk_live_YOUR_PUBLIC_KEY",
      sessionToken: session_token,
      apiBaseUrl: "http://127.0.0.1:8000",
      onEvent: (evt) => console.log("Huddle event:", evt)
    });

    // 3a. Open as modal overlay (like Stripe/Razorpay):
    huddle.open({ meetingCode });

    // 3b. OR mount inline inside a container:
    // huddle.mount("#meeting-box", { meetingCode });
  }
</script>
```

---

## 4. Production Load Balancing Checklist
1. **CDN for `huddle.iife.js`**: Serve `dist-sdk/huddle.iife.js` from CloudFront/Cloudflare with versioned paths (`/v1.0.0/huddle.iife.js`).
2. **Stateless REST Pods**: Run multiple `gunicorn`/`uvicorn` workers behind Nginx/ALB; API key lookups are cached in Redis (`api_key_lookup:...`).
3. **WebSocket Pods**: Ensure `REDIS_URL` is set so `CHANNEL_LAYERS` uses `channels_redis.core.RedisChannelLayer` across all Daphne/Uvicorn instances.
4. **LiveKit SFU**: Use LiveKit's Redis-backed distributed mode; clients connect directly to the `livekit_url` returned by `/api/v1/sdk/meetings/{id}/join/`.
