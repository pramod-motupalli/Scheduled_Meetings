import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Video, CheckCircle2 } from "lucide-react";
import { getSdkConfig } from "@/services/api";

export default function ThankYou() {
    const navigate = useNavigate();
    const location = useLocation();

    const { company, letter, api_key, meetingId, role, name } = location.state || {};

    const handleGoHome = () => {
        const sdk = getSdkConfig();
        if (sdk.enabled) {
            if (typeof sdk.onClose === "function") {
                sdk.onClose();
            }
            if (typeof sdk.onReturnHome === "function") {
                sdk.onReturnHome();
                return;
            }
            window.location.assign(sdk.homeUrl || "/");
            return;
        }
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard");
        } else {
            navigate("/");
        }
    };

    return (
        <div className="min-h-screen bg-[#F7F8FA] flex flex-col items-center justify-center p-6">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-slate-200/80 p-8 text-center space-y-6">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto text-[#162B66]">
                    <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
                        You left the Huddle
                    </h1>
                    <p className="text-sm text-slate-500 leading-relaxed">
                        The meeting has ended for you. You can rejoin the room or return to your workspace.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-2">
                    {meetingId && (
                        <Button
                            variant="outline"
                            onClick={() => {
                                if (company && letter && api_key) {
                                    navigate(`/${company}/${letter}/${api_key}/room/${meetingId}?name=${encodeURIComponent(name || "Guest")}&role=${role || "guest"}`);
                                } else {
                                    navigate(`/room/${meetingId}?name=${encodeURIComponent(name || "Guest")}&role=${role || "guest"}`);
                                }
                            }}
                            className="flex-1 bg-white hover:bg-slate-50 text-slate-700 border-slate-200 h-11 rounded-xl font-medium transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <Video size={16} />
                            Join Again
                        </Button>
                    )}
                    <Button
                        onClick={handleGoHome}
                        className="flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-11 rounded-xl font-medium transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                        <Home size={16} />
                        Return to Home
                    </Button>
                </div>
            </div>
        </div>
    );
}
