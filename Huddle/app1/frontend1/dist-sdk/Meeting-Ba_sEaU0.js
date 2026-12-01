import { A as e, C as t, N as n, O as r, S as i, T as a, f as o, k as s, m as c, u as l, w as ee } from "./button-CYWPG_PQ.js";
import { A as u, B as te, E as d, H as f, P as p, T as m, U as h, V as g, i as ne, j as _, l as re, n as v, r as ie, t as ae } from "./Sidebar-D63Zmwv_.js";
var oe = o("pin-off", [
	["path", {
		d: "M12 17v5",
		key: "bb1du9"
	}],
	["path", {
		d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89",
		key: "znwnzq"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11",
		key: "c9qhm2"
	}]
]), y = /* @__PURE__ */ n(e(), 1), b = a(), se = (e, t) => s.post("/api/meetings/start-screen-share/", {
	meeting_link: e,
	user_id: t
}), ce = (e, t) => s.post("/api/meetings/stop-screen-share/", {
	meeting_link: e,
	user_id: t
}), le = (e) => {
	let t = [
		"bg-emerald-50 text-emerald-700 border-emerald-200",
		"bg-pink-50 text-pink-700 border-pink-200",
		"bg-blue-50 text-blue-700 border-blue-200",
		"bg-purple-50 text-purple-700 border-purple-200",
		"bg-amber-50 text-amber-700 border-amber-200",
		"bg-teal-50 text-teal-700 border-teal-200"
	];
	return t[e % t.length];
}, ue = (e) => {
	if (!e) return "U";
	let t = e.replace(" (You)", "").trim(), n = t.split(/\s+/);
	return n.length > 1 ? (n[0][0] + n[1][0]).toUpperCase() : t.substring(0, Math.min(2, t.length)).toUpperCase();
}, de = ({ userId: e, displayName: t, isMicOn: n, isVideoOn: r, localVideoRef: i, isLocalScreenSharing: a, isAnotherUserSharing: o, screenSharer: s, screenStream: c, stopSharing: ee, liveParticipants: te = [], simulatedBots: f = [], remoteStreams: p = [], remoteMicStates: h = {}, remoteVideoStates: g = {}, roomPeers: ne = {}, activeSpeakers: re = [], isAdmin: ie = !1, onMuteParticipant: ae, pinnedId: se, onPinParticipant: ce, onUnpin: de }) => {
	let fe = a || o, [pe, x] = (0, y.useState)(!0), [S, me] = (0, y.useState)(!0), C = (0, y.useRef)(null), [w, he] = (0, y.useState)({
		width: typeof window < "u" ? window.innerWidth : 1200,
		height: typeof window < "u" ? window.innerHeight - 140 : 600
	});
	(0, y.useEffect)(() => {
		let e = C.current;
		if (!e) return;
		let t = new ResizeObserver((e) => {
			for (let t of e) {
				let { width: e, height: n } = t.contentRect;
				e > 50 && n > 50 && he({
					width: e,
					height: n
				});
			}
		});
		return t.observe(e), () => t.disconnect();
	}, []);
	let [T, ge] = (0, y.useState)(null), E = fe ? s?.user_id || "local" : null;
	E && E !== T ? (ge(E), x(!0)) : !E && T !== null && ge(null);
	let _e = () => s ? s.name || "Someone" : "", D = (0, y.useMemo)(() => {
		let i = /* @__PURE__ */ new Set(), a = [];
		return a.push({
			id: "local-user",
			realUserId: e,
			name: `${t || "User"} (You)`,
			isLocal: !0,
			stream: null,
			micOn: n,
			videoOn: r
		}), i.add(e), (te || []).forEach((e) => {
			if (i.has(e.user_id)) return;
			i.add(e.user_id);
			let t = p.find((t) => t.peerId === e.user_id || ne[t.peerId]?.user_id === e.user_id), n = e.name ? e.name.replace(/_[a-zA-Z0-9]{5}$/, "") : "Remote User";
			a.push({
				id: `remote-${e.user_id}`,
				realUserId: e.user_id,
				name: n,
				isLocal: !1,
				stream: t ? t.stream : null,
				micOn: h[e.user_id] === void 0 ? e.mic_on === void 0 ? !1 : e.mic_on : h[e.user_id],
				videoOn: g[e.user_id] === void 0 ? e.video_on === void 0 ? !1 : e.video_on : g[e.user_id]
			});
		}), (f || []).forEach((e) => {
			i.has(e.user_id) || (i.add(e.user_id), a.push({
				id: `bot-${e.user_id}`,
				realUserId: e.user_id,
				name: e.name,
				isLocal: !1,
				stream: null,
				micOn: e.mic_on === void 0 ? !0 : e.mic_on,
				videoOn: !1
			}));
		}), a;
	}, [
		e,
		t,
		n,
		r,
		te,
		f,
		p,
		h,
		g,
		ne
	]), O = 1 + D.length, { unpinnedCols: k, unpinnedCardWidth: A, unpinnedCardHeight: j, unpinnedGap: M } = (0, y.useMemo)(() => {
		let e, t;
		O <= 1 ? (e = 1, t = 1) : O === 2 ? (e = 2, t = 1) : O === 3 ? (e = 3, t = 1) : O <= 4 ? (e = 2, t = 2) : O <= 6 ? (e = 3, t = 2) : O <= 8 ? (e = 4, t = 2) : O <= 10 ? (e = 5, t = 2) : O <= 12 ? (e = 6, t = 2) : O <= 15 ? (e = 5, t = 3) : O <= 18 ? (e = 6, t = 3) : (e = 6, t = Math.ceil(O / 6));
		let n = O > 8 ? 10 : 14, r = Math.max(100, w.width - 48 - (e - 1) * n), i = Math.max(100, w.height - 40 - (t - 1) * n), a = 1.6, o = r / e, s = i / t, c, l;
		return o / a <= s ? (c = Math.floor(o), l = Math.floor(c / a)) : (l = Math.floor(s), c = Math.floor(l * a)), {
			unpinnedCols: e,
			unpinnedCardWidth: Math.max(80, c),
			unpinnedCardHeight: Math.max(60, l),
			unpinnedGap: n
		};
	}, [O, w]);
	return fe ? /* @__PURE__ */ (0, b.jsx)("div", {
		className: "absolute inset-0 bg-[#f5f5f7] flex flex-col md:flex-row z-[40] overflow-hidden select-none",
		children: pe ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsxs)("main", {
			className: "flex-1 h-full relative flex flex-col items-center justify-center p-2 sm:p-3 min-w-0 min-h-0 bg-[#f5f5f7] overflow-hidden order-1",
			children: [/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "absolute top-3 left-3 right-3 sm:top-4 sm:left-5 sm:right-5 z-40 flex items-center justify-between gap-2 pointer-events-none",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex items-center gap-2 bg-white/90 backdrop-blur-[20px] text-[#1d1d1f] px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-sm border border-[#e0e0e0] pointer-events-auto tracking-[-0.12px]",
					children: [/* @__PURE__ */ (0, b.jsx)(u, {
						size: 14,
						className: "text-[#0066cc] animate-pulse"
					}), /* @__PURE__ */ (0, b.jsx)("span", {
						className: "truncate max-w-[140px] sm:max-w-xs",
						children: a ? "You are presenting screen" : `${_e()} is presenting`
					})]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex items-center gap-2 pointer-events-auto",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							onClick: () => me(!S),
							className: "hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#1d1d1f] bg-white/90 hover:bg-white border border-[#e0e0e0] shadow-xs backdrop-blur-[20px] active:scale-95 transition-all cursor-pointer",
							title: S ? "Hide sidebar" : "Show sidebar",
							children: [/* @__PURE__ */ (0, b.jsx)(d, { size: 12 }), /* @__PURE__ */ (0, b.jsx)("span", { children: S ? "Hide People" : "Show People" })]
						}),
						/* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							onClick: () => {
								x(!1);
							},
							className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer backdrop-blur-[20px] bg-[#0066cc] text-white hover:bg-[#0071e3] border border-[#0066cc]",
							title: "Unpin presentation",
							children: [/* @__PURE__ */ (0, b.jsx)(oe, { size: 13 }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Unpin" })]
						}),
						a && /* @__PURE__ */ (0, b.jsxs)("button", {
							type: "button",
							onClick: ee,
							className: "flex items-center gap-1.5 bg-[#ff3b30] hover:bg-[#ff453a] text-white px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer border border-[#ff3b30]/40 tracking-[-0.22px]",
							children: [/* @__PURE__ */ (0, b.jsx)(m, { size: 13 }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Stop" })]
						})
					]
				})]
			}), /* @__PURE__ */ (0, b.jsx)("div", {
				className: "w-full h-full flex items-center justify-center relative rounded-[20px] overflow-hidden bg-black border border-[#e0e0e0] shadow-sm",
				children: a ? /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex flex-col items-center justify-center p-6 text-center max-w-md bg-white rounded-[20px] border border-[#e0e0e0] shadow-sm m-4",
					children: [
						/* @__PURE__ */ (0, b.jsx)("div", {
							className: "w-14 h-14 rounded-2xl bg-[#0066cc]/10 border border-[#0066cc]/20 flex items-center justify-center text-[#0066cc] mb-3",
							children: /* @__PURE__ */ (0, b.jsx)(u, { size: 28 })
						}),
						/* @__PURE__ */ (0, b.jsx)("h2", {
							className: "text-lg sm:text-xl font-semibold text-[#1d1d1f] tracking-[-0.37px] mb-1.5",
							children: "You are presenting to everyone"
						}),
						/* @__PURE__ */ (0, b.jsx)("p", {
							className: "text-xs sm:text-sm text-[#7a7a7a] tracking-[-0.12px] leading-relaxed",
							children: "Your screen is being shared live with all meeting attendees."
						})
					]
				}) : /* @__PURE__ */ (0, b.jsx)("video", {
					autoPlay: !0,
					playsInline: !0,
					ref: (e) => {
						e && c && e.srcObject !== c && (e.srcObject = c, e.play().catch(() => {}));
					},
					className: "w-full h-full object-contain bg-black"
				})
			})]
		}), S && /* @__PURE__ */ (0, b.jsxs)("aside", {
			"aria-label": "Participants in meeting",
			className: "w-full md:w-56 lg:w-64 xl:w-72 h-32 md:h-full shrink-0 flex flex-row md:flex-col p-2.5 sm:p-3 gap-2.5 sm:gap-3 overflow-x-auto md:overflow-y-auto border-t md:border-t-0 md:border-l border-[#e0e0e0] bg-white/90 backdrop-blur-[20px] z-30 order-2",
			children: [/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "hidden md:flex items-center justify-between px-1 pb-2 border-b border-[#e0e0e0] shrink-0",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex items-center gap-1.5 text-xs font-semibold text-[#1d1d1f] tracking-[-0.22px]",
					children: [/* @__PURE__ */ (0, b.jsx)(d, {
						size: 14,
						className: "text-[#0066cc]"
					}), /* @__PURE__ */ (0, b.jsxs)("span", { children: [
						"People (",
						D.length,
						")"
					] })]
				}), /* @__PURE__ */ (0, b.jsx)("span", {
					className: "text-[11px] text-[#7a7a7a] font-normal tracking-[-0.12px]",
					children: "Scroll to view"
				})]
			}), D.map((e, t) => {
				let n = e.isLocal ? r : !!e.stream && e.videoOn !== !1, a = re.includes(e.realUserId), o = se === e.realUserId || se === e.id;
				return /* @__PURE__ */ (0, b.jsxs)("div", {
					className: `relative rounded-[16px] overflow-hidden bg-white border transition-all duration-200 shrink-0 shadow-[0_1px_3px_rgba(0,0,0,0.05)] group ${a ? "ring-2 ring-[#0066cc] border-transparent scale-[1.01]" : "border-[#e0e0e0] hover:border-[#cccccc]"} w-36 h-full md:w-full md:h-auto md:aspect-video flex items-center justify-center`,
					children: [
						n ? /* @__PURE__ */ (0, b.jsx)(v, {
							isLocal: e.isLocal,
							localVideoRef: i,
							stream: e.stream,
							isVideoOn: n
						}) : /* @__PURE__ */ (0, b.jsx)("div", {
							className: "absolute inset-0 bg-[#fafafc] flex items-center justify-center",
							children: /* @__PURE__ */ (0, b.jsx)("div", {
								className: `w-11 h-11 md:w-13 md:h-13 rounded-full flex items-center justify-center font-semibold text-sm md:text-base shadow-xs border ${le(t)}`,
								children: /* @__PURE__ */ (0, b.jsx)("span", {
									className: "tracking-[-0.28px]",
									children: ue(e.name)
								})
							})
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none",
							children: [/* @__PURE__ */ (0, b.jsx)("span", {
								className: "text-[11px] font-medium text-white bg-[#1d1d1f]/75 backdrop-blur-[16px] px-2 py-0.5 rounded-full truncate max-w-[110px] md:max-w-[130px] shadow-xs tracking-[-0.12px]",
								children: e.name
							}), !e.micOn && /* @__PURE__ */ (0, b.jsx)("span", {
								className: "w-5 h-5 rounded-full bg-[#ff3b30] text-white flex items-center justify-center shadow-xs",
								children: /* @__PURE__ */ (0, b.jsx)(l, { size: 10 })
							})]
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "absolute top-2 right-2 z-20 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity",
							children: [/* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								onClick: () => {
									o ? de?.() : ce?.(e.realUserId, "self");
								},
								className: `w-6 h-6 rounded-full flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-xs ${o ? "bg-[#0066cc] text-white" : "bg-white/95 hover:bg-white text-[#1d1d1f] border border-[#e0e0e0]"}`,
								title: o ? "Unpin participant" : "Pin to desk",
								children: /* @__PURE__ */ (0, b.jsx)(_, {
									size: 11,
									className: o ? "rotate-45" : ""
								})
							}), ie && !e.isLocal && e.micOn && /* @__PURE__ */ (0, b.jsx)("button", {
								type: "button",
								onClick: () => ae?.(e.realUserId, e.name),
								className: "w-6 h-6 rounded-full bg-[#ff3b30] hover:bg-[#ff453a] text-white flex items-center justify-center transition-all active:scale-95 cursor-pointer shadow-xs",
								title: `Mute ${e.name}`,
								children: /* @__PURE__ */ (0, b.jsx)(l, { size: 11 })
							})]
						})
					]
				}, `${e.id}-${t}`);
			})]
		})] }) : /* @__PURE__ */ (0, b.jsxs)("main", {
			className: "flex-1 h-full relative flex flex-col items-center justify-center p-2.5 sm:p-4 min-w-0 min-h-0 bg-[#f5f5f7] overflow-hidden",
			children: [/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "shrink-0 mb-2 flex items-center justify-between w-full max-w-5xl px-2 z-40",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex items-center gap-2 bg-white/90 backdrop-blur-[20px] text-[#1d1d1f] px-3.5 py-1.5 rounded-full text-xs font-medium shadow-sm border border-[#e0e0e0]",
					children: [/* @__PURE__ */ (0, b.jsx)(u, {
						size: 14,
						className: "text-[#0066cc]"
					}), /* @__PURE__ */ (0, b.jsx)("span", { children: "Presentation unpinned • Viewing all participants" })]
				}), /* @__PURE__ */ (0, b.jsxs)("button", {
					type: "button",
					onClick: () => x(!0),
					className: "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-xs transition-all active:scale-95 cursor-pointer bg-[#0066cc] hover:bg-[#0071e3] text-white border border-[#0066cc]",
					children: [/* @__PURE__ */ (0, b.jsx)(_, { size: 12 }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Pin to entire screen" })]
				})]
			}), /* @__PURE__ */ (0, b.jsx)("div", {
				ref: C,
				className: "flex-1 min-h-0 w-full flex items-center justify-center overflow-hidden",
				children: /* @__PURE__ */ (0, b.jsxs)("div", {
					style: {
						display: "grid",
						gridTemplateColumns: `repeat(${k}, ${A}px)`,
						gap: `${M}px`,
						justifyContent: "center",
						alignContent: "center"
					},
					className: "transition-all duration-300",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", {
						style: {
							width: `${A}px`,
							height: `${j}px`
						},
						className: "relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-black border-2 border-[#0066cc] shadow-md flex items-center justify-center group",
						children: [
							a ? /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "flex flex-col items-center justify-center text-center p-3",
								children: [/* @__PURE__ */ (0, b.jsx)(u, {
									size: 24,
									className: "text-[#0066cc] mb-1"
								}), /* @__PURE__ */ (0, b.jsx)("p", {
									className: "text-xs text-white font-medium",
									children: "Your Presentation"
								})]
							}) : /* @__PURE__ */ (0, b.jsx)("video", {
								autoPlay: !0,
								playsInline: !0,
								ref: (e) => {
									e && c && e.srcObject !== c && (e.srcObject = c, e.play().catch(() => {}));
								},
								className: "w-full h-full object-contain bg-black"
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "absolute bottom-2 left-2 z-20 pointer-events-none",
								children: /* @__PURE__ */ (0, b.jsx)("span", {
									className: "text-[11px] font-medium text-white bg-[#0066cc]/90 px-2 py-0.5 rounded-full shadow-xs",
									children: "🖥️ Screen Share"
								})
							}),
							/* @__PURE__ */ (0, b.jsx)("div", {
								className: "absolute top-2 right-2 z-20 flex items-center gap-1",
								children: /* @__PURE__ */ (0, b.jsxs)("button", {
									type: "button",
									onClick: () => x(!0),
									className: "px-2.5 py-1 rounded-full bg-[#0066cc] hover:bg-[#0071e3] text-white text-[11px] font-semibold flex items-center gap-1 shadow-sm active:scale-95 transition-all cursor-pointer",
									title: "Pin to entire screen",
									children: [/* @__PURE__ */ (0, b.jsx)(_, { size: 11 }), /* @__PURE__ */ (0, b.jsx)("span", { children: "Pin" })]
								})
							})
						]
					}), D.map((e, t) => {
						let n = e.isLocal ? r : !!e.stream && e.videoOn !== !1, a = re.includes(e.realUserId);
						return /* @__PURE__ */ (0, b.jsxs)("div", {
							style: {
								width: `${A}px`,
								height: `${j}px`
							},
							className: `relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-white shadow-[0_1px_4px_rgba(0,0,0,0.06)] transition-all duration-200 flex items-center justify-center group ${a ? "ring-2 ring-[#0066cc] border-transparent scale-[1.01] z-10" : "border border-[#e0e0e0] hover:border-[#cccccc]"}`,
							children: [n ? /* @__PURE__ */ (0, b.jsx)(v, {
								isLocal: e.isLocal,
								localVideoRef: i,
								stream: e.stream,
								isVideoOn: n
							}) : /* @__PURE__ */ (0, b.jsx)("div", {
								className: "absolute inset-0 bg-[#fafafc] flex items-center justify-center",
								children: /* @__PURE__ */ (0, b.jsx)("div", {
									className: `w-11 h-11 md:w-13 md:h-13 rounded-full flex items-center justify-center font-semibold text-sm md:text-base shadow-xs border ${le(t)}`,
									children: /* @__PURE__ */ (0, b.jsx)("span", {
										className: "tracking-[-0.28px]",
										children: ue(e.name)
									})
								})
							}), /* @__PURE__ */ (0, b.jsxs)("div", {
								className: "absolute bottom-2 left-2 right-2 z-20 flex items-center justify-between pointer-events-none",
								children: [/* @__PURE__ */ (0, b.jsx)("span", {
									className: "text-[11px] font-medium text-white bg-[#1d1d1f]/75 backdrop-blur-[16px] px-2 py-0.5 rounded-full truncate max-w-[110px] shadow-xs tracking-[-0.12px]",
									children: e.name
								}), !e.micOn && /* @__PURE__ */ (0, b.jsx)("span", {
									className: "w-5 h-5 rounded-full bg-[#ff3b30] text-white flex items-center justify-center shadow-xs",
									children: /* @__PURE__ */ (0, b.jsx)(l, { size: 10 })
								})]
							})]
						}, `unpinned-${e.id}-${t}`);
					})]
				})
			})]
		})
	}) : null;
}, fe = ({ isOpen: e, onClose: t, layoutMode: n = "auto", setLayoutMode: r, maxTiles: i = 8, setMaxTiles: a, hideNonVideo: o = !1, setHideNonVideo: s }) => {
	let [l, ee] = (0, y.useState)(n), [u, te] = (0, y.useState)(i), [d, f] = (0, y.useState)(o);
	if (!e) return null;
	let h = [
		{
			id: "auto",
			title: "Auto (dynamic)",
			sparkle: !0,
			icon: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex gap-0.5 items-center justify-center",
				children: [
					/* @__PURE__ */ (0, b.jsx)("div", { className: "w-2.5 h-7 rounded-xs bg-[#d2d2d7]" }),
					/* @__PURE__ */ (0, b.jsx)("div", { className: "w-2.5 h-7 rounded-xs bg-[#d2d2d7]" }),
					/* @__PURE__ */ (0, b.jsx)("div", { className: "w-2.5 h-7 rounded-xs bg-[#d2d2d7]" }),
					/* @__PURE__ */ (0, b.jsx)("div", { className: "w-2.5 h-7 rounded-xs bg-[#d2d2d7]" })
				]
			})
		},
		{
			id: "tiled",
			title: "Tiled",
			sparkle: !1,
			icon: /* @__PURE__ */ (0, b.jsx)("div", {
				className: "w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 grid grid-cols-4 grid-rows-2 gap-0.5 items-center justify-center",
				children: Array.from({ length: 8 }).map((e, t) => /* @__PURE__ */ (0, b.jsx)("div", { className: "w-full h-full rounded-xs bg-[#d2d2d7]" }, t))
			})
		},
		{
			id: "spotlight",
			title: "Spotlight",
			sparkle: !1,
			icon: /* @__PURE__ */ (0, b.jsx)("div", {
				className: "w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex items-center justify-center",
				children: /* @__PURE__ */ (0, b.jsx)("div", { className: "w-full h-full rounded-xs bg-[#d2d2d7]" })
			})
		},
		{
			id: "sidebar",
			title: "Sidebar",
			sparkle: !1,
			icon: /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "w-14 h-9 rounded-md border border-[#e0e0e0] bg-[#f5f5f7] p-1 flex gap-1 items-center justify-center",
				children: [/* @__PURE__ */ (0, b.jsx)("div", { className: "flex-1 h-full rounded-xs bg-[#d2d2d7]" }), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "w-2 h-full flex flex-col gap-0.5",
					children: [
						/* @__PURE__ */ (0, b.jsx)("div", { className: "w-full h-1.5 rounded-xs bg-[#d2d2d7]" }),
						/* @__PURE__ */ (0, b.jsx)("div", { className: "w-full h-1.5 rounded-xs bg-[#d2d2d7]" }),
						/* @__PURE__ */ (0, b.jsx)("div", { className: "w-full h-1.5 rounded-xs bg-[#d2d2d7]" })
					]
				})]
			})
		}
	], g = [
		6,
		8,
		16,
		30,
		49
	];
	return /* @__PURE__ */ (0, b.jsx)("div", {
		className: "fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-[8px] p-4 animate-fade-in",
		onClick: t,
		children: /* @__PURE__ */ (0, b.jsxs)("div", {
			className: "bg-white rounded-[24px] border border-[#e0e0e0] shadow-[0_20px_60px_rgba(0,0,0,0.18)] max-w-sm w-full p-6 relative select-none animate-scale-in",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex items-start justify-between mb-1",
					children: [/* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("h2", {
						className: "text-[19px] font-semibold text-[#1d1d1f] tracking-[-0.37px]",
						children: "Adjust view"
					}), /* @__PURE__ */ (0, b.jsx)("p", {
						className: "text-xs text-[#7a7a7a] mt-0.5 tracking-[-0.12px]",
						children: "Selection is saved for future meetings"
					})] }), /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						onClick: t,
						className: "w-7 h-7 rounded-full border border-[#e0e0e0] hover:bg-[#f5f5f7] text-[#1d1d1f] flex items-center justify-center transition-all active:scale-95 cursor-pointer text-sm",
						"aria-label": "Close",
						children: /* @__PURE__ */ (0, b.jsx)(m, { size: 15 })
					})]
				}),
				/* @__PURE__ */ (0, b.jsx)("div", {
					className: "space-y-3 mt-5",
					children: h.map((e) => {
						let t = l === e.id;
						return /* @__PURE__ */ (0, b.jsxs)("label", {
							onClick: () => ee(e.id),
							className: `flex items-center justify-between p-2.5 rounded-[16px] cursor-pointer transition-all border ${t ? "border-[#0066cc]/40 bg-[#0066cc]/5 shadow-xs" : "border-transparent hover:bg-[#f5f5f7]"}`,
							children: [/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, b.jsx)("div", {
									className: `w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${t ? "border-[#0066cc]" : "border-[#cccccc] bg-white"}`,
									children: t && /* @__PURE__ */ (0, b.jsx)("div", { className: "w-2.5 h-2.5 rounded-full bg-[#0066cc]" })
								}), /* @__PURE__ */ (0, b.jsxs)("span", {
									className: "text-sm font-medium text-[#1d1d1f] tracking-[-0.22px] flex items-center gap-1",
									children: [e.title, e.sparkle && /* @__PURE__ */ (0, b.jsx)("span", {
										className: "text-xs text-[#0066cc]",
										children: "✦"
									})]
								})]
							}), /* @__PURE__ */ (0, b.jsx)("div", {
								className: "shrink-0",
								children: e.icon
							})]
						}, e.id);
					})
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "mt-6 pt-5 border-t border-[#e0e0e0]",
					children: [
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "flex items-center justify-between mb-1",
							children: [/* @__PURE__ */ (0, b.jsx)("span", {
								className: "text-sm font-semibold text-[#1d1d1f] tracking-[-0.22px]",
								children: "Tiles"
							}), /* @__PURE__ */ (0, b.jsxs)("span", {
								className: "text-xs font-semibold text-[#0066cc] bg-[#0066cc]/10 px-2 py-0.5 rounded-full",
								children: [u, " tiles"]
							})]
						}),
						/* @__PURE__ */ (0, b.jsx)("p", {
							className: "text-[11px] text-[#7a7a7a] tracking-[-0.12px] mb-3",
							children: "Maximum tiles to display, depending on window size."
						}),
						/* @__PURE__ */ (0, b.jsxs)("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ (0, b.jsx)(p, {
									size: 16,
									className: "text-[#7a7a7a]"
								}),
								/* @__PURE__ */ (0, b.jsx)("input", {
									type: "range",
									min: "0",
									max: g.length - 1,
									value: g.indexOf(u) === -1 ? 2 : g.indexOf(u),
									onChange: (e) => {
										te(g[parseInt(e.target.value, 10)]);
									},
									className: "w-full accent-[#0066cc] cursor-pointer"
								}),
								/* @__PURE__ */ (0, b.jsx)(p, {
									size: 20,
									className: "text-[#1d1d1f]"
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "mt-5 pt-4 border-t border-[#e0e0e0] flex items-center justify-between",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "text-sm font-medium text-[#1d1d1f] tracking-[-0.22px]",
						children: "Hide tiles without video"
					}), /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						onClick: () => f(!d),
						className: `w-11 h-6 rounded-full transition-colors relative cursor-pointer ${d ? "bg-[#0066cc]" : "bg-[#d2d2d7]"}`,
						children: /* @__PURE__ */ (0, b.jsx)("div", { className: `w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform absolute top-0.5 ${d ? "translate-x-5" : "translate-x-0.5"}` })
					})]
				}),
				/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "mt-6 pt-4 border-t border-[#e0e0e0] flex items-center justify-end gap-2.5",
					children: [/* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						onClick: t,
						className: "px-4 py-1.5 rounded-full border border-[#e0e0e0] hover:bg-[#f5f5f7] text-[#1d1d1f] font-medium text-xs sm:text-sm transition-all active:scale-95 cursor-pointer",
						children: "Cancel"
					}), /* @__PURE__ */ (0, b.jsx)("button", {
						type: "button",
						onClick: () => {
							r(l), a(u), s(d), c.success("View layout applied", { id: "view-layout-toast" }), t();
						},
						className: "px-5 py-1.5 rounded-full bg-[#0066cc] hover:bg-[#0077ed] text-white font-semibold text-xs sm:text-sm transition-all active:scale-95 cursor-pointer shadow-xs hover:shadow-sm",
						children: "Apply"
					})]
				})
			]
		})
	});
}, pe = () => /Android|iPhone|iPad|iPod|WebOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent), x = "", S = (e = "") => {
	let t = r();
	return t.enabled && t.wsUrl ? t.wsUrl : e ? e.replace(/\/$/, "") : t.enabled && t.apiBaseUrl ? t.apiBaseUrl.replace(/^http:/i, "ws:").replace(/^https:/i, "wss:") : `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}`;
}, me = /* @__PURE__ */ "Sarah Jenkins.Alex Rivera.David Chen.Priya Sharma.Michael Scott.Elena Rostova.Marcus Vance.Aisha Khan.Lucas Silva.Chloe Bennett.Emma Watson.Liam O'Connor.Sophia Martinez.Noah Kim.Olivia Taylor.Ethan Davis.Ava Wilson.Mason Anderson.Isabella Thomas.William Jackson.Mia White.James Harris.Charlotte Martin.Benjamin Thompson.Amelia Garcia.Elijah Martinez.Harper Robinson.Oliver Clark.Evelyn Rodriguez.Daniel Lewis.Abigail Lee.Matthew Walker.Emily Hall.Henry Allen.Elizabeth Young.Alexander Hernandez.Mia King.Samuel Wright.Avery Lopez.Sebastian Hill.Ella Scott.Jack Green.Scarlett Adams.Owen Baker.Victoria Gonzalez.Gabriel Nelson.Grace Carter.Carter Mitchell.Zoey Perez.Luke Roberts.Hannah Evans.Julian Phillips".split("."), C = (e) => Array.from({ length: Math.max(0, e) }, (e, t) => {
	let n = me[t] || `Attendee ${t + 1}`;
	return {
		user_id: `bot-${t + 1}`,
		name: n,
		mic_on: t % 3 == 0,
		video_on: !1,
		role: "participant"
	};
}), w = () => {
	let [e, n] = (0, y.useState)(!1), [a, o] = (0, y.useState)(!1), [l, u] = (0, y.useState)(!1), [d, p] = (0, y.useState)(!1), [m, _] = (0, y.useState)(!1), [v, oe] = (0, y.useState)("assistance"), [le, ue] = (0, y.useState)([]), [me, w] = (0, y.useState)({}), he = (e, t) => {
		w((n) => ({
			...n,
			[e]: t
		})), setTimeout(() => {
			w((n) => {
				let r = { ...n };
				return r[e] === t && delete r[e], r;
			});
		}, 3e3);
	}, [T, ge] = (0, y.useState)(!1), [E, _e] = (0, y.useState)(0), [D, O] = (0, y.useState)(!1), [k, A] = (0, y.useState)(!0), [j, M] = (0, y.useState)(!0), [ve, N] = (0, y.useState)({}), [ye, be] = (0, y.useState)({}), [xe, Se] = (0, y.useState)(!1), [Ce, we] = (0, y.useState)({}), Te = Object.values(Ce), [Ee, De] = (0, y.useState)(0), [Oe, P] = (0, y.useState)([]), F = (0, y.useRef)({}), I = (0, y.useRef)(null), [ke, Ae] = (0, y.useState)([]), [je, Me] = (0, y.useState)(0), Ne = (0, y.useRef)(!1), [Pe, Fe] = (0, y.useState)([]), [Ie, Le] = (0, y.useState)(null), Re = m && v === "chat";
	(0, y.useEffect)(() => {
		Ne.current = Re;
	}, [Re]);
	let ze = () => {
		try {
			let e = new (window.AudioContext || window.webkitAudioContext)(), t = e.createOscillator(), n = e.createGain();
			t.type = "sine", t.frequency.setValueAtTime(800, e.currentTime), t.frequency.exponentialRampToValueAtTime(300, e.currentTime + .15), n.gain.setValueAtTime(.5, e.currentTime), n.gain.exponentialRampToValueAtTime(.01, e.currentTime + .15), t.connect(n), n.connect(e.destination), t.start(), t.stop(e.currentTime + .15);
		} catch (e) {
			console.warn("AudioContext not supported or blocked", e);
		}
	}, Be = () => {
		try {
			let e = new (window.AudioContext || window.webkitAudioContext)(), t = e.createOscillator(), n = e.createGain();
			t.type = "sine", t.frequency.setValueAtTime(500, e.currentTime), t.frequency.exponentialRampToValueAtTime(1e3, e.currentTime + .1), n.gain.setValueAtTime(0, e.currentTime), n.gain.linearRampToValueAtTime(.5, e.currentTime + .05), n.gain.exponentialRampToValueAtTime(.01, e.currentTime + .5), t.connect(n), n.connect(e.destination), t.start(), t.stop(e.currentTime + .5);
		} catch (e) {
			console.warn("AudioContext not supported or blocked", e);
		}
	}, Ve = (e) => {
		if (e.user_id !== H && e.sender !== "You" && e.sender !== W) {
			ze();
			let t = Date.now().toString() + Math.random().toString();
			Ae((n) => [...n, {
				...e,
				id: t
			}]), Ne.current || Me((e) => e + 1), setTimeout(() => {
				Ae((e) => e.filter((e) => e.id !== t));
			}, 5e3);
		}
	}, L = i(), { company: R, letter: z, api_key: B, meeting_id: He } = t(), V = He || "b40842cc-954a-4bc1-a9da-9036a03e7657", [Ue] = ee(), We = localStorage.getItem("email"), Ge = localStorage.getItem("name") || localStorage.getItem("username"), [H, Ke] = (0, y.useState)(We || (typeof crypto < "u" && crypto.randomUUID ? crypto.randomUUID() : "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (e) => (e ^ crypto.getRandomValues(new Uint8Array(1))[0] & 15 >> e / 4).toString(16)))), [U, qe] = (0, y.useState)(Ge || Ue.get("name") || "Guest"), W = U, [G, Je] = (0, y.useState)(Ue.get("role") || "participant"), [Ye, Xe] = (0, y.useState)("Huddle");
	(0, y.useEffect)(() => {
		(async () => {
			try {
				let e;
				e = R && B ? await s.get(`/api/meeting/validate/${R}/${B}/${V}/`) : await s.get(`/api/meeting/validate-lobby/${V}/`), e.data && e.data.title && Xe(e.data.title);
			} catch (e) {
				console.error("Failed to fetch meeting details:", e);
			}
		})();
	}, [
		R,
		B,
		V
	]);
	let Ze = `${x}/api/meetings`, [Qe, $e] = (0, y.useState)(""), [et, tt] = (0, y.useState)(""), [nt, rt] = (0, y.useState)(""), [it, at] = (0, y.useState)(!1), ot = (0, y.useRef)(H), st = (0, y.useRef)(U), ct = (0, y.useRef)(G);
	(0, y.useEffect)(() => {
		(async () => {
			try {
				let e = await s.post("/api/meetings/token/", {
					meeting_id: V,
					user_id: ot.current,
					name: st.current,
					role: ct.current
				});
				if (e.data) {
					$e(e.data.token || ""), tt((r().enabled ? r().livekitUrl : "") || e.data.url || "ws://127.0.0.1:7880"), e.data.ws_url && rt(e.data.ws_url);
					let t = e.data.role;
					t && Je(t), e.data.identity && Ke(e.data.identity), e.data.name && qe(e.data.name);
				}
			} catch (e) {
				console.warn("Failed to fetch LiveKit token from backend:", e);
			} finally {
				at(!0);
			}
		})();
	}, [V]);
	let [lt] = (0, y.useState)([{
		userId: H,
		name: W,
		isSelf: !0
	}]), ut = (0, y.useRef)([]);
	(0, y.useEffect)(() => {
		ut.current = lt.map((e) => e.isSelf ? {
			...e,
			userId: H,
			name: W
		} : e);
	}, [
		lt,
		H,
		W
	]);
	let K = (0, y.useRef)(null), dt = (0, y.useRef)(null), q = (0, y.useRef)(null), [ft, pt] = (0, y.useState)({}), [mt, ht] = (0, y.useState)([]), [gt, _t] = (0, y.useState)([]), [J, Y] = (0, y.useState)([]), [vt, yt] = (0, y.useState)(null), [bt, xt] = (0, y.useState)("self"), [St, Ct] = (0, y.useState)(!1), [wt, Tt] = (0, y.useState)("auto"), [Et, Dt] = (0, y.useState)(8), [Ot, kt] = (0, y.useState)(!1), At = G === "host" || G === "admin" || G === "creator" || !!Ue.get("role")?.match(/host|admin|creator/i), jt = (e, t = "self") => {
		yt(e), xt(t), t === "everyone" ? (I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "pin_update",
			pinned_id: e,
			scope: "everyone",
			meeting_id: V
		})), c.success("Pinned for everyone in meeting")) : c.success("Pinned to your desk");
	}, Mt = () => {
		let e = bt === "everyone";
		yt(null), xt("self"), e && At && I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "pin_update",
			pinned_id: null,
			scope: "everyone",
			meeting_id: V
		})), c.success("Unpinned");
	}, Nt = (e, t) => {
		if (typeof e == "string" && e.startsWith("bot-")) {
			Y((t) => t.map((t) => t.user_id === e ? {
				...t,
				mic_on: !1
			} : t)), c.success(`Muted ${t || "bot"}`);
			return;
		}
		N((t) => ({
			...t,
			[e]: !1
		})), I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "moderation",
			action: "mute",
			target_identity: e,
			meeting_id: V
		}));
		try {
			s.post("/api/meetings/moderate/", {
				meeting_id: V,
				action: "mute",
				target_identity: e
			}).catch(() => {});
		} catch {}
		c.success(`Muted ${t || "participant"}`);
	}, Pt = () => {
		Y((e) => e.map((e) => ({
			...e,
			mic_on: !1
		}))), N((e) => {
			let t = { ...e };
			return (X || []).forEach((e) => {
				e.user_id !== H && (t[e.user_id] = !1);
			}), t;
		}), I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "moderation",
			action: "mute_all",
			meeting_id: V
		})), c.success("Muted all participants");
	}, Ft = (e) => {
		try {
			localStorage.setItem(`huddle_simulated_bots_${V}`, String(e));
		} catch {}
		I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "bot_sync",
			bot_count: e,
			meeting_id: V
		}));
	}, It = (e = 1) => {
		let t = J.length + e;
		Y(C(t)), Ft(t), c.success(`Simulation: ${t} bot participant${t > 1 ? "s" : ""} in meeting`, { id: "simulation-bot-toast" });
	}, Lt = (e) => {
		let t = Math.max(0, e);
		Y(C(t)), Ft(t), t === 0 ? c.success("Simulation bots cleared", { id: "simulation-bot-toast" }) : c.success(`Simulation: ${t} bot participant${t > 1 ? "s" : ""} in meeting`, { id: "simulation-bot-toast" });
	}, Rt = () => {
		Y([]), Ft(0), c.success("Simulation bots cleared", { id: "simulation-bot-toast" });
	};
	(0, y.useEffect)(() => {
		let e = (e) => {
			e.key === `huddle_simulated_bots_${V}` && Y(C(parseInt(e.newValue || "0", 10)));
		};
		return window.addEventListener("storage", e), () => window.removeEventListener("storage", e);
	}, [V]), (0, y.useEffect)(() => {
		if (J.length === 0) return;
		let e = setInterval(() => {
			let e = J.filter((e) => e.mic_on);
			if (e.length !== 0) if (Math.random() < .75) {
				let t = e[Math.floor(Math.random() * e.length)];
				Fe([t.user_id]);
			} else Fe([]);
		}, 3200);
		return () => clearInterval(e);
	}, [J]);
	let X = (() => {
		let e = /* @__PURE__ */ new Map();
		return gt.forEach((t) => e.set(t.user_id, t)), J.forEach((t) => {
			e.has(t.user_id) || e.set(t.user_id, t);
		}), Array.from(e.values());
	})(), zt = (0, y.useRef)({}), Bt = (e) => {
		let t = e.identity, n = zt.current[t];
		n || (n = new MediaStream(), zt.current[t] = n);
		let r = [];
		e.trackPublications.forEach((e) => {
			e.track && e.track.mediaStreamTrack && r.push(e.track.mediaStreamTrack);
		});
		let i = n.getTracks();
		i.forEach((e) => {
			r.includes(e) || n.removeTrack(e);
		}), r.forEach((e) => {
			i.includes(e) || n.addTrack(e);
		}), n.getTracks().length === 0 ? (delete zt.current[t], ht((e) => e.filter((e) => e.peerId !== t)), pt((e) => {
			let n = { ...e };
			return delete n[t], n;
		})) : (ht((e) => e.some((e) => e.peerId === t) ? e.map((e) => e.peerId === t ? {
			peerId: t,
			stream: n
		} : e) : [...e, {
			peerId: t,
			stream: n
		}]), pt((n) => {
			if (!n[t]) {
				let r = e.name || `Guest ${t.slice(-4)}`;
				return {
					...n,
					[t]: {
						name: r,
						user_id: t
					}
				};
			}
			return n;
		}));
	}, Vt = (e) => {
		if (!q.current) return;
		let t = JSON.stringify({
			type: "reaction",
			emoji: e,
			sender: U
		}), n = new TextEncoder().encode(t);
		q.current.localParticipant.publishData(n, { reliable: !0 }), Ht(e, U), he(H, e);
	}, Ht = (e) => {
		let t = Math.floor(Math.random() * 20) + 40, n = Array.from({ length: t }).map((t, n) => {
			let r, i = {};
			if (e === "😂") r = Math.random() > .5 ? "animate-laugh-left" : "animate-laugh-right";
			else if (e === "❤️") r = "animate-heart-float";
			else if (e === "🎉") {
				r = "animate-party-explode";
				let e = Math.random() * Math.PI * 2, t = 40 + Math.random() * 60;
				i["--party-x"] = `${Math.cos(e) * t}vw`, i["--party-y"] = `${Math.sin(e) * t - 80}vh`, i["--party-rot"] = `${Math.random() * 720 - 360}deg`;
			} else r = "animate-emoji-sway";
			return {
				id: Date.now() + Math.random() + n,
				emoji: e,
				left: Math.random() * 100,
				duration: 2 + Math.random() * 2.5,
				delay: Math.random() * .5,
				size: 20 + Math.random() * 35,
				animClass: r,
				extraStyle: i
			};
		});
		ue((e) => [...e, ...n]), setTimeout(() => {
			ue((e) => e.filter((e) => !n.some((t) => t.id === e.id)));
		}, 5e3);
	}, [Ut, Wt] = (0, y.useState)(!1), [Gt, Kt] = (0, y.useState)(!1), [qt, Jt] = (0, y.useState)(""), [Yt, Xt] = (0, y.useState)(null), [Zt, Qt] = (0, y.useState)(null), Z = async (e, t, n) => {
		if (!(!V || !H)) try {
			await s.post(`${Ze}/participant/update/`, {
				user_id: H,
				meeting_id: V,
				username: W,
				mic_on: e,
				video_on: t,
				hand_raised: n
			});
		} catch (e) {
			console.warn("updateParticipantState failed:", e?.message);
		}
	}, $t = async () => {
		try {
			let e = (await s.get(`${Ze}/participant/${V}/${H}/`)).data.data;
			if (e) return A(e.mic_on), M(e.video_on), Se(!1), Z(e.mic_on, e.video_on, !1), e;
		} catch (e) {
			e.response && e.response.status === 404 ? (console.log("New participant! Initializing local UI with default states."), Z(!0, !0, !1)) : console.error("Failed to fetch participant state:", e);
		}
		return {
			mic_on: !0,
			video_on: !0
		};
	}, en = (0, y.useRef)($t), Q = (0, y.useRef)(null), tn = (0, y.useRef)(null), nn = (0, y.useRef)(k);
	(0, y.useEffect)(() => {
		en.current = $t, nn.current = k;
	}), (0, y.useEffect)(() => {
		if (!it) return;
		let e = !0, t = new te({
			adaptiveStream: !0,
			dynacast: !0,
			publishDefaults: {
				videoSimulcastLayers: [
					h.h1080,
					h.h720,
					h.h360
				],
				videoEncoding: {
					maxBitrate: 3e6,
					maxFramerate: 30
				}
			}
		});
		return q.current = t, (async () => {
			try {
				let n = !0, r = !0;
				try {
					let e = await en.current();
					n = e.mic_on, r = e.video_on;
				} catch (e) {
					console.warn("Failed to fetch initial participant state:", e);
				}
				if (!e) return;
				if (et && Qe) try {
					let e = (e, t) => {
						e.kind === "audio" ? N((n) => ({
							...n,
							[t.identity]: !e.isMuted
						})) : e.kind === "video" && be((n) => ({
							...n,
							[t.identity]: !e.isMuted
						}));
					};
					t.on(g.TrackSubscribed, (t, n, r) => {
						if (t.source === f.Source.ScreenShare) {
							Xt(new MediaStream([t.mediaStreamTrack])), Kt(!0);
							let e = r.name || r.identity;
							Qt({
								user_id: r.identity,
								name: e
							}), Jt(e);
						} else Bt(r), e(n, r);
					}), t.on(g.TrackUnsubscribed, (e, t, n) => {
						e.source === f.Source.ScreenShare ? (Xt(null), Kt(!1), Qt(null), Jt("")) : Bt(n);
					}), t.on(g.TrackMuted, (t, n) => {
						e(t, n);
					}), t.on(g.TrackUnmuted, (t, n) => {
						e(t, n);
					}), t.on(g.ParticipantConnected, (e) => {
						Bt(e);
					}), t.on(g.ParticipantDisconnected, (e) => {
						delete zt.current[e.identity], ht((t) => t.filter((t) => t.peerId !== e.identity)), pt((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						}), N((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						}), be((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						});
					}), t.on(g.ActiveSpeakersChanged, (e) => {
						Fe(e.map((e) => e.identity));
					}), t.on(g.ConnectionQualityChanged, (e, n) => {
						n === t.localParticipant && Le(e);
					}), t.on(g.DataReceived, (e, t) => {
						try {
							let n = new TextDecoder().decode(e), r = JSON.parse(n);
							r.type === "reaction" && (Ht(r.emoji, t?.name || r.sender), t && he(t.identity, r.emoji));
						} catch {}
					}), await t.connect(et, Qe), console.log("LiveKit Room Connected:", t.name);
					try {
						await t.localParticipant.setMicrophoneEnabled(n);
					} catch (e) {
						console.warn("Could not enable microphone:", e), A(!1), c.error("Microphone in use by another application.");
					}
					try {
						await t.localParticipant.setCameraEnabled(r);
					} catch (e) {
						console.warn("Could not enable camera:", e), M(!1), c.error("Camera in use by another application.");
					}
					let i = new MediaStream();
					for (let e of t.localParticipant.videoTrackPublications.values()) e.track?.mediaStreamTrack && i.addTrack(e.track.mediaStreamTrack);
					for (let e of t.localParticipant.audioTrackPublications.values()) e.track?.mediaStreamTrack && i.addTrack(e.track.mediaStreamTrack);
					dt.current = i, K.current && (K.current.srcObject = i);
					return;
				} catch (e) {
					console.error("LiveKit connection attempt failed:", e), c.error("Failed to connect to LiveKit SFU server.");
				}
				else c.error("No LiveKit URL or token provided.");
			} catch (e) {
				console.error("Critical failure during connectRoom:", e), c.error("Failed to join meeting room.");
			}
		})(), () => {
			e = !1, t.disconnect(), q.current === t && (q.current = null);
		};
	}, [
		it,
		Qe,
		et
	]), (0, y.useEffect)(() => {
		if (!V || !it) return;
		let e = null, t = null, n = 0, r = !1, i = null, a = () => {
			if (r) return;
			let o = `${S(nt)}/ws/participants/${V}/`;
			e = new WebSocket(o), I.current = e, e.onopen = () => {
				if (r) {
					e.close();
					return;
				}
				console.log("[ParticipantWS] Connected:", o), n = 0, i &&= (c.success("Reconnected to meeting!", { id: i }), null), e.send(JSON.stringify({
					type: "participant_join",
					name: U,
					user_id: H
				}));
				try {
					let t = localStorage.getItem(`huddle_simulated_bots_${V}`);
					t !== null && e.send(JSON.stringify({
						type: "bot_sync",
						bot_count: parseInt(t, 10),
						meeting_id: V
					}));
				} catch {}
			}, e.onmessage = (e) => {
				if (!r) try {
					let t = JSON.parse(e.data), n = t;
					if (n.type === "bot_sync" && n.bot_count !== void 0) {
						let e = parseInt(n.bot_count, 10);
						Y(C(e));
						try {
							localStorage.setItem(`huddle_simulated_bots_${V}`, String(e));
						} catch {}
						return;
					}
					if (n.type === "pin_update") {
						n.scope === "everyone" && (yt(n.pinned_id), xt("everyone"), n.pinned_id && c("Host pinned a participant for everyone"));
						return;
					}
					if (n.event === "moderation" || n.type === "moderation") {
						if (n.action === "mute" && n.target_identity === H) {
							c.error("You have been muted by the host."), nn.current && Q.current && Q.current();
							return;
						} else if (n.action === "mute_all" && n.target_identity !== H) {
							c.error("All participants have been muted by the host."), nn.current && Q.current && Q.current();
							return;
						}
					}
					if (n.event === "moderation") {
						n.action === "kick" && n.target_identity === H ? (c.error("You have been kicked from the meeting by the host."), setTimeout(() => {
							L("/thank-you", { state: {
								company: R,
								letter: z,
								api_key: B,
								meetingId: V,
								role: G,
								name: U
							} });
						}, 1500)) : n.action === "end_meeting" && (c.error("The meeting has been ended by the host."), setTimeout(() => {
							L("/thank-you", { state: {
								company: R,
								letter: z,
								api_key: B,
								meetingId: V,
								role: G,
								name: U
							} });
						}, 1500));
						return;
					}
					if (n.type === "hand_count_init" || n.type === "hand_count_update") {
						De(n.count || 0);
						return;
					}
					if (n.type === "hand_raise") {
						we((e) => {
							let t = { ...e };
							if (n.is_raised) {
								let e = n.user_name || `Guest ${n.user_id.slice(-4)}`;
								t[n.user_id] = e, n.user_id !== H && tn.current && tn.current(n.user_id, e);
							} else delete t[n.user_id], P((e) => e.filter((e) => e.uid !== n.user_id)), F.current[n.user_id] && (clearTimeout(F.current[n.user_id]), delete F.current[n.user_id]);
							return t;
						});
						return;
					}
					if (t.event === "countUpdate" && typeof t.count == "number" ? De(t.count) : t.event === "state_changed" && t.user_id && t.user_id !== H && (t.mic_on !== void 0 && N((e) => ({
						...e,
						[t.user_id]: t.mic_on
					})), we((e) => {
						let n = { ...e };
						if (t.hand_raised) {
							let e = t.username || `Guest ${t.user_id.slice(-4)}`;
							n[t.user_id] = e, tn.current?.(t.user_id, e);
						} else delete n[t.user_id];
						return n;
					})), t.type === "presence_event") {
						if (t.user_id === H) return;
						let e = t.name || "Someone", n = t.event === "joined", r = `presence-${t.user_id}-${t.event}`;
						P((i) => i.some((e) => e.uid === r) ? i : [...i.filter((e) => !e.uid?.startsWith(`presence-${t.user_id}`)), {
							id: r,
							uid: r,
							name: e,
							isPresence: !0,
							presenceType: n ? "joined" : "left"
						}]), setTimeout(() => {
							P((e) => e.filter((e) => e.id !== r));
						}, 4e3);
						return;
					}
					t.type === "participant_list" && (console.log("PARTICIPANT LIST RECEIVED", U, t.participants.length, t.participants), _t(t.participants), pt((e) => {
						let n = { ...e }, r = t.participants.map((e) => e.id);
						return t.participants.forEach((e) => {
							n[e.id] || (n[e.id] = {
								name: e.name,
								isWs: !0
							});
						}), Object.keys(n).forEach((e) => {
							n[e].isWs && !r.includes(e) && delete n[e];
						}), n;
					}));
				} catch (e) {
					console.error("[ParticipantWS] parse error", e);
				}
			}, e.onerror = (e) => {
				console.warn("[ParticipantWS] error", e);
			}, e.onclose = (e) => {
				if (!r) if (console.log("[ParticipantWS] closed:", e.code, e.reason), I.current = null, n < 10) {
					n++;
					let e = Math.min(1e3 * 2 ** n, 1e4);
					console.log(`[ParticipantWS] Retrying connection in ${e}ms (Attempt ${n}/10)`), i ||= c.loading("Connection lost. Reconnecting...", { id: "ws-reconnect-part" }), t = setTimeout(a, e);
				} else i ? c.error("Failed to connect to meeting. Please refresh the page.", { id: i }) : c.error("Failed to connect to meeting. Please refresh the page.");
			};
		};
		return a(), () => {
			r = !0, t && clearTimeout(t), e && (e.readyState === WebSocket.OPEN || e.readyState === WebSocket.CONNECTING) && e.close(), I.current = null, i && c.dismiss(i);
		};
	}, [
		V,
		U,
		H,
		it,
		B,
		R,
		z,
		L,
		G
	]);
	let rn = (e) => `${Math.floor(e / 60)}:${(e % 60).toString().padStart(2, "0")}`;
	(0, y.useEffect)(() => {
		let e;
		return T && (e = setInterval(() => {
			_e((e) => e + 1);
		}, 1e3)), () => clearInterval(e);
	}, [T]), (0, y.useEffect)(() => {
		let e = !0;
		return (async () => {
			try {
				let t = (await s.get(`${Ze}/participants/${V}/`)).data.data || [], n = {};
				t.forEach((e) => {
					e.hand_raised && (n[e.user_id] = e.username || `Guest ${e.user_id.slice(-4)}`);
				}), e && we(n);
			} catch (e) {
				console.error("Failed to fetch all participants:", e);
			}
		})(), () => {
			e = !1;
		};
	}, [V, Ze]);
	let an = async () => {
		let e = !k;
		if (A(e), q.current && q.current.state === "connected") try {
			await q.current.localParticipant.setMicrophoneEnabled(e);
		} catch (t) {
			console.warn("Failed to toggle mic:", t), A(!e), c.error("Microphone in use by another application.");
			return;
		}
		dt.current && dt.current.getAudioTracks().forEach((t) => t.enabled = e), Z(e, j, xe);
	}, on = async () => {
		let e = !j;
		if (M(e), q.current && q.current.state === "connected") {
			try {
				await q.current.localParticipant.setCameraEnabled(e);
			} catch (t) {
				console.warn("Failed to toggle camera:", t), M(!e), c.error("Camera in use by another application.");
				return;
			}
			setTimeout(() => {
				let t = q.current;
				if (!t) return;
				let n = t.localParticipant.videoTrackPublications.values().next().value?.track?.mediaStreamTrack, r = dt.current || new MediaStream();
				r.getVideoTracks().forEach((e) => r.removeTrack(e)), e && n && r.addTrack(n), K.current && (K.current.srcObject = null, K.current.srcObject = r);
			}, 200);
		}
		Z(k, e, xe);
	}, sn = (e, t) => {
		e !== H && Be();
		let n = `${e}-${Date.now()}`;
		P((r) => [...r.filter((t) => t.uid !== e), {
			id: n,
			uid: e,
			name: t
		}]), F.current[e] && clearTimeout(F.current[e]), F.current[e] = setTimeout(() => {
			P((t) => t.filter((t) => t.uid !== e)), delete F.current[e];
		}, 4e3);
	}, cn = () => {
		let e = !xe;
		Se(e), we((t) => {
			let n = { ...t };
			return e ? (n[H] = W, sn(H, "You")) : (delete n[H], P((e) => e.filter((e) => e.uid !== H)), F.current[H] && (clearTimeout(F.current[H]), delete F.current[H])), n;
		}), I.current && I.current.readyState === WebSocket.OPEN && I.current.send(JSON.stringify({
			type: "hand_raise",
			user_id: H,
			user_name: W,
			is_raised: e
		})), Z(k, j, e);
	}, ln = async (e, t) => {
		if (typeof e == "string" && e.startsWith("bot-")) {
			Y((t) => t.filter((t) => t.user_id !== e)), c.success(`Removed simulated participant: ${t || e}`);
			return;
		}
		try {
			await s.post("/api/meetings/moderate/", {
				meeting_id: V,
				action: "kick",
				target_identity: e
			}), c.success(`Kicked ${t} successfully.`);
		} catch (e) {
			console.error("Failed to kick participant:", e), c.error("Failed to kick participant.");
		}
	}, un = async () => {
		try {
			await s.post("/api/meetings/moderate/", {
				meeting_id: V,
				action: "end_meeting"
			}), c.success("Meeting ended successfully."), L("/thank-you", { state: {
				company: R,
				letter: z,
				api_key: B,
				meetingId: V,
				role: G,
				name: U
			} });
		} catch (e) {
			console.error("Failed to end meeting:", e), c.error("Failed to end meeting.");
		}
	}, dn = () => {
		let e = new URLSearchParams(window.location.search);
		L("/thank-you", { state: {
			company: R,
			letter: z,
			api_key: B,
			meetingId: V,
			role: e.get("role"),
			name: e.get("name")
		} });
	}, [fn, pn] = (0, y.useState)(""), $ = (0, y.useRef)(null), mn = (e) => {
		pn(e), $.current && clearTimeout($.current), $.current = setTimeout(() => {
			pn("");
		}, 3e3);
	};
	(0, y.useEffect)(() => () => {
		$.current && clearTimeout($.current);
	}, []);
	let hn = async () => {
		try {
			if (Gt) {
				mn(`${qt} is already sharing the screen. Only one participant can share at a time.`);
				return;
			}
			let e = q.current;
			if (e && e.state === "connected") {
				let t = (await e.localParticipant.setScreenShareEnabled(!0)).track;
				if (t && t.mediaStreamTrack) {
					Xt(new MediaStream([t.mediaStreamTrack])), Wt(!0), Qt({
						user_id: H,
						name: W
					}), Jt(W), t.mediaStreamTrack.onended = () => {
						gn();
					};
					try {
						await se(V, H);
					} catch (e) {
						console.warn("Failed to notify backend of screen share start:", e);
					}
				}
			}
		} catch (e) {
			pe() ? c.error("Screen sharing is not supported on this mobile device. You can still view others' shared screens.") : (console.error("Failed to start screen share:", e), c.error("Failed to start screen share. Please try again."));
		}
	}, gn = async () => {
		try {
			let e = q.current;
			e && e.state === "connected" && await e.localParticipant.setScreenShareEnabled(!1);
		} catch (e) {
			console.warn("Failed to stop screen share in LiveKit:", e);
		}
		Xt(null), Wt(!1), Qt(null), Jt("");
		try {
			await ce(V, H);
		} catch (e) {
			console.warn("Failed to notify backend of screen share stop:", e);
		}
	};
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "h-screen w-screen bg-[#f4f4f5] flex flex-col overflow-hidden font-sans",
		children: [
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "absolute bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col-reverse items-center gap-3 pointer-events-none",
				children: Oe.map((e) => /* @__PURE__ */ (0, b.jsx)("div", {
					className: "flex items-center gap-3 bg-white/95 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.18)] rounded-2xl px-5 py-3",
					style: { animation: "handRaiseIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both" },
					children: e.isPresence ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "text-2xl",
						children: e.presenceType === "joined" ? "👋" : "🚪"
					}), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("p", {
						className: "text-sm font-bold text-slate-800 leading-tight",
						children: e.presenceType === "joined" ? `${e.name} joined the meeting` : `${e.name} left the meeting`
					}), /* @__PURE__ */ (0, b.jsx)("p", {
						className: "text-[11px] text-slate-400 mt-0.5",
						children: e.presenceType === "joined" ? "Welcome!" : "See you later"
					})] })] }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "text-2xl animate-hand-wave",
						children: "✋"
					}), /* @__PURE__ */ (0, b.jsxs)("div", { children: [/* @__PURE__ */ (0, b.jsx)("p", {
						className: "text-sm font-bold text-slate-800 leading-tight",
						children: e.name === "You" ? "You raised your hand" : `${e.name} raised their hand`
					}), /* @__PURE__ */ (0, b.jsx)("p", {
						className: "text-[11px] text-slate-400 mt-0.5",
						children: "Everyone can see this"
					})] })] })
				}, e.id))
			}),
			fn && /* @__PURE__ */ (0, b.jsx)("div", {
				className: "absolute top-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-xl z-50 shadow-lg",
				children: fn
			}),
			/* @__PURE__ */ (0, b.jsx)(re, {
				isSidebarOpen: e || a || m || l,
				meetingTitle: Ye,
				isRecording: T,
				setIsRecording: ge,
				recordingStopped: D,
				setRecordingStopped: O,
				recordingTime: E,
				setRecordingTime: _e,
				formatTime: rn,
				showParticipants: a,
				setShowParticipants: o,
				showHandRaise: e,
				setShowHandRaise: n,
				setShowMenuPage: _,
				handRaiseCount: Ee,
				activeParticipantsCount: X.length || 1,
				localConnectionQuality: Ie,
				onOpenAdjustView: () => Ct(!0)
			}),
			/* @__PURE__ */ (0, b.jsxs)("main", {
				className: "flex-1 flex min-h-0 overflow-hidden relative bg-[#f5f5f7]",
				children: [
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "absolute bottom-6 left-6 z-40 flex flex-col gap-3 pointer-events-none",
						children: ke.map((e) => /* @__PURE__ */ (0, b.jsxs)("div", {
							className: "bg-slate-900/95 backdrop-blur-xl shadow-2xl border border-slate-700 rounded-2xl p-4 min-w-[250px] max-w-sm animate-slide-up pointer-events-auto transition-all",
							children: [/* @__PURE__ */ (0, b.jsxs)("div", {
								className: "flex items-center gap-2 mb-1.5",
								children: [/* @__PURE__ */ (0, b.jsx)("div", {
									className: "w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[9px] font-bold text-white uppercase",
									children: e.sender.substring(0, 2)
								}), /* @__PURE__ */ (0, b.jsx)("p", {
									className: "text-[11px] font-bold text-blue-400",
									children: e.sender
								})]
							}), /* @__PURE__ */ (0, b.jsx)("p", {
								className: "text-sm text-white/95 leading-relaxed",
								children: e.text
							})]
						}, e.id))
					}),
					/* @__PURE__ */ (0, b.jsx)(ie, {
						showParticipantsGrid: d,
						setShowParticipantsGrid: p,
						showHandRaise: e,
						showParticipants: a,
						setShowParticipants: o,
						setShowHandRaise: n,
						setShowMenuPage: _,
						participantName: W,
						localVideoRef: K,
						isVideoOn: j,
						isMicOn: k,
						remoteMicStates: ve,
						remoteVideoStates: ye,
						remoteStreams: mt,
						roomPeers: ft,
						handRaiseCount: Ee,
						handRaisedUsers: Ce,
						activeSpeakers: Pe,
						liveParticipants: X,
						userId: H,
						activeReactions: me,
						simulatedBots: J,
						onAddSimulatedBot: It,
						onSetSimulatedBotCount: Lt,
						onClearSimulatedBots: Rt,
						pinnedId: vt,
						pinnedScope: bt,
						onPinParticipant: jt,
						onUnpin: Mt,
						isAdmin: At,
						onMuteParticipant: Nt,
						layoutMode: wt,
						maxTiles: Et,
						hideNonVideo: Ot
					}),
					/* @__PURE__ */ (0, b.jsx)(de, {
						userId: H,
						displayName: W,
						isMicOn: k,
						isVideoOn: j,
						localVideoRef: K,
						isLocalScreenSharing: Ut,
						isAnotherUserSharing: Gt,
						screenSharer: Zt,
						screenStream: Yt,
						stopSharing: gn,
						liveParticipants: X,
						simulatedBots: J,
						remoteStreams: mt,
						remoteMicStates: ve,
						remoteVideoStates: ye,
						roomPeers: ft,
						activeSpeakers: Pe,
						isAdmin: At,
						onMuteParticipant: Nt,
						pinnedId: vt,
						onPinParticipant: jt,
						onUnpin: Mt
					}),
					/* @__PURE__ */ (0, b.jsx)(ae, {
						showHandRaise: e,
						setShowHandRaise: n,
						showParticipants: a,
						setShowParticipants: o,
						showParticipantsGrid: d,
						setShowParticipantsGrid: p,
						showMenuPage: m,
						setShowMenuPage: _,
						showAddParticipant: l,
						setShowAddParticipant: u,
						handRaiseMembers: Te,
						liveParticipants: X,
						setShowParticipantsDirect: p,
						meetingId: V,
						userId: H,
						participantName: U,
						activeMenu: v,
						setActiveMenu: oe,
						onNewChatMessage: Ve,
						isAdmin: At,
						onMuteParticipant: Nt,
						onMuteAll: Pt,
						pinnedId: vt,
						onPinParticipant: jt,
						onUnpin: Mt
					}),
					/* @__PURE__ */ (0, b.jsx)("div", {
						className: "absolute inset-0 pointer-events-none z-[9999] overflow-hidden",
						children: le.map((e) => /* @__PURE__ */ (0, b.jsx)("div", {
							className: `absolute top-[100%] ${e.animClass || "animate-emoji-float"} drop-shadow-lg`,
							style: {
								left: `${e.left}%`,
								fontSize: `${e.size}px`,
								animationDuration: `${e.duration}s`,
								animationDelay: `${e.delay}s`,
								...e.extraStyle
							},
							children: e.emoji
						}, e.id))
					})
				]
			}),
			/* @__PURE__ */ (0, b.jsx)(ne, {
				isSidebarOpen: e || a || m || l,
				meetingId: V,
				isMicOn: k,
				toggleMic: an,
				isVideoOn: j,
				toggleVideo: on,
				isHandRaised: xe,
				toggleHandRaise: cn,
				showMenuPage: m,
				setShowMenuPage: _,
				showParticipants: a,
				setShowParticipants: o,
				setShowHandRaise: n,
				isLocalScreenSharing: Ut,
				isAnotherUserSharing: Gt,
				sharerLabel: qt,
				handleShareClick: () => {
					if (Gt) {
						mn(`${qt} is already sharing the screen. Only one participant can share at a time.`);
						return;
					}
					Ut ? gn() : hn();
				},
				onAddParticipantsClick: () => {
					u(!0), o(!1), n(!1), _(!1);
				},
				userRole: G,
				handleKickParticipant: ln,
				handleEndMeeting: un,
				handleLeave: dn,
				liveParticipants: X,
				switchAudioDevice: async (e) => {
					if (q.current && q.current.state === "connected") try {
						await q.current.switchActiveDevice("audioinput", e), c.success("Audio device switched.");
					} catch (e) {
						console.error("Failed to switch audio device:", e), c.error("Failed to switch audio device.");
					}
				},
				switchVideoDevice: async (e) => {
					if (q.current && q.current.state === "connected") try {
						await q.current.switchActiveDevice("videoinput", e), c.success("Video device switched.");
					} catch (e) {
						console.error("Failed to switch video device:", e), c.error("Failed to switch video device.");
					}
				},
				activeMenu: v,
				setActiveMenu: oe,
				unreadChatCount: je,
				onReaction: Vt
			}),
			/* @__PURE__ */ (0, b.jsx)(fe, {
				isOpen: St,
				onClose: () => Ct(!1),
				layoutMode: wt,
				setLayoutMode: Tt,
				maxTiles: Et,
				setMaxTiles: Dt,
				hideNonVideo: Ot,
				setHideNonVideo: kt
			})
		]
	});
};
//#endregion
export { w as default };
