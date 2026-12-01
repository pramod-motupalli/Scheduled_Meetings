import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Video, Eye, EyeOff, AlertCircle, Loader2 } from "lucide-react";
import api from "../services/api";

function LoginAuth() {
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard");
        }
    }, [navigate]);

    const [usernameOrEmail, setUsernameOrEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await api.post("/api/auth/login/", {
                email: usernameOrEmail,
                password: password,
            });

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                if (response.data.refresh) {
                    localStorage.setItem("refresh", response.data.refresh);
                }
                localStorage.setItem("user_id", response.data.user_id || "");
                localStorage.setItem("email", response.data.email || "");
                localStorage.setItem("username", response.data.username || "");
                localStorage.setItem("name", response.data.name || "");
                if (rememberMe) {
                    localStorage.setItem("remember_me", "true");
                }

                const pendingMeetingStr = sessionStorage.getItem("pending_meeting");
                if (pendingMeetingStr) {
                    sessionStorage.removeItem("pending_meeting");

                    let pending = pendingMeetingStr;
                    try {
                        pending = JSON.parse(pendingMeetingStr);
                    } catch {
                        // Ignore non-JSON pending meeting string
                    }

                    if (typeof pending === "string") {
                        sessionStorage.setItem("meeting_authenticated", "true");
                        const destination = pending.startsWith("/") ? pending : `/${pending}`;
                        navigate(destination);
                        return;
                    }

                    sessionStorage.setItem("meeting_authenticated", "true");
                    const { meeting_id } = pending;
                    navigate(`/lobby/${meeting_id}`);
                    return;
                }

                const redirectPath = sessionStorage.getItem("redirect_after_login");
                if (redirectPath) {
                    sessionStorage.removeItem("redirect_after_login");
                    navigate(redirectPath);
                } else {
                    navigate("/dashboard");
                }
            }
        } catch (err) {
            if (err.response && err.response.data) {
                setError(
                    err.response.data.detail ||
                    err.response.data.message ||
                    "Invalid email or password."
                );
            } else {
                setError("Could not connect to the authentication service.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F8FA] relative flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
            <div
                className="pointer-events-none absolute inset-x-0 top-0 h-80"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(22, 43, 102, 0.06), transparent)",
                }}
            />

            <div className="relative sm:mx-auto sm:w-full sm:max-w-[420px]">
                <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#162B66] text-white shadow-sm">
                            <Video className="h-5 w-5" />
                        </div>
                        <span className="text-2xl font-semibold tracking-tight text-slate-900">
                            Huddle
                        </span>
                    </div>
                    <h1 className="mt-6 text-center text-2xl font-semibold tracking-tight text-slate-900">
                        Sign in to your workspace
                    </h1>
                    <p className="mt-1.5 text-center text-sm text-slate-500">
                        Enter your credentials to access your meetings
                    </p>
                </div>

                <div className="mt-8 bg-white py-8 px-6 sm:px-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-slate-200/80 rounded-2xl">
                    {error && (
                        <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-red-50/80 px-3.5 py-3 border border-red-200/70 text-sm text-red-700">
                            <AlertCircle className="h-4 w-4 text-red-500 shrink-0 mt-0.5" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label
                                htmlFor="username"
                                className="block text-sm font-medium text-slate-700 mb-1.5"
                            >
                                Email or username
                            </label>
                            <input
                                id="username"
                                name="username"
                                type="text"
                                required
                                autoComplete="username"
                                value={usernameOrEmail}
                                onChange={(e) => setUsernameOrEmail(e.target.value)}
                                className="block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all"
                                placeholder="you@company.com"
                            />
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label
                                    htmlFor="password"
                                    className="block text-sm font-medium text-slate-700"
                                >
                                    Password
                                </label>
                            </div>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    required
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full h-11 rounded-xl border border-slate-200 bg-white pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center">
                            <input
                                id="remember_me"
                                name="remember_me"
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className="h-4 w-4 rounded border-slate-300 text-[#162B66] focus:ring-[#162B66]/20 cursor-pointer"
                            />
                            <label
                                htmlFor="remember_me"
                                className="ml-2 block text-sm text-slate-600 cursor-pointer select-none"
                            >
                                Keep me signed in
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="flex w-full h-11 items-center justify-center gap-2 rounded-xl bg-[#162B66] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162B66] disabled:opacity-60 transition-colors cursor-pointer"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Signing in...
                                </>
                            ) : (
                                "Sign in"
                            )}
                        </button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-slate-100 text-center">
                        <p className="text-sm text-slate-500">
                            Don&apos;t have an account?{" "}
                            <Link
                                to="/signup"
                                className="font-medium text-[#162B66] hover:text-[#1E3A8A] transition-colors"
                            >
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginAuth;
