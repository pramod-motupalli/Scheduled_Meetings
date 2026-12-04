import { useMemo, useState, useEffect, useRef } from "react";
import { X, MicOff, Pin, PinOff, Presentation, Users, Hand } from "lucide-react";
import { ParticipantVideo } from "./VideoStage.jsx";

// Theme generator for participant avatar circles when video is off
const getAvatarTheme = (index) => {
    const themes = [
        "bg-emerald-50 text-emerald-700 border-emerald-200",
        "bg-pink-50 text-pink-700 border-pink-200",
        "bg-blue-50 text-blue-700 border-blue-200",
        "bg-purple-50 text-purple-700 border-purple-200",
        "bg-amber-50 text-amber-700 border-amber-200",
        "bg-teal-50 text-teal-700 border-teal-200",
    ];
    return themes[index % themes.length];
};

const getInitials = (name) => {
    if (!name) return "U";
    const clean = name.replace(" (You)", "").trim();
    const parts = clean.split(/\s+/);
    if (parts.length > 1) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.substring(0, Math.min(2, clean.length)).toUpperCase();
};

export const ScreenShareModule = ({
    userId,
    displayName,
    isMicOn,
    isVideoOn,
    localVideoRef,
    isLocalScreenSharing,
    isAnotherUserSharing,
    screenSharer,
    screenStream,
    stopSharing,
    liveParticipants = [],
    simulatedBots = [],
    remoteStreams = [],
    remoteMicStates = {},
    remoteVideoStates = {},
    roomPeers = {},
    activeSpeakers = [],
    isAdmin = false,
    onMuteParticipant,
    onLowerHand,
    handRaisedUsers = {},
    pinnedId,
    onPinParticipant,
    onUnpin,
}) => {
    const isScreenSharing = isLocalScreenSharing || isAnotherUserSharing;
    const [isPresentationPinned, setIsPresentationPinned] = useState(true);
    const [showFilmstrip, setShowFilmstrip] = useState(true);

    const stageRef = useRef(null);
    const [stageSize, setStageSize] = useState({
        width: typeof window !== "undefined" ? window.innerWidth : 1200,
        height: typeof window !== "undefined" ? window.innerHeight - 140 : 600,
    });

    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                const { width, height } = entry.contentRect;
                if (width > 50 && height > 50) {
                    setStageSize({ width, height });
                }
            }
        });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    // Track previous sharer to auto-pin when screen sharing starts
    const [pinnedSharerKey, setPinnedSharerKey] = useState(null);
    const currentSharerKey = isScreenSharing ? (screenSharer?.user_id || "local") : null;
    if (currentSharerKey && currentSharerKey !== pinnedSharerKey) {
        setPinnedSharerKey(currentSharerKey);
        setIsPresentationPinned(true);
    } else if (!currentSharerKey && pinnedSharerKey !== null) {
        setPinnedSharerKey(null);
    }

    const getSharerLabel = () => {
        if (!screenSharer) return "";
        return screenSharer.name || "Someone";
    };

    // Combine local user, remote users, and simulated bots into filmstrip
    const filmstripParticipants = useMemo(() => {
        const seenUserIds = new Set();
        const list = [];

        // 1. You
        list.push({
            id: "local-user",
            realUserId: userId,
            name: `${displayName || "User"} (You)`,
            isLocal: true,
            stream: null,
            micOn: isMicOn,
            videoOn: isVideoOn,
        });
        seenUserIds.add(userId);

        // 2. Remote LiveKit Participants
        (liveParticipants || []).forEach((p) => {
            if (seenUserIds.has(p.user_id)) return;
            seenUserIds.add(p.user_id);

            const rStream = remoteStreams.find(
                (r) =>
                    r.peerId === p.user_id ||
                    roomPeers[r.peerId]?.user_id === p.user_id,
            );
            const cleanName = p.name
                ? p.name.replace(/_[a-zA-Z0-9]{5}$/, "")
                : "Remote User";

            list.push({
                id: `remote-${p.user_id}`,
                realUserId: p.user_id,
                name: cleanName,
                isLocal: false,
                stream: rStream ? rStream.stream : null,
                micOn:
                    remoteMicStates[p.user_id] !== undefined
                        ? remoteMicStates[p.user_id]
                        : (p.mic_on !== undefined ? p.mic_on : false),
                videoOn:
                    remoteVideoStates[p.user_id] !== undefined
                        ? remoteVideoStates[p.user_id]
                        : (p.video_on !== undefined ? p.video_on : false),
            });
        });

        // 3. Simulated Bots
        (simulatedBots || []).forEach((bot) => {
            if (seenUserIds.has(bot.user_id)) return;
            seenUserIds.add(bot.user_id);

            list.push({
                id: `bot-${bot.user_id}`,
                realUserId: bot.user_id,
                name: bot.name,
                isLocal: false,
                stream: null,
                micOn: bot.mic_on !== undefined ? bot.mic_on : true,
                videoOn: false,
            });
        });

        return list;
    }, [
        userId,
        displayName,
        isMicOn,
        isVideoOn,
        liveParticipants,
        simulatedBots,
        remoteStreams,
        remoteMicStates,
        remoteVideoStates,
        roomPeers,
    ]);

    // Unpinned grid calculations (zero-cut, no scrolling)
    const totalItems = 1 + filmstripParticipants.length;

    const { unpinnedCols, unpinnedCardWidth, unpinnedCardHeight, unpinnedGap } = useMemo(() => {
        let targetCols;
        let targetRows;

        if (totalItems <= 1) { targetCols = 1; targetRows = 1; }
        else if (totalItems === 2) { targetCols = 2; targetRows = 1; }
        else if (totalItems === 3) { targetCols = 3; targetRows = 1; }
        else if (totalItems <= 4) { targetCols = 2; targetRows = 2; }
        else if (totalItems <= 6) { targetCols = 3; targetRows = 2; }
        else if (totalItems <= 8) { targetCols = 4; targetRows = 2; }
        else if (totalItems <= 10) { targetCols = 5; targetRows = 2; }
        else if (totalItems <= 12) { targetCols = 6; targetRows = 2; }
        else if (totalItems <= 15) { targetCols = 5; targetRows = 3; }
        else if (totalItems <= 18) { targetCols = 6; targetRows = 3; }
        else { targetCols = 6; targetRows = Math.ceil(totalItems / 6); }

        const g = totalItems > 8 ? 10 : 14;
        const availW = Math.max(100, stageSize.width - 48 - (targetCols - 1) * g);
        const availH = Math.max(100, stageSize.height - 40 - (targetRows - 1) * g);
        const aspect = 1.6;

        const maxW = availW / targetCols;
        const maxH = availH / targetRows;

        let w, h;
        if (maxW / aspect <= maxH) {
            w = Math.floor(maxW);
            h = Math.floor(w / aspect);
        } else {
            h = Math.floor(maxH);
            w = Math.floor(h * aspect);
        }

        return {
            unpinnedCols: targetCols,
            unpinnedCardWidth: Math.max(80, w),
            unpinnedCardHeight: Math.max(60, h),
            unpinnedGap: g,
        };
    }, [totalItems, stageSize]);

    if (!isScreenSharing) return null;

    return (
        <div className="absolute inset-0 bg-[#f5f5f7] flex flex-col md:flex-row z-[40] overflow-hidden select-none">
            {/* ============================================================== */}
            {/* MODE 1: PRESENTATION PINNED TO ENTIRE SCREEN                   */}
            {/* ============================================================== */}
            {isPresentationPinned ? (
                <>
                    {/* ENTIRE SCREEN PRESENTATION STAGE (LEFT / CENTER) */}
                    <main className="flex-1 h-full relative flex flex-col items-center justify-center p-2 sm:p-3 min-w-0 min-h-0 bg-[#f5f5f7] overflow-hidden order-1">
                        {/* Top Floating Action Pill */}
                        <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-5 sm:right-5 z-40 flex items-center justify-between gap-2 pointer-events-none">
                            <div className="flex items-center gap-2 bg-white/90 backdrop-blur-[20px] text-[#1d1d1f] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm border border-[#e0e0e0] pointer-events-auto tracking-[-0.12px]">
                                <Presentation size={14} className="text-[#0066cc] animate-pulse" />
                                <span className="truncate max-w-[140px] sm:max-w-xs">
                                    {isLocalScreenSharing
                                        ? "You are presenting screen"
                                        : `${getSharerLabel()} is presenting`}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 pointer-events-auto">
                                {/* Toggle Filmstrip Button */}
                                <button
                                    type="button"
                                    onClick={() => setShowFilmstrip(!showFilmstrip)}
                                    className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#1d1d1f] bg-white/90 hover:bg-white border border-[#e0e0e0] shadow-xs backdrop-blur-[20px] active:scale-95 transition-all cursor-pointer"
                                    title={showFilmstrip ? "Hide sidebar" : "Show sidebar"}
                                >
                                    <Users size={12} />
                                    <span>{showFilmstrip ? "Hide People" : "Show People"}</span>
                                </button>

                                {/* Unpin from entire screen */}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsPresentationPinned(false);
                                    }}
                                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer backdrop-blur-[20px] bg-[#0066cc] text-white hover:bg-[#0071e3] border border-[#0066cc]"
                                    title="Unpin presentation"
                                >
                                    <PinOff size={13} />
                                    <span>Unpin</span>
                                </button>

                                {/* Stop Sharing Button (Local Presenter) */}
                                {isLocalScreenSharing && (
                                    <button
                                        type="button"
                                        onClick={stopSharing}
                                        className="flex items-center gap-1.5 bg-[#ff3b30] hover:bg-[#ff453a] text-white px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer border border-[#ff3b30]/40 tracking-[-0.22px]"
                                    >
                                        <X size={13} />
                                        <span>Stop</span>
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Presentation Video Surface (Entire Screen) */}
                        <div className="w-full h-full flex items-center justify-center relative rounded-[20px] overflow-hidden bg-black border border-[#e0e0e0] shadow-sm">
                            {isLocalScreenSharing ? (
                                <div className="flex flex-col items-center justify-center p-6 text-center max-w-md bg-white rounded-[20px] border border-[#e0e0e0] shadow-sm m-4">
                                    <div className="w-14 h-14 rounded-2xl bg-[#0066cc]/10 border border-[#0066cc]/20 flex items-center justify-center text-[#0066cc] mb-3">
                                        <Presentation size={28} />
                                    </div>
                                    <h2 className="text-lg sm:text-xl font-semibold text-[#1d1d1f] tracking-[-0.37px] mb-1.5">
                                        You are presenting to everyone
                                    </h2>
                                    <p className="text-xs sm:text-sm text-[#7a7a7a] tracking-[-0.12px] leading-relaxed">
                                        Your screen is being shared live with all meeting attendees.
                                    </p>
                                </div>
                            ) : (
                                <video
                                    autoPlay
                                    playsInline
                                    ref={(el) => {
                                        if (el && screenStream && el.srcObject !== screenStream) {
                                            el.srcObject = screenStream;
                                            el.play().catch(() => {});
                                        }
                                    }}
                                    className="w-full h-full object-contain bg-black"
                                />
                            )}
                        </div>
                    </main>

                    {/* Collapsible Right Sidebar Filmstrip */}
                    {showFilmstrip && (
                        <aside
                            aria-label="Participants in meeting"
                            className="w-full md:w-56 lg:w-64 xl:w-72 h-32 md:h-full shrink-0 flex flex-row md:flex-col p-2.5 sm:p-3 gap-2.5 sm:gap-3 overflow-x-auto md:overflow-y-auto border-t md:border-t-0 md:border-l border-[#e0e0e0] bg-white/90 backdrop-blur-[20px] z-30 order-2"
                        >
                            <div className="hidden md:flex items-center justify-between px-1 pb-2 border-b border-[#e0e0e0] shrink-0">
                                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1d1d1f] tracking-[-0.22px]">
                                    <Users size={14} className="text-[#0066cc]" />
                                    <span>People ({filmstripParticipants.length})</span>
                                </div>
                                <span className="text-[11px] text-[#7a7a7a] font-normal tracking-[-0.12px]">Scroll to view</span>
                            </div>

                            {filmstripParticipants.map((member, index) => {
                                const hasVideo = member.isLocal
                                    ? isVideoOn
                                    : !!member.stream && member.videoOn !== false;
                                const isSpeaking = activeSpeakers.includes(member.realUserId);
                                const isPinned = pinnedId === member.realUserId || pinnedId === member.id;

                                return (
                                    <div
                                        key={`${member.id}-${index}`}
                                        className={`relative rounded-[16px] overflow-hidden bg-white border transition-all duration-200 shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.05)] group ${
                                            isSpeaking
                                                ? "ring-2 ring-[#0066cc] border-transparent scale-[1.01]"
                                                : "border-[#e0e0e0] hover:border-[#cccccc]"
                                        } w-36 h-full md:w-full md:h-auto md:aspect-video flex items-center justify-center`}
                                    >
                                        {hasVideo ? (
                                            <ParticipantVideo
                                                isLocal={member.isLocal}
                                                localVideoRef={localVideoRef}
                                                stream={member.stream}
                                                isVideoOn={hasVideo}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-[#fafafc] flex items-center justify-center">
                                                <div
                                                    className={`w-11 h-11 md:w-13 md:h-13 rounded-full flex items-center justify-center font-semibold text-sm md:text-base shadow-xs border ${getAvatarTheme(
                                                        index,
                                                    )}`}
                                                >
                                                    <span className="tracking-[-0.28px]">{getInitials(member.name)}</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
                                            <span className="text-[11px] font-medium text-white bg-[#1d1d1f]/75 backdrop-blur-[16px] px-2 py-0.5 rounded-full truncate max-w-[110px] md:max-w-[130px] shadow-xs tracking-[-0.12px]">
                                                {member.name}
                                            </span>
                                            {!member.micOn && (
                                                <span className="w-5 h-5 rounded-full bg-[#ff3b30] text-white flex items-center justify-center shadow-xs">
                                                    <MicOff size={10} />
                                                </span>
                                            )}
                                        </div>

                                        <div className="absolute top-2 right-2 z-20 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (isPinned) {
                                                        onUnpin?.();
                                                    } else {
                                                        onPinParticipant?.(member.realUserId, "self");
                                                    }
                                                }}
                                                className={`w-6 h-6 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-xs ${
                                                    isPinned
                                                        ? "bg-[#0066cc] text-white"
                                                        : "bg-white/95 hover:bg-white text-[#1d1d1f] border border-[#e0e0e0]"
                                                }`}
                                                title={isPinned ? "Unpin participant" : "Pin to desk"}
                                            >
                                                <Pin size={11} className={isPinned ? "rotate-45" : ""} />
                                            </button>

                                            {isAdmin && !member.isLocal && handRaisedUsers?.[member.realUserId] && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onLowerHand?.(member.realUserId, member.name)
                                                    }
                                                    className="w-6 h-6 rounded-full bg-[#ff9500] hover:bg-[#e68600] text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-xs"
                                                    title={`Lower ${member.name}'s hand`}
                                                >
                                                    <Hand size={11} />
                                                </button>
                                            )}

                                            {isAdmin && !member.isLocal && member.micOn && (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        onMuteParticipant?.(member.realUserId, member.name)
                                                    }
                                                    className="w-6 h-6 rounded-full bg-[#ff3b30] hover:bg-[#ff453a] text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-xs"
                                                    title={`Mute ${member.name}`}
                                                >
                                                    <MicOff size={11} />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </aside>
                    )}
                </>
            ) : (
                /* ============================================================== */
                /* MODE 2: UNPINNED PARTICIPANTS GRID + SCREEN TILE (NO SCROLLING) */
                /* ============================================================== */
                <main className="flex-1 h-full relative flex flex-col items-center justify-center p-2.5 sm:p-4 min-w-0 min-h-0 bg-[#f5f5f7] overflow-hidden">
                    {/* Top Floating Banner: Unpinned Status */}
                    <div className="shrink-0 mb-2 flex items-center justify-between w-full max-w-5xl px-2 z-40">
                        <div className="flex items-center gap-2 bg-white/90 backdrop-blur-[20px] text-[#1d1d1f] px-3.5 py-1.5 rounded-full text-xs font-medium shadow-sm border border-[#e0e0e0]">
                            <Presentation size={14} className="text-[#0066cc]" />
                            <span>Presentation unpinned • Viewing all participants</span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIsPresentationPinned(true)}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer bg-[#0066cc] hover:bg-[#0071e3] text-white border border-[#0066cc]"
                        >
                            <Pin size={12} />
                            <span>Pin to entire screen</span>
                        </button>
                    </div>

                    {/* Unpinned Zero-Cut Grid Container */}
                    <div
                        ref={stageRef}
                        className="flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden"
                    >
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: `repeat(${unpinnedCols}, ${unpinnedCardWidth}px)`,
                                gap: `${unpinnedGap}px`,
                                justifyContent: "center",
                                alignContent: "center",
                            }}
                            className="transition-all duration-300"
                        >
                            {/* Card 1: The Presentation Tile */}
                            <div
                                style={{
                                    width: `${unpinnedCardWidth}px`,
                                    height: `${unpinnedCardHeight}px`,
                                }}
                                className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-black border-2 border-[#0066cc] shadow-md flex items-center justify-center group"
                            >
                                {isLocalScreenSharing ? (
                                    <div className="flex flex-col items-center justify-center text-center p-3">
                                        <Presentation size={24} className="text-[#0066cc] mb-1" />
                                        <p className="text-xs text-white font-medium">Your Presentation</p>
                                    </div>
                                ) : (
                                    <video
                                        autoPlay
                                        playsInline
                                        ref={(el) => {
                                            if (el && screenStream && el.srcObject !== screenStream) {
                                                el.srcObject = screenStream;
                                                el.play().catch(() => {});
                                            }
                                        }}
                                        className="w-full h-full object-contain bg-black"
                                    />
                                )}

                                {/* Name pill */}
                                <div className="absolute bottom-2 left-2 z-20 pointer-events-none">
                                    <span className="text-[11px] font-medium text-white bg-[#0066cc]/90 px-2 py-0.5 rounded-full shadow-xs">
                                        🖥️ Screen Share
                                    </span>
                                </div>

                                {/* Pin to Entire Screen Button on Card */}
                                <div className="absolute top-2 right-2 z-20 flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => setIsPresentationPinned(true)}
                                        className="px-2.5 py-1 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11px] font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all cursor-pointer"
                                        title="Pin to entire screen"
                                    >
                                        <Pin size={11} />
                                        <span>Pin</span>
                                    </button>
                                </div>
                            </div>

                            {/* Cards 2..N: All Participants */}
                            {filmstripParticipants.map((member, index) => {
                                const hasVideo = member.isLocal
                                    ? isVideoOn
                                    : !!member.stream && member.videoOn !== false;
                                const isSpeaking = activeSpeakers.includes(member.realUserId);

                                return (
                                    <div
                                        key={`unpinned-${member.id}-${index}`}
                                        style={{
                                            width: `${unpinnedCardWidth}px`,
                                            height: `${unpinnedCardHeight}px`,
                                        }}
                                        className={`relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-all duration-200 flex items-center justify-center group ${
                                            isSpeaking
                                                ? "ring-2 ring-[#0066cc] border-transparent scale-[1.01] z-10"
                                                : "border border-[#e0e0e0] hover:border-[#cccccc]"
                                        }`}
                                    >
                                        {hasVideo ? (
                                            <ParticipantVideo
                                                isLocal={member.isLocal}
                                                localVideoRef={localVideoRef}
                                                stream={member.stream}
                                                isVideoOn={hasVideo}
                                            />
                                        ) : (
                                            <div className="absolute inset-0 bg-[#fafafc] flex items-center justify-center">
                                                <div
                                                    className={`w-11 h-11 md:w-13 md:h-13 rounded-full flex items-center justify-center font-semibold text-sm md:text-base shadow-xs border ${getAvatarTheme(
                                                        index,
                                                    )}`}
                                                >
                                                    <span className="tracking-[-0.28px]">{getInitials(member.name)}</span>
                                                </div>
                                            </div>
                                        )}

                                        <div className="absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none">
                                            <span className="text-[11px] font-medium text-white bg-[#1d1d1f]/75 backdrop-blur-[16px] px-2 py-0.5 rounded-full truncate max-w-[110px] shadow-xs tracking-[-0.12px]">
                                                {member.name}
                                            </span>
                                            {!member.micOn && (
                                                <span className="w-5 h-5 rounded-full bg-[#ff3b30] text-white flex items-center justify-center shadow-xs">
                                                    <MicOff size={10} />
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </main>
            )}
        </div>
    );
};

export default ScreenShareModule;
