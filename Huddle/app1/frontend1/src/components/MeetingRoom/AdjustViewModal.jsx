import React, { useState, useEffect } from "react";
import { X, Sparkles, LayoutGrid } from "lucide-react";
import { toast } from "react-hot-toast";

export const AdjustViewModal = ({
    isOpen,
    onClose,
    layoutMode = "auto",
    setLayoutMode,
    maxTiles = 8,
    setMaxTiles,
    hideNonVideo = false,
    setHideNonVideo,
}) => {
    // Local staged state so changes are applied explicitly on clicking "Apply"
    const [tempLayoutMode, setTempLayoutMode] = useState(layoutMode);
    const [tempMaxTiles, setTempMaxTiles] = useState(maxTiles);
    const [tempHideNonVideo, setTempHideNonVideo] = useState(hideNonVideo);

    useEffect(() => {
        if (isOpen) {
            setTempLayoutMode(layoutMode);
            setTempMaxTiles(maxTiles);
            setTempHideNonVideo(hideNonVideo);
        }
    }, [isOpen, layoutMode, maxTiles, hideNonVideo]);

    if (!isOpen) return null;

    const options = [
        {
            id: "auto",
            title: "Auto (dynamic)",
            sparkle: true,
            icon: (
                <div className="w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex gap-0.5 items-center justify-center">
                    <div className="w-2.5 h-7 rounded-xs bg-[#d2d2d7]" />
                    <div className="w-2.5 h-7 rounded-xs bg-[#d2d2d7]" />
                    <div className="w-2.5 h-7 rounded-xs bg-[#d2d2d7]" />
                    <div className="w-2.5 h-7 rounded-xs bg-[#d2d2d7]" />
                </div>
            ),
        },
        {
            id: "tiled",
            title: "Tiled",
            sparkle: false,
            icon: (
                <div className="w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 grid grid-cols-4 grid-rows-2 gap-0.5 items-center justify-center">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="w-full h-full rounded-xs bg-[#d2d2d7]" />
                    ))}
                </div>
            ),
        },
        {
            id: "spotlight",
            title: "Spotlight",
            sparkle: false,
            icon: (
                <div className="w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex items-center justify-center">
                    <div className="w-full h-full rounded-xs bg-[#d2d2d7]" />
                </div>
            ),
        },
        {
            id: "sidebar",
            title: "Sidebar",
            sparkle: false,
            icon: (
                <div className="w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex gap-1 items-center justify-center">
                    <div className="flex-1 h-full rounded-xs bg-[#d2d2d7]" />
                    <div className="w-2 h-full flex flex-col gap-0.5">
                        <div className="w-full h-1.5 rounded-xs bg-[#d2d2d7]" />
                        <div className="w-full h-1.5 rounded-xs bg-[#d2d2d7]" />
                        <div className="w-full h-1.5 rounded-xs bg-[#d2d2d7]" />
                    </div>
                </div>
            ),
        },
    ];

    const sliderSteps = [6, 8, 16, 30, 49];

    const handleApply = () => {
        setLayoutMode(tempLayoutMode);
        setMaxTiles(tempMaxTiles);
        setHideNonVideo(tempHideNonVideo);
        toast.success("View layout applied", { id: "view-layout-toast" });
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-[8px] p-4 animate-fade-in"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-[24px] border border-[#e0e0e0] shadow-[0_20px_60px_rgba(0,0,0,0.18)] max-w-sm w-full p-6 relative select-none animate-scale-in"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-start justify-between mb-1">
                    <div>
                        <h2 className="text-[19px] font-semibold text-[#1d1d1f] tracking-[-0.37px]">
                            Adjust view
                        </h2>
                        <p className="text-xs text-[#7a7a7a] mt-0.5 tracking-[-0.12px]">
                            Selection is saved for future meetings
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-7 h-7 rounded-full border border-[#e0e0e0] hover:bg-[#f5f5f7] text-[#1d1d1f] flex items-center justify-center transition-all active:scale-95 cursor-pointer text-sm"
                        aria-label="Close"
                    >
                        <X size={15} />
                    </button>
                </div>

                {/* Radio List */}
                <div className="space-y-3 mt-5">
                    {options.map((opt) => {
                        const isSelected = tempLayoutMode === opt.id;
                        return (
                            <label
                                key={opt.id}
                                onClick={() => setTempLayoutMode(opt.id)}
                                className={`flex items-center justify-between p-2.5 rounded-[16px] cursor-pointer transition-all border ${
                                    isSelected
                                        ? "border-[#0066cc]/40 bg-[#0066cc]/5 shadow-xs"
                                        : "border-transparent hover:bg-[#f5f5f7]"
                                }`}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                                            isSelected
                                                ? "border-[#0066cc]"
                                                : "border-[#cccccc] bg-white"
                                        }`}
                                    >
                                        {isSelected && (
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#0066cc]" />
                                        )}
                                    </div>
                                    <span className="text-sm font-medium text-[#1d1d1f] tracking-[-0.22px] flex items-center gap-1">
                                        {opt.title}
                                        {opt.sparkle && (
                                            <span className="text-xs text-[#0066cc]">✦</span>
                                        )}
                                    </span>
                                </div>

                                <div className="shrink-0">{opt.icon}</div>
                            </label>
                        );
                    })}
                </div>

                {/* Tiles Slider */}
                <div className="mt-6 pt-5 border-t border-[#e0e0e0]">
                    <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-semibold text-[#1d1d1f] tracking-[-0.22px]">
                            Tiles
                        </span>
                        <span className="text-xs font-semibold text-[#0066cc] bg-[#0066cc]/10 px-2 py-0.5 rounded-full">
                            {tempMaxTiles} tiles
                        </span>
                    </div>
                    <p className="text-[11px] text-[#7a7a7a] tracking-[-0.12px] mb-3">
                        Maximum tiles to display, depending on window size.
                    </p>

                    <div className="flex items-center gap-3">
                        <LayoutGrid size={16} className="text-[#7a7a7a]" />
                        <input
                            type="range"
                            min="0"
                            max={sliderSteps.length - 1}
                            value={sliderSteps.indexOf(tempMaxTiles) !== -1 ? sliderSteps.indexOf(tempMaxTiles) : 2}
                            onChange={(e) => {
                                const idx = parseInt(e.target.value, 10);
                                setTempMaxTiles(sliderSteps[idx]);
                            }}
                            className="w-full accent-[#0066cc] cursor-pointer"
                        />
                        <LayoutGrid size={20} className="text-[#1d1d1f]" />
                    </div>
                </div>

                {/* Hide Tiles without Video Toggle */}
                <div className="mt-5 pt-4 border-t border-[#e0e0e0] flex items-center justify-between">
                    <span className="text-sm font-medium text-[#1d1d1f] tracking-[-0.22px]">
                        Hide tiles without video
                    </span>
                    <button
                        type="button"
                        onClick={() => setTempHideNonVideo(!tempHideNonVideo)}
                        className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                            tempHideNonVideo ? "bg-[#0066cc]" : "bg-[#d2d2d7]"
                        }`}
                    >
                        <div
                            className={`w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform absolute top-0.5 ${
                                tempHideNonVideo ? "translate-x-5" : "translate-x-0.5"
                            }`}
                        />
                    </button>
                </div>

                {/* Action Buttons: Cancel & Apply */}
                <div className="mt-6 pt-4 border-t border-[#e0e0e0] flex items-center justify-end gap-2.5">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-1.5 rounded-full border border-[#e0e0e0] hover:bg-[#f5f5f7] text-[#1d1d1f] font-medium text-xs sm:text-sm transition-all active:scale-95 cursor-pointer"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={handleApply}
                        className="px-5 py-1.5 rounded-full bg-[#0066cc] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer shadow-xs hover:shadow-sm"
                    >
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdjustViewModal;
