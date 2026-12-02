import { lazy, Suspense } from "react";
import {
  BrowserRouter as Router,
  MemoryRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { getSdkConfig } from "./services/api";

// Pages (lazy-load heavy WebRTC/LiveKit room components)
const Meeting = lazy(() => import("./components/MeetingRoom/Meeting"));
const MeetingLobby = lazy(() => import("./pages/MeetingLobby"));
import LoginAuth from "./pages/LoginAuth";
import SignupAuth from "./pages/SignupAuth";
import AuthReturn from "./pages/AuthReturn";
import ThankYou from "./pages/ThankYou";
import MeetingRoom from "./components/MeetingRoom";

// Feature Components
import HuddlePage from "@/components/huddle/HuddlePage";
import ChatWindow from "@/components/chat/ChatWindow";
import ChatList from "@/components/chat/ChatList";

/* -----------------------------
   Placeholder Pages
----------------------------- */
const Profile = () => (
  <div className="p-8">Profile Page (Placeholder)</div>
);

const Settings = () => (
  <div className="p-8">Settings Page (Placeholder)</div>
);

const NotFound = () => (
  <div className="p-8 mt-20 text-center text-xl font-semibold">
    404 - Page Not Found
  </div>
);

const isTokenExpired = (token) => {
  if (!token) return true;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return true;
    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    const payload = JSON.parse(jsonPayload);
    if (!payload.exp) return false;
    return Date.now() >= payload.exp * 1000;
  } catch {
    return true;
  }
};

/* -----------------------------
   Protected Route
   ----------------------------- */
const ProtectedRoute = ({ children }) => {
  const sdk = getSdkConfig();
  if (sdk.enabled && sdk.sessionToken) {
    return children;
  }

  const token = localStorage.getItem("token");
  const location = useLocation();

  if (!token || isTokenExpired(token)) {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh");
    localStorage.removeItem("email");
    localStorage.removeItem("name");
    localStorage.removeItem("user_id");

    sessionStorage.setItem(
      "redirect_after_login",
      location.pathname
    );

    return <Navigate to="/login" replace />;
  }

  return children;
};

/* -----------------------------
   Shared Dashboard Layout
----------------------------- */
const DashboardLayout = ({ children, bg = "bg-gray-100" }) => (
  <div className={`flex h-screen flex-col overflow-hidden ${bg}`}>
    <div className="flex-1 overflow-hidden">
      {children}
    </div>
  </div>
);

/* -----------------------------
   Pages
----------------------------- */
const DashboardUI = () => (
  <DashboardLayout>
    <HuddlePage />
  </DashboardLayout>
);

const Messaging = () => (
  <DashboardLayout bg="bg-[#F8F9FB]">
    <main className="mx-auto flex h-full w-full max-w-[1329px] flex-1 gap-6 overflow-hidden p-4 animate-scale-in">
      <ChatList />
      <ChatWindow />
    </main>
  </DashboardLayout>
);

/* -----------------------------
   App
----------------------------- */
function AppRoutes() {
  return (
    <Suspense fallback={<div className="flex h-screen items-center justify-center text-sm text-slate-500">Loading...</div>}>
      <Routes>
          {/* Redirect */}
          <Route
            path="/"
            element={<Navigate to="/login" replace />}
          />

          {/* Auth */}
          <Route path="/login" element={<LoginAuth />} />
          <Route path="/signup" element={<SignupAuth />} />
          <Route path="/auth-return" element={<AuthReturn />} />

          {/* Static Pages */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardUI />
              </ProtectedRoute>
            }
          />

          <Route
            path="/message"
            element={
              <ProtectedRoute>
                <Messaging />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route path="/thank-you" element={<ThankYou />} />

          <Route
            path="/meeting"
            element={
              <ProtectedRoute>
                <Meeting />
              </ProtectedRoute>
            }
          />

          {/* Specific Parameterized Paths */}
          <Route
            path="/lobby/:meeting_id"
            element={
              <ProtectedRoute>
                <MeetingLobby />
              </ProtectedRoute>
            }
          />

          <Route
            path="/room/:meeting_id"
            element={
              <ProtectedRoute>
                <Meeting />
              </ProtectedRoute>
            }
          />

          <Route
            path="/audio/:meeting_id"
            element={
              <ProtectedRoute>
                <MeetingRoom />
              </ProtectedRoute>
            }
          />

          {/* Parameterized Paths with Static Prefixes */}
          <Route
            path="/meeting/:company/:letter/:api_key/room/:meeting_id"
            element={
              <ProtectedRoute>
                <Meeting />
              </ProtectedRoute>
            }
          />

          <Route
            path="/meeting/:company/:api_key/room/:meeting_id"
            element={
              <ProtectedRoute>
                <Meeting />
              </ProtectedRoute>
            }
          />

          <Route
            path="/meeting/:company/:api_key/:meeting_id"
            element={
              <ProtectedRoute>
                <MeetingLobby />
              </ProtectedRoute>
            }
          />

          <Route
            path="/meeting/:company/:letter/:api_key/:meeting_id"
            element={
              <ProtectedRoute>
                <MeetingLobby />
              </ProtectedRoute>
            }
          />

          {/* Generic Wildcard Parameterized Paths */}
          <Route
            path="/:company/:letter/:api_key/room/:meeting_id"
            element={
              <ProtectedRoute>
                <Meeting />
              </ProtectedRoute>
            }
          />

          <Route
            path="/:company/:letter/:api_key/:meeting_id"
            element={
              <ProtectedRoute>
                <MeetingLobby />
              </ProtectedRoute>
            }
          />

          <Route
            path="/:meetingCode/:apiKey/:meetingId"
            element={
              <ProtectedRoute>
                <MeetingLobby />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
    </Suspense>
  );
}

const sdkToasterProps = {
  position: "top-right",
  containerStyle: {
    position: "fixed",
    zIndex: 2147483647,
    inset: "16px",
    pointerEvents: "none",
  },
  toastOptions: {
    style: {
      background: "#ffffff",
      color: "#0f172a",
      border: "1px solid rgba(15, 23, 42, 0.08)",
      borderRadius: "12px",
      padding: "10px 14px",
      fontSize: "13px",
      fontWeight: 500,
      boxShadow:
        "0 10px 25px -5px rgba(15, 23, 42, 0.12), 0 8px 10px -6px rgba(15, 23, 42, 0.06)",
    },
  },
};

export function EmbeddedApp({ initialRoute = "/dashboard" }) {
  return (
    <>
      <Toaster {...sdkToasterProps} />
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </>
  );
}

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Router>
        <AppRoutes />
      </Router>
    </>
  );
}

export default App;