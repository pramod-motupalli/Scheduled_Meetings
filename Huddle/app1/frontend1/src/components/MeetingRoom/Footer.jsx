import { useState, useEffect, useRef } from "react";
import {
    Mic,
    MicOff,
    Video,
    VideoOff,
    MonitorUp,
    Hand,
    UserPlus,
    MoreVertical,
    MoreHorizontal,
    MessageSquare,
    FilePenLine,
    ChevronDown,
    PhoneOff,
    UserMinus,
    Users,
    Check,
    SmilePlus,
    Sparkles,
    X,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";

const Footer = ({
    isMicOn,
    toggleMic,
    isVideoOn,
    toggleVideo,
    isHandRaised,
    toggleHandRaise,
    showMenuPage,
    setShowMenuPage,
    showParticipants = false,
    setShowParticipants,
    setShowHandRaise,
    isLocalScreenSharing = false,
    isAnotherUserSharing = false,
    sharerLabel = "",
    handleShareClick,
    onAddParticipantsClick,
    userRole = "participant",
    handleKickParticipant,
    handleEndMeeting,
    handleLeave,
    liveParticipants = [],
    userId,
    switchAudioDevice,
    switchVideoDevice,
    activeMenu,
    setActiveMenu,
    unreadChatCount = 0,
    onReaction,
}) => {
    const [isKickDialogOpen, setIsKickDialogOpen] = useState(false);
    const [isHostControlsOpen, setIsHostControlsOpen] = useState(false);
    const [showReactionMenu, setShowReactionMenu] = useState(false);

    const [audioDevices, setAudioDevices] = useState([]);
    const [videoDevices, setVideoDevices] = useState([]);
    const [activeAudioId, setActiveAudioId] = useState("");
    const [activeVideoId, setActiveVideoId] = useState("");
    const [showAudioMenu, setShowAudioMenu] = useState(false);
    const [showVideoMenu, setShowVideoMenu] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [popCounts, setPopCounts] = useState({});

    const triggerPop = (key) => {
        setPopCounts((prev) => ({ ...prev, [key]: (prev[key] || 0) + 1 }));
    };

    const hasAutoSelected = useRef(false);

    useEffect(() => {
        const getDevices = async () => {
            try {
                const devices = await navigator.mediaDevices.enumerateDevices();
                const audios = devices.filter((d) => d.kind === "audioinput");
                const videos = devices.filter((d) => d.kind === "videoinput");
                setAudioDevices(audios);
                setVideoDevices(videos);

                if (!hasAutoSelected.current) {
                    if (audios.length > 0) {
                        const keywords = ["bluetooth", "headset", "airpods", "earbuds", "headphones", "hands-free"];
                        const preferred = audios.find((d) =>
                            keywords.some((kw) => d.label.toLowerCase().includes(kw))
                        );
                        if (preferred) {
                            setActiveAudioId(preferred.deviceId);
                            switchAudioDevice?.(preferred.deviceId);
                        } else {
                            setActiveAudioId(audios[0].deviceId);
                        }
                    }
                    if (videos.length > 0) {
                        setActiveVideoId(videos[0].deviceId);
                    }
                    hasAutoSelected.current = true;
                }
            } catch (err) {
                console.warn("Could not enumerate devices:", err);
            }
        };
        getDevices();
        navigator.mediaDevices.addEventListener("devicechange", getDevices);
        return () => {
            navigator.mediaDevices.removeEventListener("devicechange", getDevices);
        };
    }, [switchAudioDevice]);

    return (
        <footer
            aria-label="Meeting Controls Dock"
            className="h-16 bg-[#f5f5f7]/85 backdrop-blur-[20px] backdrop-saturate-[180%] border-t border-[#e0e0e0] flex items-center justify-between px-3 sm:px-6 shrink-0 z-40 select-none w-full relative"
        >
            {/* LEFT SECTION (DESKTOP): BALANCED SPACER */}
            <div className="hidden sm:flex items-center w-28 lg:w-36 shrink-0" />

            {/* CENTER SECTION: PRIMARY FLOATING ISLAND CONTROLS */}
            <div className="flex-1 lg:flex-none flex items-center justify-center gap-2 sm:gap-3">
                {/* 1. MICROPHONE CONTROL (SPLIT BUTTON ON DESKTOP) */}
                <div className={`relative flex items-center rounded-full border transition-all duration-200 active:scale-95 ${
                    isMicOn
                        ? "bg-white border-[#e0e0e0] shadow-xs hover:shadow-sm"
                        : "bg-[#ff3b30] border-transparent shadow-sm shadow-[#ff3b30]/25 text-white"
                }`}>
                    <button
                        onClick={() => {
                            triggerPop("mic");
                            toggleMic?.();
                        }}
                        className={`group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                            isMicOn
                                ? "text-[#1d1d1f] hover:bg-slate-50"
                                : "text-white"
                        }`}
                        title={isMicOn ? "Turn microphone off" : "Turn microphone on"}
                    >
                        <span key={`mic-${popCounts.mic || 0}`} className={popCounts.mic ? "animate-icon-pop inline-flex" : "inline-flex transition-transform duration-200 group-hover:scale-110"}>
                            {isMicOn ? <Mic size={18} strokeWidth={2} /> : <MicOff size={18} strokeWidth={2} />}
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setShowAudioMenu(!showAudioMenu);
                            setShowVideoMenu(false);
                        }}
                        className={`hidden sm:flex items-center justify-center pr-2.5 pl-0.5 cursor-pointer transition-colors ${
                            isMicOn ? "text-[#7a7a7a] hover:text-[#1d1d1f]" : "text-white/80 hover:text-white"
                        }`}
                        title="Microphone options"
                    >
                        <ChevronDown size={13} className={`transition-transform duration-200 ${showAudioMenu ? "rotate-180" : ""}`} />
                    </button>

                    {/* AUDIO DROPDOWN MENU */}
                    {showAudioMenu && (
                        <div className="absolute bottom-14 left-0 w-64 bg-white border border-slate-200 shadow-2xl rounded-2xl py-2 z-50 animate-scale-in">
                            <div className="px-3.5 pb-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100">
                                Select Microphone
                            </div>
                            <div className="max-h-60 overflow-y-auto py-1">
                                {audioDevices.length === 0 ? (
                                    <div className="px-3.5 py-2 text-xs text-slate-400">No microphones found</div>
                                ) : (
                                    audioDevices.map((device) => (
                                        <button
                                            key={device.deviceId}
                                            onClick={() => {
                                                setActiveAudioId(device.deviceId);
                                                switchAudioDevice?.(device.deviceId);
                                                setShowAudioMenu(false);
                                            }}
                                            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                                                activeAudioId === device.deviceId
                                                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                                                    : "hover:bg-slate-50 text-slate-700"
                                            }`}
                                        >
                                            <span className="truncate pr-2">
                                                {device.label || `Microphone ${device.deviceId.slice(0, 5)}`}
                                            </span>
                                            {activeAudioId === device.deviceId && (
                                                <Check size={14} className="shrink-0 text-indigo-600" />
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* 2. CAMERA CONTROL (SPLIT BUTTON ON DESKTOP) */}
                <div className={`relative flex items-center rounded-full border transition-all duration-200 active:scale-95 ${
                    isVideoOn
                        ? "bg-white border-[#e0e0e0] shadow-xs hover:shadow-sm"
                        : "bg-[#ff3b30] border-transparent shadow-sm shadow-[#ff3b30]/25 text-white"
                }`}>
                    <button
                        onClick={() => {
                            triggerPop("video");
                            toggleVideo?.();
                        }}
                        className={`group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                            isVideoOn
                                ? "text-[#1d1d1f] hover:bg-slate-50"
                                : "text-white"
                        }`}
                        title={isVideoOn ? "Turn camera off" : "Turn camera on"}
                    >
                        <span key={`video-${popCounts.video || 0}`} className={popCounts.video ? "animate-icon-pop inline-flex" : "inline-flex transition-transform duration-200 group-hover:scale-110"}>
                            {isVideoOn ? <Video size={18} strokeWidth={2} /> : <VideoOff size={18} strokeWidth={2} />}
                        </span>
                    </button>

                    <button
                        onClick={() => {
                            setShowVideoMenu(!showVideoMenu);
                            setShowAudioMenu(false);
                        }}
                        className={`hidden sm:flex items-center justify-center pr-2.5 pl-0.5 cursor-pointer transition-colors ${
                            isVideoOn ? "text-[#7a7a7a] hover:text-[#1d1d1f]" : "text-white/80 hover:text-white"
                        }`}
                        title="Camera options"
                    >
                        <ChevronDown size={13} className={`transition-transform duration-200 ${showVideoMenu ? "rotate-180" : ""}`} />
                    </button>

                    {/* VIDEO DROPDOWN MENU */}
                    {showVideoMenu && (
                        <div className="absolute bottom-14 left-0 w-64 bg-white border border-[#e0e0e0] shadow-xl rounded-2xl py-2 z-50 animate-scale-in">
                            <div className="px-3.5 pb-2 text-[11px] font-bold text-[#7a7a7a] uppercase tracking-wider border-b border-[#f0f0f0]">
                                Select Camera
                            </div>
                            <div className="max-h-60 overflow-y-auto py-1">
                                {videoDevices.length === 0 ? (
                                    <div className="px-3.5 py-2 text-xs text-[#7a7a7a]">No cameras found</div>
                                ) : (
                                    videoDevices.map((device) => (
                                        <button
                                            key={device.deviceId}
                                            onClick={() => {
                                                setActiveVideoId(device.deviceId);
                                                switchVideoDevice?.(device.deviceId);
                                                setShowVideoMenu(false);
                                            }}
                                            className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors ${
                                                activeVideoId === device.deviceId
                                                    ? "bg-[#0066cc]/10 text-[#0066cc] font-semibold"
                                                    : "hover:bg-[#f5f5f7] text-[#1d1d1f]"
                                            }`}
                                        >
                                            <span className="truncate pr-2">
                                                {device.label || `Camera ${device.deviceId.slice(0, 5)}`}
                                            </span>
                                            {activeVideoId === device.deviceId && (
                                                <Check size={14} className="shrink-0 text-[#0066cc]" />
                                            )}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* 3. PRESENTATION (DESKTOP & TABLET) */}
                <button
                    onClick={() => {
                        triggerPop("share");
                        handleShareClick?.();
                    }}
                    disabled={isAnotherUserSharing && !isLocalScreenSharing}
                    className={`group hidden sm:flex w-10 h-10 sm:w-11 sm:h-11 rounded-full items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer border ${
                        isAnotherUserSharing && !isLocalScreenSharing
                            ? "bg-[#f5f5f7] text-[#cccccc] border-[#e0e0e0] cursor-not-allowed"
                            : isLocalScreenSharing
                              ? "bg-[#0066cc] text-white border-transparent shadow-sm shadow-[#0066cc]/25"
                              : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs hover:shadow-sm"
                    }`}
                    title={
                        isAnotherUserSharing
                            ? `${sharerLabel} is presenting`
                            : isLocalScreenSharing
                              ? "Stop presenting"
                              : "Present screen"
                    }
                >
                    <span key={`share-${popCounts.share || 0}`} className={popCounts.share ? "animate-icon-pop inline-flex" : "inline-flex transition-transform duration-200 group-hover:-translate-y-0.5"}>
                        <MonitorUp size={18} strokeWidth={2} />
                    </span>
                </button>

                {/* 4. HAND RAISE */}
                <button
                    onClick={() => {
                        triggerPop("hand");
                        toggleHandRaise?.();
                    }}
                    className={`group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer border ${
                        isHandRaised
                            ? "bg-[#ff9500] text-white border-transparent shadow-sm shadow-[#ff9500]/30"
                            : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs hover:shadow-sm"
                    }`}
                    title={isHandRaised ? "Lower hand" : "Raise hand"}
                >
                    <span
                        key={`hand-${popCounts.hand || 0}`}
                        className={
                            isHandRaised
                                ? "animate-hand-wave inline-flex"
                                : popCounts.hand
                                  ? "animate-icon-pop inline-flex"
                                  : "inline-flex transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110"
                        }
                    >
                        <Hand size={18} strokeWidth={2} />
                    </span>
                </button>

                {/* 5. REACTIONS POPUP (DESKTOP) */}
                <div className="hidden sm:flex relative items-center">
                    <button
                        onClick={() => {
                            triggerPop("react");
                            setShowReactionMenu(!showReactionMenu);
                        }}
                        className={`group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90 cursor-pointer border ${
                            showReactionMenu
                                ? "bg-[#162B66] text-white border-transparent shadow-sm"
                                : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs hover:shadow-sm"
                        }`}
                        title="Send reaction"
                    >
                        <span key={`react-${popCounts.react || 0}`} className={popCounts.react ? "animate-icon-pop inline-flex" : "inline-flex transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6"}>
                            <SmilePlus size={18} strokeWidth={2} />
                        </span>
                    </button>

                    {showReactionMenu && (
                        <div className="absolute bottom-14 left-1/2 -translate-x-1/2 bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-full py-2 px-3 z-50 flex items-center gap-2 animate-scale-in">
                            {["👍", "❤️", "👏", "😂", "🎉", "🔥", "💡"].map((emoji) => (
                                <button
                                    key={emoji}
                                    onClick={() => {
                                        onReaction?.(emoji);
                                        setShowReactionMenu(false);
                                    }}
                                    className="text-2xl hover:scale-130 active:scale-95 transition-transform p-1 cursor-pointer"
                                    title={`React with ${emoji}`}
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* 6. HOST CONTROLS POPUP (DESKTOP) */}
                {userRole === "host" && (
                    <div className="hidden sm:flex items-center gap-1.5">
                        <button
                            onClick={() => {
                                triggerPop("addUser");
                                onAddParticipantsClick?.();
                            }}
                            className="group w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center bg-white hover:bg-slate-50 text-[#1d1d1f] border border-[#e0e0e0] shadow-xs hover:shadow-sm transition-all duration-200 active:scale-90 cursor-pointer"
                            title="Add participants"
                        >
                            <span key={`addUser-${popCounts.addUser || 0}`} className={popCounts.addUser ? "animate-icon-pop inline-flex" : "inline-flex transition-transform duration-200 group-hover:scale-110"}>
                                <UserPlus size={17} strokeWidth={2} />
                            </span>
                        </button>

                        <div className="relative">
                            <button
                                onClick={() => setIsHostControlsOpen(!isHostControlsOpen)}
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                                    isHostControlsOpen ? "bg-slate-200 text-slate-900" : "text-slate-500 hover:bg-slate-100"
                                }`}
                                title="Host options"
                            >
                                <MoreVertical size={16} />
                            </button>

                            {isHostControlsOpen && (
                                <div className="absolute bottom-12 right-0 w-48 bg-white border border-slate-200 shadow-2xl rounded-2xl py-2 z-50 flex flex-col gap-1 animate-scale-in">
                                    <button
                                        onClick={() => {
                                            setIsKickDialogOpen(true);
                                            setIsHostControlsOpen(false);
                                        }}
                                        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 w-full text-left cursor-pointer"
                                    >
                                        <UserMinus size={14} /> Remove participant
                                    </button>
                                    <button
                                        onClick={() => {
                                            setIsHostControlsOpen(false);
                                            if (window.confirm("End the meeting for all participants?")) {
                                                handleEndMeeting();
                                            }
                                        }}
                                        className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 w-full text-left cursor-pointer"
                                    >
                                        <PhoneOff size={14} /> End meeting for all
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* 7. MOBILE MORE BUTTON (XS / SM <640px) */}
                <div className="sm:hidden relative">
                    <button
                        onClick={() => setShowMobileMenu(true)}
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
                            unreadChatCount > 0
                                ? "bg-indigo-50 border-indigo-200 text-indigo-700"
                                : "bg-slate-100 text-slate-700 border-slate-200"
                        }`}
                        title="More options"
                    >
                        <MoreHorizontal size={18} />
                        {unreadChatCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
                                {unreadChatCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* 8. LEAVE CALL BUTTON (ALWAYS VISIBLE & PROMINENT) */}
                <button
                    onClick={handleLeave}
                    className="group h-10 sm:h-11 px-4 sm:px-5 rounded-full flex items-center justify-center gap-2 bg-[#ff3b30] hover:bg-[#ff453a] active:scale-95 text-white font-medium text-xs sm:text-sm tracking-[-0.12px] shadow-sm shadow-[#ff3b30]/25 transition-all duration-200 cursor-pointer shrink-0"
                    title="Leave meeting"
                >
                    <PhoneOff size={16} strokeWidth={2} className="transition-transform duration-200 group-hover:-rotate-12" />
                    <span className="hidden sm:inline">Leave</span>
                </button>
            </div>

            {/* RIGHT SECTION (DESKTOP): SIDEBAR DOCKED TOOL BUTTONS */}
            <div className="hidden sm:flex items-center gap-2.5">
                {/* PARTICIPANTS */}
                <button
                    onClick={() => {
                        setShowParticipants?.(!showParticipants);
                        setShowMenuPage?.(false);
                        setShowHandRaise?.(false);
                    }}
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer border ${
                        showParticipants
                            ? "bg-[#0066cc] text-white border-transparent shadow-xs"
                            : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs"
                    }`}
                    title="Participants"
                >
                    <Users size={16} />
                </button>

                {/* NOTES */}
                <button
                    onClick={() => {
                        if (showMenuPage && activeMenu === "notes") {
                            setShowMenuPage(false);
                        } else {
                            setActiveMenu?.("notes");
                            setShowMenuPage(true);
                            setShowParticipants?.(false);
                            setShowHandRaise?.(false);
                        }
                    }}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer border ${
                        showMenuPage && activeMenu === "notes"
                            ? "bg-[#0066cc] text-white border-transparent shadow-xs"
                            : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs"
                    }`}
                    title="Meeting Notes"
                >
                    <FilePenLine size={16} />
                </button>

                {/* CHAT */}
                <button
                    onClick={() => {
                        if (showMenuPage && activeMenu === "chat") {
                            setShowMenuPage(false);
                        } else {
                            setActiveMenu?.("chat");
                            setShowMenuPage(true);
                            setShowParticipants?.(false);
                            setShowHandRaise?.(false);
                        }
                    }}
                    className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer border ${
                        showMenuPage && activeMenu === "chat"
                            ? "bg-[#0066cc] text-white border-transparent shadow-xs"
                            : "bg-white hover:bg-slate-50 text-[#1d1d1f] border-[#e0e0e0] shadow-xs"
                    }`}
                    title="Chat"
                >
                    <MessageSquare size={16} />
                    {unreadChatCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#ff3b30] text-[9px] font-bold text-white shadow-xs ring-2 ring-white">
                            {unreadChatCount > 9 ? "9+" : unreadChatCount}
                        </span>
                    )}
                </button>

                {/* AI ASSISTANT */}
                <button
                    onClick={() => {
                        if (showMenuPage && activeMenu === "assistance") {
                            setShowMenuPage(false);
                        } else {
                            setActiveMenu?.("assistance");
                            setShowMenuPage(true);
                            setShowParticipants?.(false);
                            setShowHandRaise?.(false);
                        }
                    }}
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all cursor-pointer border ${
                        showMenuPage && activeMenu === "assistance"
                            ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                            : "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200"
                    }`}
                    title="AI Meeting Assistant"
                >
                    <Sparkles size={16} />
                </button>
            </div>

            {/* MOBILE SLIDE-UP DRAWER (FOR XS & SM DEVICES) */}
            {showMobileMenu && (
                <div
                    className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex flex-col justify-end sm:hidden animate-fade-in"
                    onClick={() => setShowMobileMenu(false)}
                >
                    <div
                        className="bg-white rounded-t-3xl p-5 shadow-2xl flex flex-col gap-4 animate-slide-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                            <span className="font-bold text-sm text-slate-900">Meeting Options</span>
                            <button
                                onClick={() => setShowMobileMenu(false)}
                                className="p-1 rounded-full hover:bg-slate-100 text-slate-500"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* REACTION ROW */}
                        <div className="flex items-center justify-between bg-slate-50 p-2.5 rounded-2xl border border-slate-100">
                            {["👍", "❤️", "👏", "😂", "🎉", "🔥", "💡"].map((emoji) => (
                                <button
                                    key={emoji}
                                    onClick={() => {
                                        onReaction?.(emoji);
                                        setShowMobileMenu(false);
                                    }}
                                    className="text-2xl hover:scale-125 active:scale-95 transition-transform"
                                >
                                    {emoji}
                                </button>
                            ))}
                        </div>

                        {/* GRID OF ACTIONS */}
                        <div className="grid grid-cols-2 gap-2.5">
                            <button
                                onClick={() => {
                                    handleShareClick?.();
                                    setShowMobileMenu(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold text-left"
                            >
                                <Presentation size={16} className="text-indigo-600" />
                                <span>{isLocalScreenSharing ? "Stop Presenting" : "Present Screen"}</span>
                            </button>

                            <button
                                onClick={() => {
                                    setShowParticipants?.(true);
                                    setShowMenuPage?.(false);
                                    setShowHandRaise?.(false);
                                    setShowMobileMenu(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold text-left"
                            >
                                <Users size={16} className="text-[#0066cc]" />
                                <span>Participants</span>
                            </button>

                            <button
                                onClick={() => {
                                    setActiveMenu?.("chat");
                                    setShowMenuPage?.(true);
                                    setShowParticipants?.(false);
                                    setShowHandRaise?.(false);
                                    setShowMobileMenu(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold text-left relative"
                            >
                                <MessageSquare size={16} className="text-indigo-600" />
                                <span>Chat {unreadChatCount > 0 && `(${unreadChatCount})`}</span>
                            </button>

                            <button
                                onClick={() => {
                                    setActiveMenu?.("notes");
                                    setShowMenuPage?.(true);
                                    setShowParticipants?.(false);
                                    setShowHandRaise?.(false);
                                    setShowMobileMenu(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold text-left"
                            >
                                <FilePenLine size={16} className="text-indigo-600" />
                                <span>Notes</span>
                            </button>

                            <button
                                onClick={() => {
                                    setActiveMenu?.("assistance");
                                    setShowMenuPage?.(true);
                                    setShowParticipants?.(false);
                                    setShowHandRaise?.(false);
                                    setShowMobileMenu(false);
                                }}
                                className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold text-left"
                            >
                                <Sparkles size={16} className="text-indigo-600" />
                                <span>AI Assistant</span>
                            </button>

                            {userRole === "host" && (
                                <>
                                    <button
                                        onClick={() => {
                                            onAddParticipantsClick?.();
                                            setShowMobileMenu(false);
                                        }}
                                        className="flex items-center gap-3 p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold text-left col-span-2"
                                    >
                                        <UserPlus size={16} />
                                        <span>Invite People</span>
                                    </button>

                                    <button
                                        onClick={() => {
                                            setIsKickDialogOpen(true);
                                            setShowMobileMenu(false);
                                        }}
                                        className="flex items-center gap-3 p-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold text-left"
                                    >
                                        <UserMinus size={16} />
                                        <span>Remove Participant</span>
                                    </button>

                                    <button
                                        onClick={() => {
                                            setShowMobileMenu(false);
                                            if (window.confirm("End the meeting for all participants?")) {
                                                handleEndMeeting();
                                            }
                                        }}
                                        className="flex items-center gap-3 p-3 rounded-2xl bg-rose-600 text-white hover:bg-rose-700 text-xs font-semibold text-left"
                                    >
                                        <PhoneOff size={16} />
                                        <span>End Meeting</span>
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* KICK PARTICIPANT DIALOG MODAL */}
            <Dialog open={isKickDialogOpen} onOpenChange={setIsKickDialogOpen}>
                <DialogContent className="w-[92vw] sm:max-w-md p-6 bg-white border border-slate-200/90 rounded-3xl shadow-2xl text-slate-800">
                    <DialogHeader>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 shrink-0">
                                <UserMinus size={20} />
                            </div>
                            <div>
                                <DialogTitle className="text-base font-bold text-slate-900 leading-tight">
                                    Remove Participant
                                </DialogTitle>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Select a participant to remove them from the call
                                </p>
                            </div>
                        </div>
                    </DialogHeader>

                    <div className="mt-3 flex flex-col gap-2.5 max-h-72 overflow-y-auto pr-0.5">
                        {liveParticipants.filter((p) => p.user_id !== userId).length === 0 ? (
                            <div className="py-8 flex flex-col items-center justify-center text-center">
                                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-2">
                                    <Users size={22} />
                                </div>
                                <p className="text-sm font-semibold text-slate-700">No other participants</p>
                                <p className="text-xs text-slate-400 mt-0.5">There are currently no other people in this meeting.</p>
                            </div>
                        ) : (
                            liveParticipants
                                .filter((p) => p.user_id !== userId)
                                .map((participant) => {
                                    const initial = (participant.name || "P").trim().charAt(0).toUpperCase();
                                    return (
                                        <div
                                            key={participant.user_id}
                                            className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/70 transition-all"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold text-xs flex items-center justify-center shrink-0 border border-indigo-200/60">
                                                    {initial}
                                                </div>
                                                <div className="min-w-0">
                                                    <span className="text-sm font-semibold text-slate-800 block truncate">
                                                        {participant.name || "Participant"}
                                                    </span>
                                                    <span className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-medium">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                                        In meeting
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        handleKickParticipant?.(participant.user_id, participant.name);
                                                        setIsKickDialogOpen(false);
                                                    }}
                                                    className="px-3.5 py-1.5 rounded-full bg-[#ff3b30] hover:bg-[#ff453a] active:scale-95 text-white text-xs font-semibold tracking-[-0.22px] transition-all cursor-pointer shadow-xs"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })
                        )}
                    </div>

                    <div className="mt-2 pt-3 border-t border-slate-100 flex justify-end">
                        <button
                            type="button"
                            onClick={() => setIsKickDialogOpen(false)}
                            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer transition-all"
                        >
                            Cancel
                        </button>
                    </div>
                </DialogContent>
            </Dialog>
        </footer>
    );
};

export default Footer;
