import React, { useState, useEffect } from "react";
import {
    Info,
    Circle,
    Wifi,
    WifiHigh,
    WifiLow,
    WifiOff,
    LayoutGrid,
    Focus,
    Copy,
    Check,
    Users,
} from "lucide-react";
import { useParams } from "react-router-dom";
import { toast } from "react-hot-toast";

const Header = ({
    isSidebarOpen = false,
    meetingTitle,
    isRecording,
    setIsRecording,
    recordingStopped,
    setRecordingStopped,
    recordingTime,
    setRecordingTime,
    formatTime,
    showParticipants,
    setShowParticipants,
    showHandRaise,
    setShowHandRaise,
    setShowMenuPage,
    handRaiseCount,
    activeParticipantsCount,
    localConnectionQuality,
    layoutMode = "grid",
    setLayoutMode,
    onOpenAdjustView,
}) => {
    const { meeting_id } = useParams();
    const [timeStr, setTimeStr] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            setTimeStr(
                now.toLocaleTimeString("en-US", {
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                }),
            );
        };
        updateClock();
        const interval = setInterval(updateClock, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleCopy = () => {
        const copyText = meeting_id || window.location.href;
        navigator.clipboard.writeText(copyText);
        setCopied(true);
        toast.success("Meeting code copied!");
        setTimeout(() => setCopied(false), 2000);
    };

    const renderNetworkIcon = () => {
        if (localConnectionQuality === null || localConnectionQuality === undefined) {
            return <Wifi className="text-emerald-500" size={14} />;
        }
        const q = localConnectionQuality.toString().toLowerCase();

        if (q.includes("excellent") || q === "0") {
            return <Wifi className="text-emerald-500" size={14} title="Network: Excellent" />;
        }
        if (q.includes("good") || q === "1") {
            return <WifiHigh className="text-emerald-400" size={14} title="Network: Good" />;
        }
        if (q.includes("poor") || q === "2") {
            return <WifiLow className="text-amber-500 animate-pulse" size={14} title="Network: Poor" />;
        }
        if (q.includes("lost") || q === "unknown" || q === "3" || q === "4") {
            return <WifiOff className="text-rose-500 animate-pulse" size={14} title="Network: Disconnected" />;
        }
        return <Wifi className="text-emerald-500" size={14} title="Network: Connected" />;
    };

    return (
        <header className="h-[52px] bg-[#f5f5f7]/85 backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-[#e0e0e0] flex items-center justify-between px-3 sm:px-6 shrink-0 w-full z-30 select-none">
            {/* LEFT SECTION: BRAND / TIME / MEETING CODE */}
            <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                {/* Meeting Title / Brand */}
                <div className="flex items-center gap-2 min-w-0">
                    <div className="w-2 h-2 rounded-full bg-[#0066cc] shrink-0" />
                    <span className="font-semibold text-[#1d1d1f] text-sm tracking-[-0.28px] truncate max-w-[120px] sm:max-w-[220px]">
                        {meetingTitle || "Huddle Meeting"}
                    </span>
                </div>

                <div className="hidden sm:block w-px h-3.5 bg-[#e0e0e0] shrink-0" />

                {/* Clock */}
                <span className="text-[13px] text-[#7a7a7a] tracking-[-0.12px] hidden sm:inline shrink-0 font-normal">
                    {timeStr}
                </span>

                <div className="hidden md:block w-px h-3.5 bg-[#e0e0e0] shrink-0" />

                {/* Meeting ID Pill */}
                <button
                    onClick={handleCopy}
                    className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-slate-50 text-[#1d1d1f] border border-[#e0e0e0] text-xs font-mono transition-all active:scale-95 cursor-pointer shrink-0"
                    title="Click to copy meeting code"
                >
                    <span className="truncate max-w-[120px]">{meeting_id || "huddle-room"}</span>
                    {copied ? (
                        <Check size={12} className="text-[#0066cc]" />
                    ) : (
                        <Copy size={12} className="text-[#7a7a7a]" />
                    )}
                </button>

                {/* RECORDING BADGE */}
                <button
                    onClick={() => {
                        if (isRecording) {
                            setIsRecording?.(false);
                            setRecordingStopped?.(true);
                            setTimeout(() => {
                                setRecordingStopped?.(false);
                                setRecordingTime?.(0);
                            }, 2000);
                        } else {
                            setRecordingTime?.(0);
                            setIsRecording?.(true);
                        }
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-normal tracking-[-0.12px] transition-all active:scale-95 cursor-pointer border ${
                        isRecording
                            ? "bg-[#ff3b30] text-white border-transparent"
                            : "bg-white text-[#1d1d1f] hover:bg-slate-50 border-[#e0e0e0]"
                    }`}
                >
                    <Circle
                        size={6}
                        fill={isRecording ? "white" : "#ff3b30"}
                        color={isRecording ? "white" : "#ff3b30"}
                        className={isRecording ? "animate-pulse" : ""}
                    />
                    <span>
                        {isRecording
                            ? `REC ${formatTime ? formatTime(recordingTime) : ""}`
                            : recordingStopped
                              ? "Saved"
                              : "Record"}
                    </span>
                </button>
            </div>

            {/* RIGHT SECTION: VIEW MODES, PARTICIPANT COUNT, NETWORK */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                {/* ADJUST VIEW MODAL BUTTON */}
                {onOpenAdjustView && (
                    <button
                        type="button"
                        onClick={onOpenAdjustView}
                        className="h-7 px-2.5 rounded-full border border-[#e0e0e0] bg-white hover:bg-[#f5f5f7] text-[#1d1d1f] flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer text-xs shadow-xs"
                        title="Adjust View (Layout & Tile settings)"
                    >
                        <LayoutGrid size={13} className="text-[#0066cc]" />
                        <span className="hidden md:inline font-medium text-[11px] tracking-[-0.12px]">View</span>
                    </button>
                )}

                {/* VIEW MODE TOGGLE (Grid vs Spotlight) */}
                {setLayoutMode && !onOpenAdjustView && (
                    <div className="flex items-center bg-[#e0e0e0]/50 p-0.5 rounded-full border border-[#e0e0e0]">
                        <button
                            onClick={() => setLayoutMode("grid")}
                            className={`px-2.5 py-1 rounded-full text-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1 ${
                                layoutMode === "grid"
                                    ? "bg-white text-[#0066cc] font-semibold shadow-xs"
                                    : "text-[#7a7a7a] hover:text-[#1d1d1f]"
                            }`}
                            title="Grid View (All participants)"
                        >
                            <LayoutGrid size={13} />
                            <span className="hidden xl:inline text-[11px]">Grid</span>
                        </button>
                        <button
                            onClick={() => setLayoutMode("spotlight")}
                            className={`px-2.5 py-1 rounded-full text-xs transition-all active:scale-95 cursor-pointer flex items-center gap-1 ${
                                layoutMode === "spotlight"
                                    ? "bg-white text-[#0066cc] font-semibold shadow-xs"
                                    : "text-[#7a7a7a] hover:text-[#1d1d1f]"
                            }`}
                            title="Spotlight View (Focus on speaker)"
                        >
                            <Focus size={13} />
                            <span className="hidden xl:inline text-[11px]">Spotlight</span>
                        </button>
                    </div>
                )}

                {/* HAND RAISE BUTTON BADGE */}
                {handRaiseCount > 0 && (
                    <button
                        onClick={() => {
                            setShowHandRaise?.(!showHandRaise);
                            setShowParticipants?.(false);
                            setShowMenuPage?.(false);
                        }}
                        className={`h-7 px-2.5 rounded-full border flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                            showHandRaise
                                ? "bg-[#ff9500] text-white border-transparent"
                                : "bg-white text-[#1d1d1f] hover:bg-slate-50 border-[#e0e0e0]"
                        }`}
                        title="Raised Hands"
                    >
                        <span className="text-xs">✋</span>
                        <span className="text-xs font-semibold">{handRaiseCount}</span>
                    </button>
                )}

                {/* PARTICIPANT COUNT BUTTON */}
                <button
                    onClick={() => {
                        setShowParticipants?.(!showParticipants);
                        setShowHandRaise?.(false);
                        setShowMenuPage?.(false);
                    }}
                    className={`h-7 px-3 rounded-full border flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                        showParticipants
                            ? "bg-[#0066cc] text-white border-transparent"
                            : "bg-white text-[#1d1d1f] hover:bg-slate-50 border-[#e0e0e0]"
                    }`}
                    title="View Participants"
                >
                    <Users size={13} className={showParticipants ? "text-white" : "text-[#7a7a7a]"} />
                    <span className="text-xs font-semibold">{activeParticipantsCount || 1}</span>
                </button>

                {/* NETWORK HEALTH INDICATOR */}
                <div
                    className="flex items-center justify-center w-7 h-7 rounded-full bg-white border border-[#e0e0e0] text-[#1d1d1f] shrink-0"
                    title="Network Connection"
                >
                    {renderNetworkIcon()}
                </div>
            </div>
        </header>
    );
};

export default Header;
