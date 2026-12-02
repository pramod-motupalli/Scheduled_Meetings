import { A as e, C as t, D as n, E as r, M as i, N as a, O as o, S as s, T as c, _ as l, a as u, b as d, c as f, d as p, f as m, g as h, h as g, i as _, j as v, k as y, m as b, n as x, o as S, p as C, r as w, t as T, v as E, w as D, x as O, y as k } from "./button-B-bmF7fc.js";
import { B as A, C as j, D as M, E as ee, F as N, H as P, I as F, L as I, M as te, N as L, O as R, R as z, S as B, T as ne, U as re, V as ie, W as ae, _ as oe, a as se, b as ce, c as le, d as ue, f as de, g as fe, h as pe, i as me, k as he, l as ge, m as _e, o as ve, p as ye, r as be, s as xe, t as Se, u as Ce, v as we, w as Te, x as V, y as Ee, z as De } from "./Sidebar-DPZHFkGs.js";
import { a as Oe, i as ke, n as Ae, r as je, t as Me } from "./card-DOtkzFcM.js";
//#region node_modules/scheduler/cjs/scheduler.production.js
var Ne = /* @__PURE__ */ v(((e) => {
	function t(e, t) {
		var n = e.length;
		e.push(t);
		a: for (; 0 < n;) {
			var r = n - 1 >>> 1, a = e[r];
			if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
			else break a;
		}
	}
	function n(e) {
		return e.length === 0 ? null : e[0];
	}
	function r(e) {
		if (e.length === 0) return null;
		var t = e[0], n = e.pop();
		if (n !== t) {
			e[0] = n;
			a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
				var s = 2 * (r + 1) - 1, c = e[s], l = s + 1, u = e[l];
				if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
				else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
				else break a;
			}
		}
		return t;
	}
	function i(e, t) {
		var n = e.sortIndex - t.sortIndex;
		return n === 0 ? e.id - t.id : n;
	}
	if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
		var a = performance;
		e.unstable_now = function() {
			return a.now();
		};
	} else {
		var o = Date, s = o.now();
		e.unstable_now = function() {
			return o.now() - s;
		};
	}
	var c = [], l = [], u = 1, d = null, f = 3, p = !1, m = !1, h = !1, g = !1, _ = typeof setTimeout == "function" ? setTimeout : null, v = typeof clearTimeout == "function" ? clearTimeout : null, y = typeof setImmediate < "u" ? setImmediate : null;
	function b(e) {
		for (var i = n(l); i !== null;) {
			if (i.callback === null) r(l);
			else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
			else break;
			i = n(l);
		}
	}
	function x(e) {
		if (h = !1, b(e), !m) if (n(c) !== null) m = !0, S || (S = !0, O());
		else {
			var t = n(l);
			t !== null && j(x, t.startTime - e);
		}
	}
	var S = !1, C = -1, w = 5, T = -1;
	function E() {
		return g ? !0 : !(e.unstable_now() - T < w);
	}
	function D() {
		if (g = !1, S) {
			var t = e.unstable_now();
			T = t;
			var i = !0;
			try {
				a: {
					m = !1, h && (h = !1, v(C), C = -1), p = !0;
					var a = f;
					try {
						b: {
							for (b(t), d = n(c); d !== null && !(d.expirationTime > t && E());) {
								var o = d.callback;
								if (typeof o == "function") {
									d.callback = null, f = d.priorityLevel;
									var s = o(d.expirationTime <= t);
									if (t = e.unstable_now(), typeof s == "function") {
										d.callback = s, b(t), i = !0;
										break b;
									}
									d === n(c) && r(c), b(t);
								} else r(c);
								d = n(c);
							}
							if (d !== null) i = !0;
							else {
								var u = n(l);
								u !== null && j(x, u.startTime - t), i = !1;
							}
						}
						break a;
					} finally {
						d = null, f = a, p = !1;
					}
					i = void 0;
				}
			} finally {
				i ? O() : S = !1;
			}
		}
	}
	var O;
	if (typeof y == "function") O = function() {
		y(D);
	};
	else if (typeof MessageChannel < "u") {
		var k = new MessageChannel(), A = k.port2;
		k.port1.onmessage = D, O = function() {
			A.postMessage(null);
		};
	} else O = function() {
		_(D, 0);
	};
	function j(t, n) {
		C = _(function() {
			t(e.unstable_now());
		}, n);
	}
	e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
		e.callback = null;
	}, e.unstable_forceFrameRate = function(e) {
		0 > e || 125 < e ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : w = 0 < e ? Math.floor(1e3 / e) : 5;
	}, e.unstable_getCurrentPriorityLevel = function() {
		return f;
	}, e.unstable_next = function(e) {
		switch (f) {
			case 1:
			case 2:
			case 3:
				var t = 3;
				break;
			default: t = f;
		}
		var n = f;
		f = t;
		try {
			return e();
		} finally {
			f = n;
		}
	}, e.unstable_requestPaint = function() {
		g = !0;
	}, e.unstable_runWithPriority = function(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 3:
			case 4:
			case 5: break;
			default: e = 3;
		}
		var n = f;
		f = e;
		try {
			return t();
		} finally {
			f = n;
		}
	}, e.unstable_scheduleCallback = function(r, i, a) {
		var o = e.unstable_now();
		switch (typeof a == "object" && a ? (a = a.delay, a = typeof a == "number" && 0 < a ? o + a : o) : a = o, r) {
			case 1:
				var s = -1;
				break;
			case 2:
				s = 250;
				break;
			case 5:
				s = 1073741823;
				break;
			case 4:
				s = 1e4;
				break;
			default: s = 5e3;
		}
		return s = a + s, r = {
			id: u++,
			callback: i,
			priorityLevel: r,
			startTime: a,
			expirationTime: s,
			sortIndex: -1
		}, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, j(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, O()))), r;
	}, e.unstable_shouldYield = E, e.unstable_wrapCallback = function(e) {
		var t = f;
		return function() {
			var n = f;
			f = t;
			try {
				return e.apply(this, arguments);
			} finally {
				f = n;
			}
		};
	};
})), Pe = /* @__PURE__ */ v(((e, t) => {
	t.exports = Ne();
})), Fe = /* @__PURE__ */ v(((t) => {
	var n = Pe(), r = e(), i = ae();
	function a(e) {
		var t = "https://react.dev/errors/" + e;
		if (1 < arguments.length) {
			t += "?args[]=" + encodeURIComponent(arguments[1]);
			for (var n = 2; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
		}
		return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
	}
	function o(e) {
		return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
	}
	function s(e) {
		var t = e, n = e;
		if (e.alternate) for (; t.return;) t = t.return;
		else {
			e = t;
			do
				t = e, t.flags & 4098 && (n = t.return), e = t.return;
			while (e);
		}
		return t.tag === 3 ? n : null;
	}
	function c(e) {
		if (e.tag === 13) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function l(e) {
		if (e.tag === 31) {
			var t = e.memoizedState;
			if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
		}
		return null;
	}
	function u(e) {
		if (s(e) !== e) throw Error(a(188));
	}
	function d(e) {
		var t = e.alternate;
		if (!t) {
			if (t = s(e), t === null) throw Error(a(188));
			return t === e ? e : null;
		}
		for (var n = e, r = t;;) {
			var i = n.return;
			if (i === null) break;
			var o = i.alternate;
			if (o === null) {
				if (r = i.return, r !== null) {
					n = r;
					continue;
				}
				break;
			}
			if (i.child === o.child) {
				for (o = i.child; o;) {
					if (o === n) return u(i), e;
					if (o === r) return u(i), t;
					o = o.sibling;
				}
				throw Error(a(188));
			}
			if (n.return !== r.return) n = i, r = o;
			else {
				for (var c = !1, l = i.child; l;) {
					if (l === n) {
						c = !0, n = i, r = o;
						break;
					}
					if (l === r) {
						c = !0, r = i, n = o;
						break;
					}
					l = l.sibling;
				}
				if (!c) {
					for (l = o.child; l;) {
						if (l === n) {
							c = !0, n = o, r = i;
							break;
						}
						if (l === r) {
							c = !0, r = o, n = i;
							break;
						}
						l = l.sibling;
					}
					if (!c) throw Error(a(189));
				}
			}
			if (n.alternate !== r) throw Error(a(190));
		}
		if (n.tag !== 3) throw Error(a(188));
		return n.stateNode.current === n ? e : t;
	}
	function f(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e;
		for (e = e.child; e !== null;) {
			if (t = f(e), t !== null) return t;
			e = e.sibling;
		}
		return null;
	}
	var p = Object.assign, m = Symbol.for("react.element"), h = Symbol.for("react.transitional.element"), g = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), v = Symbol.for("react.strict_mode"), y = Symbol.for("react.profiler"), b = Symbol.for("react.consumer"), x = Symbol.for("react.context"), S = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), w = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), D = Symbol.for("react.activity"), O = Symbol.for("react.memo_cache_sentinel"), k = Symbol.iterator;
	function A(e) {
		return typeof e != "object" || !e ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var j = Symbol.for("react.client.reference");
	function M(e) {
		if (e == null) return null;
		if (typeof e == "function") return e.$$typeof === j ? null : e.displayName || e.name || null;
		if (typeof e == "string") return e;
		switch (e) {
			case _: return "Fragment";
			case y: return "Profiler";
			case v: return "StrictMode";
			case C: return "Suspense";
			case w: return "SuspenseList";
			case D: return "Activity";
		}
		if (typeof e == "object") switch (e.$$typeof) {
			case g: return "Portal";
			case x: return e.displayName || "Context";
			case b: return (e._context.displayName || "Context") + ".Consumer";
			case S:
				var t = e.render;
				return e = e.displayName, e ||= (e = t.displayName || t.name || "", e === "" ? "ForwardRef" : "ForwardRef(" + e + ")"), e;
			case T: return t = e.displayName || null, t === null ? M(e.type) || "Memo" : t;
			case E:
				t = e._payload, e = e._init;
				try {
					return M(e(t));
				} catch {}
		}
		return null;
	}
	var ee = Array.isArray, N = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, P = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, F = {
		pending: !1,
		data: null,
		method: null,
		action: null
	}, I = [], te = -1;
	function L(e) {
		return { current: e };
	}
	function R(e) {
		0 > te || (e.current = I[te], I[te] = null, te--);
	}
	function z(e, t) {
		te++, I[te] = e.current, e.current = t;
	}
	var B = L(null), ne = L(null), re = L(null), ie = L(null);
	function oe(e, t) {
		switch (z(re, t), z(ne, e), z(B, null), t.nodeType) {
			case 9:
			case 11:
				e = (e = t.documentElement) && (e = e.namespaceURI) ? Hd(e) : 0;
				break;
			default: if (e = t.tagName, t = t.namespaceURI) t = Hd(t), e = Ud(t, e);
			else switch (e) {
				case "svg":
					e = 1;
					break;
				case "math":
					e = 2;
					break;
				default: e = 0;
			}
		}
		R(B), z(B, e);
	}
	function se() {
		R(B), R(ne), R(re);
	}
	function ce(e) {
		e.memoizedState !== null && z(ie, e);
		var t = B.current, n = Ud(t, e.type);
		t !== n && (z(ne, e), z(B, n));
	}
	function le(e) {
		ne.current === e && (R(B), R(ne)), ie.current === e && (R(ie), Qf._currentValue = F);
	}
	var ue, de;
	function fe(e) {
		if (ue === void 0) try {
			throw Error();
		} catch (e) {
			var t = e.stack.trim().match(/\n( *(at )?)/);
			ue = t && t[1] || "", de = -1 < e.stack.indexOf("\n    at") ? " (<anonymous>)" : -1 < e.stack.indexOf("@") ? "@unknown:0:0" : "";
		}
		return "\n" + ue + e + de;
	}
	var pe = !1;
	function me(e, t) {
		if (!e || pe) return "";
		pe = !0;
		var n = Error.prepareStackTrace;
		Error.prepareStackTrace = void 0;
		try {
			var r = { DetermineComponentFrameRoot: function() {
				try {
					if (t) {
						var n = function() {
							throw Error();
						};
						if (Object.defineProperty(n.prototype, "props", { set: function() {
							throw Error();
						} }), typeof Reflect == "object" && Reflect.construct) {
							try {
								Reflect.construct(n, []);
							} catch (e) {
								var r = e;
							}
							Reflect.construct(e, [], n);
						} else {
							try {
								n.call();
							} catch (e) {
								r = e;
							}
							e.call(n.prototype);
						}
					} else {
						try {
							throw Error();
						} catch (e) {
							r = e;
						}
						(n = e()) && typeof n.catch == "function" && n.catch(function() {});
					}
				} catch (e) {
					if (e && r && typeof e.stack == "string") return [e.stack, r.stack];
				}
				return [null, null];
			} };
			r.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
			var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, "name");
			i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
			var a = r.DetermineComponentFrameRoot(), o = a[0], s = a[1];
			if (o && s) {
				var c = o.split("\n"), l = s.split("\n");
				for (i = r = 0; r < c.length && !c[r].includes("DetermineComponentFrameRoot");) r++;
				for (; i < l.length && !l[i].includes("DetermineComponentFrameRoot");) i++;
				if (r === c.length || i === l.length) for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
				for (; 1 <= r && 0 <= i; r--, i--) if (c[r] !== l[i]) {
					if (r !== 1 || i !== 1) do
						if (r--, i--, 0 > i || c[r] !== l[i]) {
							var u = "\n" + c[r].replace(" at new ", " at ");
							return e.displayName && u.includes("<anonymous>") && (u = u.replace("<anonymous>", e.displayName)), u;
						}
					while (1 <= r && 0 <= i);
					break;
				}
			}
		} finally {
			pe = !1, Error.prepareStackTrace = n;
		}
		return (n = e ? e.displayName || e.name : "") ? fe(n) : "";
	}
	function he(e, t) {
		switch (e.tag) {
			case 26:
			case 27:
			case 5: return fe(e.type);
			case 16: return fe("Lazy");
			case 13: return e.child !== t && t !== null ? fe("Suspense Fallback") : fe("Suspense");
			case 19: return fe("SuspenseList");
			case 0:
			case 15: return me(e.type, !1);
			case 11: return me(e.type.render, !1);
			case 1: return me(e.type, !0);
			case 31: return fe("Activity");
			default: return "";
		}
	}
	function ge(e) {
		try {
			var t = "", n = null;
			do
				t += he(e, n), n = e, e = e.return;
			while (e);
			return t;
		} catch (e) {
			return "\nError generating stack: " + e.message + "\n" + e.stack;
		}
	}
	var _e = Object.prototype.hasOwnProperty, ve = n.unstable_scheduleCallback, ye = n.unstable_cancelCallback, be = n.unstable_shouldYield, xe = n.unstable_requestPaint, Se = n.unstable_now, Ce = n.unstable_getCurrentPriorityLevel, we = n.unstable_ImmediatePriority, Te = n.unstable_UserBlockingPriority, V = n.unstable_NormalPriority, Ee = n.unstable_LowPriority, De = n.unstable_IdlePriority, Oe = n.log, ke = n.unstable_setDisableYieldValue, Ae = null, je = null;
	function Me(e) {
		if (typeof Oe == "function" && ke(e), je && typeof je.setStrictMode == "function") try {
			je.setStrictMode(Ae, e);
		} catch {}
	}
	var Ne = Math.clz32 ? Math.clz32 : H, Fe = Math.log, Ie = Math.LN2;
	function H(e) {
		return e >>>= 0, e === 0 ? 32 : 31 - (Fe(e) / Ie | 0) | 0;
	}
	var U = 256, Le = 262144, Re = 4194304;
	function ze(e) {
		var t = e & 42;
		if (t !== 0) return t;
		switch (e & -e) {
			case 1: return 1;
			case 2: return 2;
			case 4: return 4;
			case 8: return 8;
			case 16: return 16;
			case 32: return 32;
			case 64: return 64;
			case 128: return 128;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072: return e & 261888;
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return e & 3932160;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return e & 62914560;
			case 67108864: return 67108864;
			case 134217728: return 134217728;
			case 268435456: return 268435456;
			case 536870912: return 536870912;
			case 1073741824: return 0;
			default: return e;
		}
	}
	function Be(e, t, n) {
		var r = e.pendingLanes;
		if (r === 0) return 0;
		var i = 0, a = e.suspendedLanes, o = e.pingedLanes;
		e = e.warmLanes;
		var s = r & 134217727;
		return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = ze(n))) : i = ze(o) : i = ze(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = ze(n))) : i = ze(o)) : i = ze(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i;
	}
	function Ve(e, t) {
		return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
	}
	function He(e, t) {
		switch (e) {
			case 1:
			case 2:
			case 4:
			case 8:
			case 64: return t + 250;
			case 16:
			case 32:
			case 128:
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152: return t + 5e3;
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432: return -1;
			case 67108864:
			case 134217728:
			case 268435456:
			case 536870912:
			case 1073741824: return -1;
			default: return -1;
		}
	}
	function Ue() {
		var e = Re;
		return Re <<= 1, !(Re & 62914560) && (Re = 4194304), e;
	}
	function We(e) {
		for (var t = [], n = 0; 31 > n; n++) t.push(e);
		return t;
	}
	function Ge(e, t) {
		e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
	}
	function Ke(e, t, n, r, i, a) {
		var o = e.pendingLanes;
		e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
		var s = e.entanglements, c = e.expirationTimes, l = e.hiddenUpdates;
		for (n = o & ~n; 0 < n;) {
			var u = 31 - Ne(n), d = 1 << u;
			s[u] = 0, c[u] = -1;
			var f = l[u];
			if (f !== null) for (l[u] = null, u = 0; u < f.length; u++) {
				var p = f[u];
				p !== null && (p.lane &= -536870913);
			}
			n &= ~d;
		}
		r !== 0 && qe(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t));
	}
	function qe(e, t, n) {
		e.pendingLanes |= t, e.suspendedLanes &= ~t;
		var r = 31 - Ne(t);
		e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930;
	}
	function Je(e, t) {
		var n = e.entangledLanes |= t;
		for (e = e.entanglements; n;) {
			var r = 31 - Ne(n), i = 1 << r;
			i & t | e[r] & t && (e[r] |= t), n &= ~i;
		}
	}
	function Ye(e, t) {
		var n = t & -t;
		return n = n & 42 ? 1 : Xe(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0;
	}
	function Xe(e) {
		switch (e) {
			case 2:
				e = 1;
				break;
			case 8:
				e = 4;
				break;
			case 32:
				e = 16;
				break;
			case 256:
			case 512:
			case 1024:
			case 2048:
			case 4096:
			case 8192:
			case 16384:
			case 32768:
			case 65536:
			case 131072:
			case 262144:
			case 524288:
			case 1048576:
			case 2097152:
			case 4194304:
			case 8388608:
			case 16777216:
			case 33554432:
				e = 128;
				break;
			case 268435456:
				e = 134217728;
				break;
			default: e = 0;
		}
		return e;
	}
	function Ze(e) {
		return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2;
	}
	function Qe() {
		var e = P.p;
		return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e;
	}
	function $e(e, t) {
		var n = P.p;
		try {
			return P.p = e, t();
		} finally {
			P.p = n;
		}
	}
	var et = Math.random().toString(36).slice(2), tt = "__reactFiber$" + et, nt = "__reactProps$" + et, rt = "__reactContainer$" + et, it = "__reactEvents$" + et, at = "__reactListeners$" + et, ot = "__reactHandles$" + et, st = "__reactResources$" + et, ct = "__reactMarker$" + et;
	function lt(e) {
		delete e[tt], delete e[nt], delete e[it], delete e[at], delete e[ot];
	}
	function ut(e) {
		var t = e[tt];
		if (t) return t;
		for (var n = e.parentNode; n;) {
			if (t = n[rt] || n[tt]) {
				if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = ff(e); e !== null;) {
					if (n = e[tt]) return n;
					e = ff(e);
				}
				return t;
			}
			e = n, n = e.parentNode;
		}
		return null;
	}
	function dt(e) {
		if (e = e[tt] || e[rt]) {
			var t = e.tag;
			if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e;
		}
		return null;
	}
	function ft(e) {
		var t = e.tag;
		if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
		throw Error(a(33));
	}
	function pt(e) {
		var t = e[st];
		return t ||= e[st] = {
			hoistableStyles: /* @__PURE__ */ new Map(),
			hoistableScripts: /* @__PURE__ */ new Map()
		}, t;
	}
	function mt(e) {
		e[ct] = !0;
	}
	var ht = /* @__PURE__ */ new Set(), gt = {};
	function _t(e, t) {
		vt(e, t), vt(e + "Capture", t);
	}
	function vt(e, t) {
		for (gt[e] = t, e = 0; e < t.length; e++) ht.add(t[e]);
	}
	var yt = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"), bt = {}, xt = {};
	function St(e) {
		return _e.call(xt, e) ? !0 : _e.call(bt, e) ? !1 : yt.test(e) ? xt[e] = !0 : (bt[e] = !0, !1);
	}
	function Ct(e, t, n) {
		if (St(t)) if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
					e.removeAttribute(t);
					return;
				case "boolean":
					var r = t.toLowerCase().slice(0, 5);
					if (r !== "data-" && r !== "aria-") {
						e.removeAttribute(t);
						return;
					}
			}
			e.setAttribute(t, "" + n);
		}
	}
	function wt(e, t, n) {
		if (n === null) e.removeAttribute(t);
		else {
			switch (typeof n) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(t);
					return;
			}
			e.setAttribute(t, "" + n);
		}
	}
	function Tt(e, t, n, r) {
		if (r === null) e.removeAttribute(n);
		else {
			switch (typeof r) {
				case "undefined":
				case "function":
				case "symbol":
				case "boolean":
					e.removeAttribute(n);
					return;
			}
			e.setAttributeNS(t, n, "" + r);
		}
	}
	function Et(e) {
		switch (typeof e) {
			case "bigint":
			case "boolean":
			case "number":
			case "string":
			case "undefined": return e;
			case "object": return e;
			default: return "";
		}
	}
	function Dt(e) {
		var t = e.type;
		return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
	}
	function Ot(e, t, n) {
		var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
		if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == "function" && typeof r.set == "function") {
			var i = r.get, a = r.set;
			return Object.defineProperty(e, t, {
				configurable: !0,
				get: function() {
					return i.call(this);
				},
				set: function(e) {
					n = "" + e, a.call(this, e);
				}
			}), Object.defineProperty(e, t, { enumerable: r.enumerable }), {
				getValue: function() {
					return n;
				},
				setValue: function(e) {
					n = "" + e;
				},
				stopTracking: function() {
					e._valueTracker = null, delete e[t];
				}
			};
		}
	}
	function kt(e) {
		if (!e._valueTracker) {
			var t = Dt(e) ? "checked" : "value";
			e._valueTracker = Ot(e, t, "" + e[t]);
		}
	}
	function At(e) {
		if (!e) return !1;
		var t = e._valueTracker;
		if (!t) return !0;
		var n = t.getValue(), r = "";
		return e && (r = Dt(e) ? e.checked ? "true" : "false" : e.value), e = r, e === n ? !1 : (t.setValue(e), !0);
	}
	function jt(e) {
		if (e ||= typeof document < "u" ? document : void 0, e === void 0) return null;
		try {
			return e.activeElement || e.body;
		} catch {
			return e.body;
		}
	}
	var Mt = /[\n"\\]/g;
	function Nt(e) {
		return e.replace(Mt, function(e) {
			return "\\" + e.charCodeAt(0).toString(16) + " ";
		});
	}
	function Pt(e, t, n, r, i, a, o, s) {
		e.name = "", o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" ? e.type = o : e.removeAttribute("type"), t == null ? o !== "submit" && o !== "reset" || e.removeAttribute("value") : o === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Et(t)) : e.value !== "" + Et(t) && (e.value = "" + Et(t)), t == null ? n == null ? r != null && e.removeAttribute("value") : It(e, o, Et(n)) : It(e, o, Et(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != "function" && typeof i != "symbol"), s != null && typeof s != "function" && typeof s != "symbol" && typeof s != "boolean" ? e.name = "" + Et(s) : e.removeAttribute("name");
	}
	function Ft(e, t, n, r, i, a, o, s) {
		if (a != null && typeof a != "function" && typeof a != "symbol" && typeof a != "boolean" && (e.type = a), t != null || n != null) {
			if (!(a !== "submit" && a !== "reset" || t != null)) {
				kt(e);
				return;
			}
			n = n == null ? "" : "" + Et(n), t = t == null ? n : "" + Et(t), s || t === e.value || (e.value = t), e.defaultValue = t;
		}
		r ??= i, r = typeof r != "function" && typeof r != "symbol" && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != "function" && typeof o != "symbol" && typeof o != "boolean" && (e.name = o), kt(e);
	}
	function It(e, t, n) {
		t === "number" && jt(e.ownerDocument) === e || e.defaultValue === "" + n || (e.defaultValue = "" + n);
	}
	function Lt(e, t, n, r) {
		if (e = e.options, t) {
			t = {};
			for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
			for (n = 0; n < e.length; n++) i = t.hasOwnProperty("$" + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0);
		} else {
			for (n = "" + Et(n), t = null, i = 0; i < e.length; i++) {
				if (e[i].value === n) {
					e[i].selected = !0, r && (e[i].defaultSelected = !0);
					return;
				}
				t !== null || e[i].disabled || (t = e[i]);
			}
			t !== null && (t.selected = !0);
		}
	}
	function Rt(e, t, n) {
		if (t != null && (t = "" + Et(t), t !== e.value && (e.value = t), n == null)) {
			e.defaultValue !== t && (e.defaultValue = t);
			return;
		}
		e.defaultValue = n == null ? "" : "" + Et(n);
	}
	function zt(e, t, n, r) {
		if (t == null) {
			if (r != null) {
				if (n != null) throw Error(a(92));
				if (ee(r)) {
					if (1 < r.length) throw Error(a(93));
					r = r[0];
				}
				n = r;
			}
			n ??= "", t = n;
		}
		n = Et(t), e.defaultValue = n, r = e.textContent, r === n && r !== "" && r !== null && (e.value = r), kt(e);
	}
	function Bt(e, t) {
		if (t) {
			var n = e.firstChild;
			if (n && n === e.lastChild && n.nodeType === 3) {
				n.nodeValue = t;
				return;
			}
		}
		e.textContent = t;
	}
	var Vt = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
	function Ht(e, t, n) {
		var r = t.indexOf("--") === 0;
		n == null || typeof n == "boolean" || n === "" ? r ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : r ? e.setProperty(t, n) : typeof n != "number" || n === 0 || Vt.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
	}
	function Ut(e, t, n) {
		if (t != null && typeof t != "object") throw Error(a(62));
		if (e = e.style, n != null) {
			for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf("--") === 0 ? e.setProperty(r, "") : r === "float" ? e.cssFloat = "" : e[r] = "");
			for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && Ht(e, i, r);
		} else for (var o in t) t.hasOwnProperty(o) && Ht(e, o, t[o]);
	}
	function Wt(e) {
		if (e.indexOf("-") === -1) return !1;
		switch (e) {
			case "annotation-xml":
			case "color-profile":
			case "font-face":
			case "font-face-src":
			case "font-face-uri":
			case "font-face-format":
			case "font-face-name":
			case "missing-glyph": return !1;
			default: return !0;
		}
	}
	var Gt = new Map([
		["acceptCharset", "accept-charset"],
		["htmlFor", "for"],
		["httpEquiv", "http-equiv"],
		["crossOrigin", "crossorigin"],
		["accentHeight", "accent-height"],
		["alignmentBaseline", "alignment-baseline"],
		["arabicForm", "arabic-form"],
		["baselineShift", "baseline-shift"],
		["capHeight", "cap-height"],
		["clipPath", "clip-path"],
		["clipRule", "clip-rule"],
		["colorInterpolation", "color-interpolation"],
		["colorInterpolationFilters", "color-interpolation-filters"],
		["colorProfile", "color-profile"],
		["colorRendering", "color-rendering"],
		["dominantBaseline", "dominant-baseline"],
		["enableBackground", "enable-background"],
		["fillOpacity", "fill-opacity"],
		["fillRule", "fill-rule"],
		["floodColor", "flood-color"],
		["floodOpacity", "flood-opacity"],
		["fontFamily", "font-family"],
		["fontSize", "font-size"],
		["fontSizeAdjust", "font-size-adjust"],
		["fontStretch", "font-stretch"],
		["fontStyle", "font-style"],
		["fontVariant", "font-variant"],
		["fontWeight", "font-weight"],
		["glyphName", "glyph-name"],
		["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
		["glyphOrientationVertical", "glyph-orientation-vertical"],
		["horizAdvX", "horiz-adv-x"],
		["horizOriginX", "horiz-origin-x"],
		["imageRendering", "image-rendering"],
		["letterSpacing", "letter-spacing"],
		["lightingColor", "lighting-color"],
		["markerEnd", "marker-end"],
		["markerMid", "marker-mid"],
		["markerStart", "marker-start"],
		["overlinePosition", "overline-position"],
		["overlineThickness", "overline-thickness"],
		["paintOrder", "paint-order"],
		["panose-1", "panose-1"],
		["pointerEvents", "pointer-events"],
		["renderingIntent", "rendering-intent"],
		["shapeRendering", "shape-rendering"],
		["stopColor", "stop-color"],
		["stopOpacity", "stop-opacity"],
		["strikethroughPosition", "strikethrough-position"],
		["strikethroughThickness", "strikethrough-thickness"],
		["strokeDasharray", "stroke-dasharray"],
		["strokeDashoffset", "stroke-dashoffset"],
		["strokeLinecap", "stroke-linecap"],
		["strokeLinejoin", "stroke-linejoin"],
		["strokeMiterlimit", "stroke-miterlimit"],
		["strokeOpacity", "stroke-opacity"],
		["strokeWidth", "stroke-width"],
		["textAnchor", "text-anchor"],
		["textDecoration", "text-decoration"],
		["textRendering", "text-rendering"],
		["transformOrigin", "transform-origin"],
		["underlinePosition", "underline-position"],
		["underlineThickness", "underline-thickness"],
		["unicodeBidi", "unicode-bidi"],
		["unicodeRange", "unicode-range"],
		["unitsPerEm", "units-per-em"],
		["vAlphabetic", "v-alphabetic"],
		["vHanging", "v-hanging"],
		["vIdeographic", "v-ideographic"],
		["vMathematical", "v-mathematical"],
		["vectorEffect", "vector-effect"],
		["vertAdvY", "vert-adv-y"],
		["vertOriginX", "vert-origin-x"],
		["vertOriginY", "vert-origin-y"],
		["wordSpacing", "word-spacing"],
		["writingMode", "writing-mode"],
		["xmlnsXlink", "xmlns:xlink"],
		["xHeight", "x-height"]
	]), Kt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
	function qt(e) {
		return Kt.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
	}
	function Jt() {}
	var Yt = null;
	function Xt(e) {
		return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
	}
	var Zt = null, Qt = null;
	function $t(e) {
		var t = dt(e);
		if (t && (e = t.stateNode)) {
			var n = e[nt] || null;
			a: switch (e = t.stateNode, t.type) {
				case "input":
					if (Pt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === "radio" && t != null) {
						for (n = e; n.parentNode;) n = n.parentNode;
						for (n = n.querySelectorAll("input[name=\"" + Nt("" + t) + "\"][type=\"radio\"]"), t = 0; t < n.length; t++) {
							var r = n[t];
							if (r !== e && r.form === e.form) {
								var i = r[nt] || null;
								if (!i) throw Error(a(90));
								Pt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name);
							}
						}
						for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && At(r);
					}
					break a;
				case "textarea":
					Rt(e, n.value, n.defaultValue);
					break a;
				case "select": t = n.value, t != null && Lt(e, !!n.multiple, t, !1);
			}
		}
	}
	var en = !1;
	function tn(e, t, n) {
		if (en) return e(t, n);
		en = !0;
		try {
			return e(t);
		} finally {
			if (en = !1, (Zt !== null || Qt !== null) && (bu(), Zt && (t = Zt, e = Qt, Qt = Zt = null, $t(t), e))) for (t = 0; t < e.length; t++) $t(e[t]);
		}
	}
	function nn(e, t) {
		var n = e.stateNode;
		if (n === null) return null;
		var r = n[nt] || null;
		if (r === null) return null;
		n = r[t];
		a: switch (t) {
			case "onClick":
			case "onClickCapture":
			case "onDoubleClick":
			case "onDoubleClickCapture":
			case "onMouseDown":
			case "onMouseDownCapture":
			case "onMouseMove":
			case "onMouseMoveCapture":
			case "onMouseUp":
			case "onMouseUpCapture":
			case "onMouseEnter":
				(r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
				break a;
			default: e = !1;
		}
		if (e) return null;
		if (n && typeof n != "function") throw Error(a(231, t, typeof n));
		return n;
	}
	var rn = !(typeof window > "u" || window.document === void 0 || window.document.createElement === void 0), an = !1;
	if (rn) try {
		var on = {};
		Object.defineProperty(on, "passive", { get: function() {
			an = !0;
		} }), window.addEventListener("test", on, on), window.removeEventListener("test", on, on);
	} catch {
		an = !1;
	}
	var sn = null, cn = null, ln = null;
	function un() {
		if (ln) return ln;
		var e, t = cn, n = t.length, r, i = "value" in sn ? sn.value : sn.textContent, a = i.length;
		for (e = 0; e < n && t[e] === i[e]; e++);
		var o = n - e;
		for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
		return ln = i.slice(e, 1 < r ? 1 - r : void 0);
	}
	function dn(e) {
		var t = e.keyCode;
		return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
	}
	function fn() {
		return !0;
	}
	function pn() {
		return !1;
	}
	function mn(e) {
		function t(t, n, r, i, a) {
			for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
			return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? fn : pn, this.isPropagationStopped = pn, this;
		}
		return p(t.prototype, {
			preventDefault: function() {
				this.defaultPrevented = !0;
				var e = this.nativeEvent;
				e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != "unknown" && (e.returnValue = !1), this.isDefaultPrevented = fn);
			},
			stopPropagation: function() {
				var e = this.nativeEvent;
				e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != "unknown" && (e.cancelBubble = !0), this.isPropagationStopped = fn);
			},
			persist: function() {},
			isPersistent: fn
		}), t;
	}
	var hn = {
		eventPhase: 0,
		bubbles: 0,
		cancelable: 0,
		timeStamp: function(e) {
			return e.timeStamp || Date.now();
		},
		defaultPrevented: 0,
		isTrusted: 0
	}, gn = mn(hn), _n = p({}, hn, {
		view: 0,
		detail: 0
	}), vn = mn(_n), yn, bn, xn, Sn = p({}, _n, {
		screenX: 0,
		screenY: 0,
		clientX: 0,
		clientY: 0,
		pageX: 0,
		pageY: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		getModifierState: Nn,
		button: 0,
		buttons: 0,
		relatedTarget: function(e) {
			return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
		},
		movementX: function(e) {
			return "movementX" in e ? e.movementX : (e !== xn && (xn && e.type === "mousemove" ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn);
		},
		movementY: function(e) {
			return "movementY" in e ? e.movementY : bn;
		}
	}), Cn = mn(Sn), wn = mn(p({}, Sn, { dataTransfer: 0 })), Tn = mn(p({}, _n, { relatedTarget: 0 })), En = mn(p({}, hn, {
		animationName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Dn = mn(p({}, hn, { clipboardData: function(e) {
		return "clipboardData" in e ? e.clipboardData : window.clipboardData;
	} })), On = mn(p({}, hn, { data: 0 })), kn = {
		Esc: "Escape",
		Spacebar: " ",
		Left: "ArrowLeft",
		Up: "ArrowUp",
		Right: "ArrowRight",
		Down: "ArrowDown",
		Del: "Delete",
		Win: "OS",
		Menu: "ContextMenu",
		Apps: "ContextMenu",
		Scroll: "ScrollLock",
		MozPrintableKey: "Unidentified"
	}, An = {
		8: "Backspace",
		9: "Tab",
		12: "Clear",
		13: "Enter",
		16: "Shift",
		17: "Control",
		18: "Alt",
		19: "Pause",
		20: "CapsLock",
		27: "Escape",
		32: " ",
		33: "PageUp",
		34: "PageDown",
		35: "End",
		36: "Home",
		37: "ArrowLeft",
		38: "ArrowUp",
		39: "ArrowRight",
		40: "ArrowDown",
		45: "Insert",
		46: "Delete",
		112: "F1",
		113: "F2",
		114: "F3",
		115: "F4",
		116: "F5",
		117: "F6",
		118: "F7",
		119: "F8",
		120: "F9",
		121: "F10",
		122: "F11",
		123: "F12",
		144: "NumLock",
		145: "ScrollLock",
		224: "Meta"
	}, jn = {
		Alt: "altKey",
		Control: "ctrlKey",
		Meta: "metaKey",
		Shift: "shiftKey"
	};
	function Mn(e) {
		var t = this.nativeEvent;
		return t.getModifierState ? t.getModifierState(e) : (e = jn[e]) ? !!t[e] : !1;
	}
	function Nn() {
		return Mn;
	}
	var Pn = mn(p({}, _n, {
		key: function(e) {
			if (e.key) {
				var t = kn[e.key] || e.key;
				if (t !== "Unidentified") return t;
			}
			return e.type === "keypress" ? (e = dn(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? An[e.keyCode] || "Unidentified" : "";
		},
		code: 0,
		location: 0,
		ctrlKey: 0,
		shiftKey: 0,
		altKey: 0,
		metaKey: 0,
		repeat: 0,
		locale: 0,
		getModifierState: Nn,
		charCode: function(e) {
			return e.type === "keypress" ? dn(e) : 0;
		},
		keyCode: function(e) {
			return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		},
		which: function(e) {
			return e.type === "keypress" ? dn(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
		}
	})), Fn = mn(p({}, Sn, {
		pointerId: 0,
		width: 0,
		height: 0,
		pressure: 0,
		tangentialPressure: 0,
		tiltX: 0,
		tiltY: 0,
		twist: 0,
		pointerType: 0,
		isPrimary: 0
	})), In = mn(p({}, _n, {
		touches: 0,
		targetTouches: 0,
		changedTouches: 0,
		altKey: 0,
		metaKey: 0,
		ctrlKey: 0,
		shiftKey: 0,
		getModifierState: Nn
	})), Ln = mn(p({}, hn, {
		propertyName: 0,
		elapsedTime: 0,
		pseudoElement: 0
	})), Rn = mn(p({}, Sn, {
		deltaX: function(e) {
			return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
		},
		deltaY: function(e) {
			return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
		},
		deltaZ: 0,
		deltaMode: 0
	})), zn = mn(p({}, hn, {
		newState: 0,
		oldState: 0
	})), Bn = [
		9,
		13,
		27,
		32
	], Vn = rn && "CompositionEvent" in window, Hn = null;
	rn && "documentMode" in document && (Hn = document.documentMode);
	var Un = rn && "TextEvent" in window && !Hn, Wn = rn && (!Vn || Hn && 8 < Hn && 11 >= Hn), Gn = " ", Kn = !1;
	function qn(e, t) {
		switch (e) {
			case "keyup": return Bn.indexOf(t.keyCode) !== -1;
			case "keydown": return t.keyCode !== 229;
			case "keypress":
			case "mousedown":
			case "focusout": return !0;
			default: return !1;
		}
	}
	function Jn(e) {
		return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
	}
	var Yn = !1;
	function Xn(e, t) {
		switch (e) {
			case "compositionend": return Jn(t);
			case "keypress": return t.which === 32 ? (Kn = !0, Gn) : null;
			case "textInput": return e = t.data, e === Gn && Kn ? null : e;
			default: return null;
		}
	}
	function Zn(e, t) {
		if (Yn) return e === "compositionend" || !Vn && qn(e, t) ? (e = un(), ln = cn = sn = null, Yn = !1, e) : null;
		switch (e) {
			case "paste": return null;
			case "keypress":
				if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
					if (t.char && 1 < t.char.length) return t.char;
					if (t.which) return String.fromCharCode(t.which);
				}
				return null;
			case "compositionend": return Wn && t.locale !== "ko" ? null : t.data;
			default: return null;
		}
	}
	var Qn = {
		color: !0,
		date: !0,
		datetime: !0,
		"datetime-local": !0,
		email: !0,
		month: !0,
		number: !0,
		password: !0,
		range: !0,
		search: !0,
		tel: !0,
		text: !0,
		time: !0,
		url: !0,
		week: !0
	};
	function $n(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t === "input" ? !!Qn[e.type] : t === "textarea";
	}
	function er(e, t, n, r) {
		Zt ? Qt ? Qt.push(r) : Qt = [r] : Zt = r, t = Ed(t, "onChange"), 0 < t.length && (n = new gn("onChange", "change", null, n, r), e.push({
			event: n,
			listeners: t
		}));
	}
	var tr = null, nr = null;
	function rr(e) {
		yd(e, 0);
	}
	function ir(e) {
		if (At(ft(e))) return e;
	}
	function ar(e, t) {
		if (e === "change") return t;
	}
	var or = !1;
	if (rn) {
		var sr;
		if (rn) {
			var cr = "oninput" in document;
			if (!cr) {
				var lr = document.createElement("div");
				lr.setAttribute("oninput", "return;"), cr = typeof lr.oninput == "function";
			}
			sr = cr;
		} else sr = !1;
		or = sr && (!document.documentMode || 9 < document.documentMode);
	}
	function ur() {
		tr && (tr.detachEvent("onpropertychange", dr), nr = tr = null);
	}
	function dr(e) {
		if (e.propertyName === "value" && ir(nr)) {
			var t = [];
			er(t, nr, e, Xt(e)), tn(rr, t);
		}
	}
	function fr(e, t, n) {
		e === "focusin" ? (ur(), tr = t, nr = n, tr.attachEvent("onpropertychange", dr)) : e === "focusout" && ur();
	}
	function pr(e) {
		if (e === "selectionchange" || e === "keyup" || e === "keydown") return ir(nr);
	}
	function mr(e, t) {
		if (e === "click") return ir(t);
	}
	function hr(e, t) {
		if (e === "input" || e === "change") return ir(t);
	}
	function gr(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var _r = typeof Object.is == "function" ? Object.is : gr;
	function vr(e, t) {
		if (_r(e, t)) return !0;
		if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
		var n = Object.keys(e), r = Object.keys(t);
		if (n.length !== r.length) return !1;
		for (r = 0; r < n.length; r++) {
			var i = n[r];
			if (!_e.call(t, i) || !_r(e[i], t[i])) return !1;
		}
		return !0;
	}
	function yr(e) {
		for (; e && e.firstChild;) e = e.firstChild;
		return e;
	}
	function br(e, t) {
		var n = yr(e);
		e = 0;
		for (var r; n;) {
			if (n.nodeType === 3) {
				if (r = e + n.textContent.length, e <= t && r >= t) return {
					node: n,
					offset: t - e
				};
				e = r;
			}
			a: {
				for (; n;) {
					if (n.nextSibling) {
						n = n.nextSibling;
						break a;
					}
					n = n.parentNode;
				}
				n = void 0;
			}
			n = yr(n);
		}
	}
	function xr(e, t) {
		return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? xr(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
	}
	function Sr(e) {
		e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
		for (var t = jt(e.document); t instanceof e.HTMLIFrameElement;) {
			try {
				var n = typeof t.contentWindow.location.href == "string";
			} catch {
				n = !1;
			}
			if (n) e = t.contentWindow;
			else break;
			t = jt(e.document);
		}
		return t;
	}
	function Cr(e) {
		var t = e && e.nodeName && e.nodeName.toLowerCase();
		return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
	}
	var wr = rn && "documentMode" in document && 11 >= document.documentMode, Tr = null, Er = null, Dr = null, Or = !1;
	function kr(e, t, n) {
		var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
		Or || Tr == null || Tr !== jt(r) || (r = Tr, "selectionStart" in r && Cr(r) ? r = {
			start: r.selectionStart,
			end: r.selectionEnd
		} : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
			anchorNode: r.anchorNode,
			anchorOffset: r.anchorOffset,
			focusNode: r.focusNode,
			focusOffset: r.focusOffset
		}), Dr && vr(Dr, r) || (Dr = r, r = Ed(Er, "onSelect"), 0 < r.length && (t = new gn("onSelect", "select", null, t, n), e.push({
			event: t,
			listeners: r
		}), t.target = Tr)));
	}
	function Ar(e, t) {
		var n = {};
		return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
	}
	var jr = {
		animationend: Ar("Animation", "AnimationEnd"),
		animationiteration: Ar("Animation", "AnimationIteration"),
		animationstart: Ar("Animation", "AnimationStart"),
		transitionrun: Ar("Transition", "TransitionRun"),
		transitionstart: Ar("Transition", "TransitionStart"),
		transitioncancel: Ar("Transition", "TransitionCancel"),
		transitionend: Ar("Transition", "TransitionEnd")
	}, Mr = {}, Nr = {};
	rn && (Nr = document.createElement("div").style, "AnimationEvent" in window || (delete jr.animationend.animation, delete jr.animationiteration.animation, delete jr.animationstart.animation), "TransitionEvent" in window || delete jr.transitionend.transition);
	function Pr(e) {
		if (Mr[e]) return Mr[e];
		if (!jr[e]) return e;
		var t = jr[e], n;
		for (n in t) if (t.hasOwnProperty(n) && n in Nr) return Mr[e] = t[n];
		return e;
	}
	var Fr = Pr("animationend"), Ir = Pr("animationiteration"), Lr = Pr("animationstart"), Rr = Pr("transitionrun"), zr = Pr("transitionstart"), Br = Pr("transitioncancel"), Vr = Pr("transitionend"), Hr = /* @__PURE__ */ new Map(), Ur = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
	Ur.push("scrollEnd");
	function Wr(e, t) {
		Hr.set(e, t), _t(t, [e]);
	}
	var Gr = typeof reportError == "function" ? reportError : function(e) {
		if (typeof window == "object" && typeof window.ErrorEvent == "function") {
			var t = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: typeof e == "object" && e && typeof e.message == "string" ? String(e.message) : String(e),
				error: e
			});
			if (!window.dispatchEvent(t)) return;
		} else if (typeof process == "object" && typeof process.emit == "function") {
			process.emit("uncaughtException", e);
			return;
		}
		console.error(e);
	}, Kr = [], qr = 0, Jr = 0;
	function Yr() {
		for (var e = qr, t = Jr = qr = 0; t < e;) {
			var n = Kr[t];
			Kr[t++] = null;
			var r = Kr[t];
			Kr[t++] = null;
			var i = Kr[t];
			Kr[t++] = null;
			var a = Kr[t];
			if (Kr[t++] = null, r !== null && i !== null) {
				var o = r.pending;
				o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i;
			}
			a !== 0 && $r(n, i, a);
		}
	}
	function Xr(e, t, n, r) {
		Kr[qr++] = e, Kr[qr++] = t, Kr[qr++] = n, Kr[qr++] = r, Jr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r);
	}
	function Zr(e, t, n, r) {
		return Xr(e, t, n, r), ei(e);
	}
	function Qr(e, t) {
		return Xr(e, null, null, t), ei(e);
	}
	function $r(e, t, n) {
		e.lanes |= n;
		var r = e.alternate;
		r !== null && (r.lanes |= n);
		for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
		return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - Ne(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null;
	}
	function ei(e) {
		if (50 < fu) throw fu = 0, pu = null, Error(a(185));
		for (var t = e.return; t !== null;) e = t, t = e.return;
		return e.tag === 3 ? e.stateNode : null;
	}
	var ti = {};
	function ni(e, t, n, r) {
		this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
	}
	function ri(e, t, n, r) {
		return new ni(e, t, n, r);
	}
	function ii(e) {
		return e = e.prototype, !(!e || !e.isReactComponent);
	}
	function ai(e, t) {
		var n = e.alternate;
		return n === null ? (n = ri(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
	}
	function oi(e, t) {
		e.flags &= 65011714;
		var n = e.alternate;
		return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
			lanes: t.lanes,
			firstContext: t.firstContext
		}), e;
	}
	function si(e, t, n, r, i, o) {
		var s = 0;
		if (r = e, typeof e == "function") ii(e) && (s = 1);
		else if (typeof e == "string") s = Uf(e, n, B.current) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
		else a: switch (e) {
			case D: return e = ri(31, n, t, i), e.elementType = D, e.lanes = o, e;
			case _: return ci(n.children, i, o, t);
			case v:
				s = 8, i |= 24;
				break;
			case y: return e = ri(12, n, t, i | 2), e.elementType = y, e.lanes = o, e;
			case C: return e = ri(13, n, t, i), e.elementType = C, e.lanes = o, e;
			case w: return e = ri(19, n, t, i), e.elementType = w, e.lanes = o, e;
			default:
				if (typeof e == "object" && e) switch (e.$$typeof) {
					case x:
						s = 10;
						break a;
					case b:
						s = 9;
						break a;
					case S:
						s = 11;
						break a;
					case T:
						s = 14;
						break a;
					case E:
						s = 16, r = null;
						break a;
				}
				s = 29, n = Error(a(130, e === null ? "null" : typeof e, "")), r = null;
		}
		return t = ri(s, n, t, i), t.elementType = e, t.type = r, t.lanes = o, t;
	}
	function ci(e, t, n, r) {
		return e = ri(7, e, r, t), e.lanes = n, e;
	}
	function li(e, t, n) {
		return e = ri(6, e, null, t), e.lanes = n, e;
	}
	function ui(e) {
		var t = ri(18, null, null, 0);
		return t.stateNode = e, t;
	}
	function di(e, t, n) {
		return t = ri(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
			containerInfo: e.containerInfo,
			pendingChildren: null,
			implementation: e.implementation
		}, t;
	}
	var fi = /* @__PURE__ */ new WeakMap();
	function pi(e, t) {
		if (typeof e == "object" && e) {
			var n = fi.get(e);
			return n === void 0 ? (t = {
				value: e,
				source: t,
				stack: ge(t)
			}, fi.set(e, t), t) : n;
		}
		return {
			value: e,
			source: t,
			stack: ge(t)
		};
	}
	var mi = [], hi = 0, gi = null, _i = 0, vi = [], yi = 0, bi = null, xi = 1, Si = "";
	function Ci(e, t) {
		mi[hi++] = _i, mi[hi++] = gi, gi = e, _i = t;
	}
	function wi(e, t, n) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, bi = e;
		var r = xi;
		e = Si;
		var i = 32 - Ne(r) - 1;
		r &= ~(1 << i), n += 1;
		var a = 32 - Ne(t) + i;
		if (30 < a) {
			var o = i - i % 5;
			a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, xi = 1 << 32 - Ne(t) + i | n << i | r, Si = a + e;
		} else xi = 1 << a | n << i | r, Si = e;
	}
	function Ti(e) {
		e.return !== null && (Ci(e, 1), wi(e, 1, 0));
	}
	function Ei(e) {
		for (; e === gi;) gi = mi[--hi], mi[hi] = null, _i = mi[--hi], mi[hi] = null;
		for (; e === bi;) bi = vi[--yi], vi[yi] = null, Si = vi[--yi], vi[yi] = null, xi = vi[--yi], vi[yi] = null;
	}
	function Di(e, t) {
		vi[yi++] = xi, vi[yi++] = Si, vi[yi++] = bi, xi = t.id, Si = t.overflow, bi = e;
	}
	var Oi = null, ki = null, W = !1, Ai = null, ji = !1, Mi = Error(a(519));
	function Ni(e) {
		throw zi(pi(Error(a(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", "")), e)), Mi;
	}
	function Pi(e) {
		var t = e.stateNode, n = e.type, r = e.memoizedProps;
		switch (t[tt] = e, t[nt] = r, n) {
			case "dialog":
				Q("cancel", t), Q("close", t);
				break;
			case "iframe":
			case "object":
			case "embed":
				Q("load", t);
				break;
			case "video":
			case "audio":
				for (n = 0; n < _d.length; n++) Q(_d[n], t);
				break;
			case "source":
				Q("error", t);
				break;
			case "img":
			case "image":
			case "link":
				Q("error", t), Q("load", t);
				break;
			case "details":
				Q("toggle", t);
				break;
			case "input":
				Q("invalid", t), Ft(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
				break;
			case "select":
				Q("invalid", t);
				break;
			case "textarea": Q("invalid", t), zt(t, r.value, r.defaultValue, r.children);
		}
		n = r.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || !0 === r.suppressHydrationWarning || Md(t.textContent, n) ? (r.popover != null && (Q("beforetoggle", t), Q("toggle", t)), r.onScroll != null && Q("scroll", t), r.onScrollEnd != null && Q("scrollend", t), r.onClick != null && (t.onclick = Jt), t = !0) : t = !1, t || Ni(e, !0);
	}
	function Fi(e) {
		for (Oi = e.return; Oi;) switch (Oi.tag) {
			case 5:
			case 31:
			case 13:
				ji = !1;
				return;
			case 27:
			case 3:
				ji = !0;
				return;
			default: Oi = Oi.return;
		}
	}
	function Ii(e) {
		if (e !== Oi) return !1;
		if (!W) return Fi(e), W = !0, !1;
		var t = e.tag, n;
		if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Wd(e.type, e.memoizedProps)), n = !n), n && ki && Ni(e), Fi(e), t === 13) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			ki = df(e);
		} else if (t === 31) {
			if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(317));
			ki = df(e);
		} else t === 27 ? (t = ki, Qd(e.type) ? (e = uf, uf = null, ki = e) : ki = t) : ki = Oi ? lf(e.stateNode.nextSibling) : null;
		return !0;
	}
	function Li() {
		ki = Oi = null, W = !1;
	}
	function Ri() {
		var e = Ai;
		return e !== null && (Ql === null ? Ql = e : Ql.push.apply(Ql, e), Ai = null), e;
	}
	function zi(e) {
		Ai === null ? Ai = [e] : Ai.push(e);
	}
	var Bi = L(null), Vi = null, Hi = null;
	function Ui(e, t, n) {
		z(Bi, t._currentValue), t._currentValue = n;
	}
	function Wi(e) {
		e._currentValue = Bi.current, R(Bi);
	}
	function Gi(e, t, n) {
		for (; e !== null;) {
			var r = e.alternate;
			if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
			e = e.return;
		}
	}
	function Ki(e, t, n, r) {
		var i = e.child;
		for (i !== null && (i.return = e); i !== null;) {
			var o = i.dependencies;
			if (o !== null) {
				var s = i.child;
				o = o.firstContext;
				a: for (; o !== null;) {
					var c = o;
					o = i;
					for (var l = 0; l < t.length; l++) if (c.context === t[l]) {
						o.lanes |= n, c = o.alternate, c !== null && (c.lanes |= n), Gi(o.return, n, e), r || (s = null);
						break a;
					}
					o = c.next;
				}
			} else if (i.tag === 18) {
				if (s = i.return, s === null) throw Error(a(341));
				s.lanes |= n, o = s.alternate, o !== null && (o.lanes |= n), Gi(s, n, e), s = null;
			} else s = i.child;
			if (s !== null) s.return = i;
			else for (s = i; s !== null;) {
				if (s === e) {
					s = null;
					break;
				}
				if (i = s.sibling, i !== null) {
					i.return = s.return, s = i;
					break;
				}
				s = s.return;
			}
			i = s;
		}
	}
	function qi(e, t, n, r) {
		e = null;
		for (var i = t, o = !1; i !== null;) {
			if (!o) {
				if (i.flags & 524288) o = !0;
				else if (i.flags & 262144) break;
			}
			if (i.tag === 10) {
				var s = i.alternate;
				if (s === null) throw Error(a(387));
				if (s = s.memoizedProps, s !== null) {
					var c = i.type;
					_r(i.pendingProps.value, s.value) || (e === null ? e = [c] : e.push(c));
				}
			} else if (i === ie.current) {
				if (s = i.alternate, s === null) throw Error(a(387));
				s.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf));
			}
			i = i.return;
		}
		e !== null && Ki(t, e, n, r), t.flags |= 262144;
	}
	function Ji(e) {
		for (e = e.firstContext; e !== null;) {
			if (!_r(e.context._currentValue, e.memoizedValue)) return !0;
			e = e.next;
		}
		return !1;
	}
	function Yi(e) {
		Vi = e, Hi = null, e = e.dependencies, e !== null && (e.firstContext = null);
	}
	function Xi(e) {
		return Qi(Vi, e);
	}
	function Zi(e, t) {
		return Vi === null && Yi(e), Qi(e, t);
	}
	function Qi(e, t) {
		var n = t._currentValue;
		if (t = {
			context: t,
			memoizedValue: n,
			next: null
		}, Hi === null) {
			if (e === null) throw Error(a(308));
			Hi = t, e.dependencies = {
				lanes: 0,
				firstContext: t
			}, e.flags |= 524288;
		} else Hi = Hi.next = t;
		return n;
	}
	var $i = typeof AbortController < "u" ? AbortController : function() {
		var e = [], t = this.signal = {
			aborted: !1,
			addEventListener: function(t, n) {
				e.push(n);
			}
		};
		this.abort = function() {
			t.aborted = !0, e.forEach(function(e) {
				return e();
			});
		};
	}, ea = n.unstable_scheduleCallback, ta = n.unstable_NormalPriority, na = {
		$$typeof: x,
		Consumer: null,
		Provider: null,
		_currentValue: null,
		_currentValue2: null,
		_threadCount: 0
	};
	function ra() {
		return {
			controller: new $i(),
			data: /* @__PURE__ */ new Map(),
			refCount: 0
		};
	}
	function ia(e) {
		e.refCount--, e.refCount === 0 && ea(ta, function() {
			e.controller.abort();
		});
	}
	var aa = null, oa = 0, sa = 0, ca = null;
	function la(e, t) {
		if (aa === null) {
			var n = aa = [];
			oa = 0, sa = dd(), ca = {
				status: "pending",
				value: void 0,
				then: function(e) {
					n.push(e);
				}
			};
		}
		return oa++, t.then(ua, ua), t;
	}
	function ua() {
		if (--oa === 0 && aa !== null) {
			ca !== null && (ca.status = "fulfilled");
			var e = aa;
			aa = null, sa = 0, ca = null;
			for (var t = 0; t < e.length; t++) (0, e[t])();
		}
	}
	function da(e, t) {
		var n = [], r = {
			status: "pending",
			value: null,
			reason: null,
			then: function(e) {
				n.push(e);
			}
		};
		return e.then(function() {
			r.status = "fulfilled", r.value = t;
			for (var e = 0; e < n.length; e++) (0, n[e])(t);
		}, function(e) {
			for (r.status = "rejected", r.reason = e, e = 0; e < n.length; e++) (0, n[e])(void 0);
		}), r;
	}
	var fa = N.S;
	N.S = function(e, t) {
		tu = Se(), typeof t == "object" && t && typeof t.then == "function" && la(e, t), fa !== null && fa(e, t);
	};
	var pa = L(null);
	function ma() {
		var e = pa.current;
		return e === null ? zl.pooledCache : e;
	}
	function ha(e, t) {
		t === null ? z(pa, pa.current) : z(pa, t.pool);
	}
	function ga() {
		var e = ma();
		return e === null ? null : {
			parent: na._currentValue,
			pool: e
		};
	}
	var _a = Error(a(460)), va = Error(a(474)), ya = Error(a(542)), ba = { then: function() {} };
	function xa(e) {
		return e = e.status, e === "fulfilled" || e === "rejected";
	}
	function Sa(e, t, n) {
		switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Jt, Jt), t = n), t.status) {
			case "fulfilled": return t.value;
			case "rejected": throw e = t.reason, Ea(e), e;
			default:
				if (typeof t.status == "string") t.then(Jt, Jt);
				else {
					if (e = zl, e !== null && 100 < e.shellSuspendCounter) throw Error(a(482));
					e = t, e.status = "pending", e.then(function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "fulfilled", n.value = e;
						}
					}, function(e) {
						if (t.status === "pending") {
							var n = t;
							n.status = "rejected", n.reason = e;
						}
					});
				}
				switch (t.status) {
					case "fulfilled": return t.value;
					case "rejected": throw e = t.reason, Ea(e), e;
				}
				throw wa = t, _a;
		}
	}
	function Ca(e) {
		try {
			var t = e._init;
			return t(e._payload);
		} catch (e) {
			throw typeof e == "object" && e && typeof e.then == "function" ? (wa = e, _a) : e;
		}
	}
	var wa = null;
	function Ta() {
		if (wa === null) throw Error(a(459));
		var e = wa;
		return wa = null, e;
	}
	function Ea(e) {
		if (e === _a || e === ya) throw Error(a(483));
	}
	var Da = null, Oa = 0;
	function ka(e) {
		var t = Oa;
		return Oa += 1, Da === null && (Da = []), Sa(Da, e, t);
	}
	function Aa(e, t) {
		t = t.props.ref, e.ref = t === void 0 ? null : t;
	}
	function ja(e, t) {
		throw t.$$typeof === m ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(a(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e)));
	}
	function Ma(e) {
		function t(t, n) {
			if (e) {
				var r = t.deletions;
				r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n);
			}
		}
		function n(n, r) {
			if (!e) return null;
			for (; r !== null;) t(n, r), r = r.sibling;
			return null;
		}
		function r(e) {
			for (var t = /* @__PURE__ */ new Map(); e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
			return t;
		}
		function i(e, t) {
			return e = ai(e, t), e.index = 0, e.sibling = null, e;
		}
		function o(t, n, r) {
			return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n);
		}
		function s(t) {
			return e && t.alternate === null && (t.flags |= 67108866), t;
		}
		function c(e, t, n, r) {
			return t === null || t.tag !== 6 ? (t = li(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function l(e, t, n, r) {
			var a = n.type;
			return a === _ ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == "object" && a && a.$$typeof === E && Ca(a) === t.type) ? (t = i(t, n.props), Aa(t, n), t.return = e, t) : (t = si(n.type, n.key, n.props, null, e.mode, r), Aa(t, n), t.return = e, t);
		}
		function u(e, t, n, r) {
			return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = di(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t);
		}
		function d(e, t, n, r, a) {
			return t === null || t.tag !== 7 ? (t = ci(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t);
		}
		function f(e, t, n) {
			if (typeof t == "string" && t !== "" || typeof t == "number" || typeof t == "bigint") return t = li("" + t, e.mode, n), t.return = e, t;
			if (typeof t == "object" && t) {
				switch (t.$$typeof) {
					case h: return n = si(t.type, t.key, t.props, null, e.mode, n), Aa(n, t), n.return = e, n;
					case g: return t = di(t, e.mode, n), t.return = e, t;
					case E: return t = Ca(t), f(e, t, n);
				}
				if (ee(t) || A(t)) return t = ci(t, e.mode, n, null), t.return = e, t;
				if (typeof t.then == "function") return f(e, ka(t), n);
				if (t.$$typeof === x) return f(e, Zi(e, t), n);
				ja(e, t);
			}
			return null;
		}
		function p(e, t, n, r) {
			var i = t === null ? null : t.key;
			if (typeof n == "string" && n !== "" || typeof n == "number" || typeof n == "bigint") return i === null ? c(e, t, "" + n, r) : null;
			if (typeof n == "object" && n) {
				switch (n.$$typeof) {
					case h: return n.key === i ? l(e, t, n, r) : null;
					case g: return n.key === i ? u(e, t, n, r) : null;
					case E: return n = Ca(n), p(e, t, n, r);
				}
				if (ee(n) || A(n)) return i === null ? d(e, t, n, r, null) : null;
				if (typeof n.then == "function") return p(e, t, ka(n), r);
				if (n.$$typeof === x) return p(e, t, Zi(e, n), r);
				ja(e, n);
			}
			return null;
		}
		function m(e, t, n, r, i) {
			if (typeof r == "string" && r !== "" || typeof r == "number" || typeof r == "bigint") return e = e.get(n) || null, c(t, e, "" + r, i);
			if (typeof r == "object" && r) {
				switch (r.$$typeof) {
					case h: return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
					case g: return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
					case E: return r = Ca(r), m(e, t, n, r, i);
				}
				if (ee(r) || A(r)) return e = e.get(n) || null, d(t, e, r, i, null);
				if (typeof r.then == "function") return m(e, t, n, ka(r), i);
				if (r.$$typeof === x) return m(e, t, n, Zi(t, r), i);
				ja(t, r);
			}
			return null;
		}
		function v(i, a, s, c) {
			for (var l = null, u = null, d = a, h = a = 0, g = null; d !== null && h < s.length; h++) {
				d.index > h ? (g = d, d = null) : g = d.sibling;
				var _ = p(i, d, s[h], c);
				if (_ === null) {
					d === null && (d = g);
					break;
				}
				e && d && _.alternate === null && t(i, d), a = o(_, a, h), u === null ? l = _ : u.sibling = _, u = _, d = g;
			}
			if (h === s.length) return n(i, d), W && Ci(i, h), l;
			if (d === null) {
				for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (a = o(d, a, h), u === null ? l = d : u.sibling = d, u = d);
				return W && Ci(i, h), l;
			}
			for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), a = o(g, a, h), u === null ? l = g : u.sibling = g, u = g);
			return e && d.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, h), l;
		}
		function y(i, s, c, l) {
			if (c == null) throw Error(a(151));
			for (var u = null, d = null, h = s, g = s = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
				h.index > g ? (_ = h, h = null) : _ = h.sibling;
				var y = p(i, h, v.value, l);
				if (y === null) {
					h === null && (h = _);
					break;
				}
				e && h && y.alternate === null && t(i, h), s = o(y, s, g), d === null ? u = y : d.sibling = y, d = y, h = _;
			}
			if (v.done) return n(i, h), W && Ci(i, g), u;
			if (h === null) {
				for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
				return W && Ci(i, g), u;
			}
			for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), s = o(v, s, g), d === null ? u = v : d.sibling = v, d = v);
			return e && h.forEach(function(e) {
				return t(i, e);
			}), W && Ci(i, g), u;
		}
		function b(e, r, o, c) {
			if (typeof o == "object" && o && o.type === _ && o.key === null && (o = o.props.children), typeof o == "object" && o) {
				switch (o.$$typeof) {
					case h:
						a: {
							for (var l = o.key; r !== null;) {
								if (r.key === l) {
									if (l = o.type, l === _) {
										if (r.tag === 7) {
											n(e, r.sibling), c = i(r, o.props.children), c.return = e, e = c;
											break a;
										}
									} else if (r.elementType === l || typeof l == "object" && l && l.$$typeof === E && Ca(l) === r.type) {
										n(e, r.sibling), c = i(r, o.props), Aa(c, o), c.return = e, e = c;
										break a;
									}
									n(e, r);
									break;
								} else t(e, r);
								r = r.sibling;
							}
							o.type === _ ? (c = ci(o.props.children, e.mode, c, o.key), c.return = e, e = c) : (c = si(o.type, o.key, o.props, null, e.mode, c), Aa(c, o), c.return = e, e = c);
						}
						return s(e);
					case g:
						a: {
							for (l = o.key; r !== null;) {
								if (r.key === l) if (r.tag === 4 && r.stateNode.containerInfo === o.containerInfo && r.stateNode.implementation === o.implementation) {
									n(e, r.sibling), c = i(r, o.children || []), c.return = e, e = c;
									break a;
								} else {
									n(e, r);
									break;
								}
								else t(e, r);
								r = r.sibling;
							}
							c = di(o, e.mode, c), c.return = e, e = c;
						}
						return s(e);
					case E: return o = Ca(o), b(e, r, o, c);
				}
				if (ee(o)) return v(e, r, o, c);
				if (A(o)) {
					if (l = A(o), typeof l != "function") throw Error(a(150));
					return o = l.call(o), y(e, r, o, c);
				}
				if (typeof o.then == "function") return b(e, r, ka(o), c);
				if (o.$$typeof === x) return b(e, r, Zi(e, o), c);
				ja(e, o);
			}
			return typeof o == "string" && o !== "" || typeof o == "number" || typeof o == "bigint" ? (o = "" + o, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, o), c.return = e, e = c) : (n(e, r), c = li(o, e.mode, c), c.return = e, e = c), s(e)) : n(e, r);
		}
		return function(e, t, n, r) {
			try {
				Oa = 0;
				var i = b(e, t, n, r);
				return Da = null, i;
			} catch (t) {
				if (t === _a || t === ya) throw t;
				var a = ri(29, t, null, e.mode);
				return a.lanes = r, a.return = e, a;
			}
		};
	}
	var Na = Ma(!0), Pa = Ma(!1), Fa = !1;
	function Ia(e) {
		e.updateQueue = {
			baseState: e.memoizedState,
			firstBaseUpdate: null,
			lastBaseUpdate: null,
			shared: {
				pending: null,
				lanes: 0,
				hiddenCallbacks: null
			},
			callbacks: null
		};
	}
	function La(e, t) {
		e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
			baseState: e.baseState,
			firstBaseUpdate: e.firstBaseUpdate,
			lastBaseUpdate: e.lastBaseUpdate,
			shared: e.shared,
			callbacks: null
		});
	}
	function Ra(e) {
		return {
			lane: e,
			tag: 0,
			payload: null,
			callback: null,
			next: null
		};
	}
	function za(e, t, n) {
		var r = e.updateQueue;
		if (r === null) return null;
		if (r = r.shared, K & 2) {
			var i = r.pending;
			return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = ei(e), $r(e, null, n), t;
		}
		return Xr(e, r, t, n), ei(e);
	}
	function Ba(e, t, n) {
		if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Je(e, n);
		}
	}
	function Va(e, t) {
		var n = e.updateQueue, r = e.alternate;
		if (r !== null && (r = r.updateQueue, n === r)) {
			var i = null, a = null;
			if (n = n.firstBaseUpdate, n !== null) {
				do {
					var o = {
						lane: n.lane,
						tag: n.tag,
						payload: n.payload,
						callback: null,
						next: null
					};
					a === null ? i = a = o : a = a.next = o, n = n.next;
				} while (n !== null);
				a === null ? i = a = t : a = a.next = t;
			} else i = a = t;
			n = {
				baseState: r.baseState,
				firstBaseUpdate: i,
				lastBaseUpdate: a,
				shared: r.shared,
				callbacks: r.callbacks
			}, e.updateQueue = n;
			return;
		}
		e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
	}
	var Ha = !1;
	function Ua() {
		if (Ha) {
			var e = ca;
			if (e !== null) throw e;
		}
	}
	function Wa(e, t, n, r) {
		Ha = !1;
		var i = e.updateQueue;
		Fa = !1;
		var a = i.firstBaseUpdate, o = i.lastBaseUpdate, s = i.shared.pending;
		if (s !== null) {
			i.shared.pending = null;
			var c = s, l = c.next;
			c.next = null, o === null ? a = l : o.next = l, o = c;
			var u = e.alternate;
			u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c));
		}
		if (a !== null) {
			var d = i.baseState;
			o = 0, u = l = c = null, s = a;
			do {
				var f = s.lane & -536870913, m = f !== s.lane;
				if (m ? (J & f) === f : (r & f) === f) {
					f !== 0 && f === sa && (Ha = !0), u !== null && (u = u.next = {
						lane: 0,
						tag: s.tag,
						payload: s.payload,
						callback: null,
						next: null
					});
					a: {
						var h = e, g = s;
						f = t;
						var _ = n;
						switch (g.tag) {
							case 1:
								if (h = g.payload, typeof h == "function") {
									d = h.call(_, d, f);
									break a;
								}
								d = h;
								break a;
							case 3: h.flags = h.flags & -65537 | 128;
							case 0:
								if (h = g.payload, f = typeof h == "function" ? h.call(_, d, f) : h, f == null) break a;
								d = p({}, d, f);
								break a;
							case 2: Fa = !0;
						}
					}
					f = s.callback, f !== null && (e.flags |= 64, m && (e.flags |= 8192), m = i.callbacks, m === null ? i.callbacks = [f] : m.push(f));
				} else m = {
					lane: f,
					tag: s.tag,
					payload: s.payload,
					callback: s.callback,
					next: null
				}, u === null ? (l = u = m, c = d) : u = u.next = m, o |= f;
				if (s = s.next, s === null) {
					if (s = i.shared.pending, s === null) break;
					m = s, s = m.next, m.next = null, i.lastBaseUpdate = m, i.shared.pending = null;
				}
			} while (1);
			u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Kl |= o, e.lanes = o, e.memoizedState = d;
		}
	}
	function Ga(e, t) {
		if (typeof e != "function") throw Error(a(191, e));
		e.call(t);
	}
	function Ka(e, t) {
		var n = e.callbacks;
		if (n !== null) for (e.callbacks = null, e = 0; e < n.length; e++) Ga(n[e], t);
	}
	var qa = L(null), Ja = L(0);
	function Ya(e, t) {
		e = Wl, z(Ja, e), z(qa, t), Wl = e | t.baseLanes;
	}
	function Xa() {
		z(Ja, Wl), z(qa, qa.current);
	}
	function Za() {
		Wl = Ja.current, R(qa), R(Ja);
	}
	var Qa = L(null), $a = null;
	function eo(e) {
		var t = e.alternate;
		z(ao, ao.current & 1), z(Qa, e), $a === null && (t === null || qa.current !== null || t.memoizedState !== null) && ($a = e);
	}
	function to(e) {
		z(ao, ao.current), z(Qa, e), $a === null && ($a = e);
	}
	function no(e) {
		e.tag === 22 ? (z(ao, ao.current), z(Qa, e), $a === null && ($a = e)) : ro(e);
	}
	function ro() {
		z(ao, ao.current), z(Qa, Qa.current);
	}
	function io(e) {
		R(Qa), $a === e && ($a = null), R(ao);
	}
	var ao = L(0);
	function oo(e) {
		for (var t = e; t !== null;) {
			if (t.tag === 13) {
				var n = t.memoizedState;
				if (n !== null && (n = n.dehydrated, n === null || of(n) || sf(n))) return t;
			} else if (t.tag === 19 && (t.memoizedProps.revealOrder === "forwards" || t.memoizedProps.revealOrder === "backwards" || t.memoizedProps.revealOrder === "unstable_legacy-backwards" || t.memoizedProps.revealOrder === "together")) {
				if (t.flags & 128) return t;
			} else if (t.child !== null) {
				t.child.return = t, t = t.child;
				continue;
			}
			if (t === e) break;
			for (; t.sibling === null;) {
				if (t.return === null || t.return === e) return null;
				t = t.return;
			}
			t.sibling.return = t.return, t = t.sibling;
		}
		return null;
	}
	var so = 0, G = null, co = null, lo = null, uo = !1, fo = !1, po = !1, mo = 0, ho = 0, go = null, _o = 0;
	function vo() {
		throw Error(a(321));
	}
	function yo(e, t) {
		if (t === null) return !1;
		for (var n = 0; n < t.length && n < e.length; n++) if (!_r(e[n], t[n])) return !1;
		return !0;
	}
	function bo(e, t, n, r, i, a) {
		return so = a, G = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, N.H = e === null || e.memoizedState === null ? Ls : Rs, po = !1, a = n(r, i), po = !1, fo && (a = So(t, n, r, i)), xo(e), a;
	}
	function xo(e) {
		N.H = Is;
		var t = co !== null && co.next !== null;
		if (so = 0, lo = co = G = null, uo = !1, ho = 0, go = null, t) throw Error(a(300));
		e === null || tc || (e = e.dependencies, e !== null && Ji(e) && (tc = !0));
	}
	function So(e, t, n, r) {
		G = e;
		var i = 0;
		do {
			if (fo && (go = null), ho = 0, fo = !1, 25 <= i) throw Error(a(301));
			if (i += 1, lo = co = null, e.updateQueue != null) {
				var o = e.updateQueue;
				o.lastEffect = null, o.events = null, o.stores = null, o.memoCache != null && (o.memoCache.index = 0);
			}
			N.H = zs, o = t(n, r);
		} while (fo);
		return o;
	}
	function Co() {
		var e = N.H, t = e.useState()[0];
		return t = typeof t.then == "function" ? Ao(t) : t, e = e.useState()[0], (co === null ? null : co.memoizedState) !== e && (G.flags |= 1024), t;
	}
	function wo() {
		var e = mo !== 0;
		return mo = 0, e;
	}
	function To(e, t, n) {
		t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
	}
	function Eo(e) {
		if (uo) {
			for (e = e.memoizedState; e !== null;) {
				var t = e.queue;
				t !== null && (t.pending = null), e = e.next;
			}
			uo = !1;
		}
		so = 0, lo = co = G = null, fo = !1, ho = mo = 0, go = null;
	}
	function Do() {
		var e = {
			memoizedState: null,
			baseState: null,
			baseQueue: null,
			queue: null,
			next: null
		};
		return lo === null ? G.memoizedState = lo = e : lo = lo.next = e, lo;
	}
	function Oo() {
		if (co === null) {
			var e = G.alternate;
			e = e === null ? null : e.memoizedState;
		} else e = co.next;
		var t = lo === null ? G.memoizedState : lo.next;
		if (t !== null) lo = t, co = e;
		else {
			if (e === null) throw G.alternate === null ? Error(a(467)) : Error(a(310));
			co = e, e = {
				memoizedState: co.memoizedState,
				baseState: co.baseState,
				baseQueue: co.baseQueue,
				queue: co.queue,
				next: null
			}, lo === null ? G.memoizedState = lo = e : lo = lo.next = e;
		}
		return lo;
	}
	function ko() {
		return {
			lastEffect: null,
			events: null,
			stores: null,
			memoCache: null
		};
	}
	function Ao(e) {
		var t = ho;
		return ho += 1, go === null && (go = []), e = Sa(go, e, t), t = G, (lo === null ? t.memoizedState : lo.next) === null && (t = t.alternate, N.H = t === null || t.memoizedState === null ? Ls : Rs), e;
	}
	function jo(e) {
		if (typeof e == "object" && e) {
			if (typeof e.then == "function") return Ao(e);
			if (e.$$typeof === x) return Xi(e);
		}
		throw Error(a(438, String(e)));
	}
	function Mo(e) {
		var t = null, n = G.updateQueue;
		if (n !== null && (t = n.memoCache), t == null) {
			var r = G.alternate;
			r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
				data: r.data.map(function(e) {
					return e.slice();
				}),
				index: 0
			})));
		}
		if (t ??= {
			data: [],
			index: 0
		}, n === null && (n = ko(), G.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0) for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = O;
		return t.index++, n;
	}
	function No(e, t) {
		return typeof t == "function" ? t(e) : t;
	}
	function Po(e) {
		return Fo(Oo(), co, e);
	}
	function Fo(e, t, n) {
		var r = e.queue;
		if (r === null) throw Error(a(311));
		r.lastRenderedReducer = n;
		var i = e.baseQueue, o = r.pending;
		if (o !== null) {
			if (i !== null) {
				var s = i.next;
				i.next = o.next, o.next = s;
			}
			t.baseQueue = i = o, r.pending = null;
		}
		if (o = e.baseState, i === null) e.memoizedState = o;
		else {
			t = i.next;
			var c = s = null, l = null, u = t, d = !1;
			do {
				var f = u.lane & -536870913;
				if (f === u.lane ? (so & f) === f : (J & f) === f) {
					var p = u.revertLane;
					if (p === 0) l !== null && (l = l.next = {
						lane: 0,
						revertLane: 0,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}), f === sa && (d = !0);
					else if ((so & p) === p) {
						u = u.next, p === sa && (d = !0);
						continue;
					} else f = {
						lane: 0,
						revertLane: u.revertLane,
						gesture: null,
						action: u.action,
						hasEagerState: u.hasEagerState,
						eagerState: u.eagerState,
						next: null
					}, l === null ? (c = l = f, s = o) : l = l.next = f, G.lanes |= p, Kl |= p;
					f = u.action, po && n(o, f), o = u.hasEagerState ? u.eagerState : n(o, f);
				} else p = {
					lane: f,
					revertLane: u.revertLane,
					gesture: u.gesture,
					action: u.action,
					hasEagerState: u.hasEagerState,
					eagerState: u.eagerState,
					next: null
				}, l === null ? (c = l = p, s = o) : l = l.next = p, G.lanes |= f, Kl |= f;
				u = u.next;
			} while (u !== null && u !== t);
			if (l === null ? s = o : l.next = c, !_r(o, e.memoizedState) && (tc = !0, d && (n = ca, n !== null))) throw n;
			e.memoizedState = o, e.baseState = s, e.baseQueue = l, r.lastRenderedState = o;
		}
		return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch];
	}
	function Io(e) {
		var t = Oo(), n = t.queue;
		if (n === null) throw Error(a(311));
		n.lastRenderedReducer = e;
		var r = n.dispatch, i = n.pending, o = t.memoizedState;
		if (i !== null) {
			n.pending = null;
			var s = i = i.next;
			do
				o = e(o, s.action), s = s.next;
			while (s !== i);
			_r(o, t.memoizedState) || (tc = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
		}
		return [o, r];
	}
	function Lo(e, t, n) {
		var r = G, i = Oo(), o = W;
		if (o) {
			if (n === void 0) throw Error(a(407));
			n = n();
		} else n = t();
		var s = !_r((co || i).memoizedState, n);
		if (s && (i.memoizedState = n, tc = !0), i = i.queue, cs(Bo.bind(null, r, i, e), [e]), i.getSnapshot !== t || s || lo !== null && lo.memoizedState.tag & 1) {
			if (r.flags |= 2048, rs(9, { destroy: void 0 }, zo.bind(null, r, i, n, t), null), zl === null) throw Error(a(349));
			o || so & 127 || Ro(r, t, n);
		}
		return n;
	}
	function Ro(e, t, n) {
		e.flags |= 16384, e = {
			getSnapshot: t,
			value: n
		}, t = G.updateQueue, t === null ? (t = ko(), G.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
	}
	function zo(e, t, n, r) {
		t.value = n, t.getSnapshot = r, Vo(t) && Ho(e);
	}
	function Bo(e, t, n) {
		return n(function() {
			Vo(t) && Ho(e);
		});
	}
	function Vo(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !_r(e, n);
		} catch {
			return !0;
		}
	}
	function Ho(e) {
		var t = Qr(e, 2);
		t !== null && hu(t, e, 2);
	}
	function Uo(e) {
		var t = Do();
		if (typeof e == "function") {
			var n = e;
			if (e = n(), po) {
				Me(!0);
				try {
					n();
				} finally {
					Me(!1);
				}
			}
		}
		return t.memoizedState = t.baseState = e, t.queue = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: No,
			lastRenderedState: e
		}, t;
	}
	function Wo(e, t, n, r) {
		return e.baseState = n, Fo(e, co, typeof r == "function" ? r : No);
	}
	function Go(e, t, n, r, i) {
		if (Ns(e)) throw Error(a(485));
		if (e = t.action, e !== null) {
			var o = {
				payload: i,
				action: e,
				next: null,
				isTransition: !0,
				status: "pending",
				value: null,
				reason: null,
				listeners: [],
				then: function(e) {
					o.listeners.push(e);
				}
			};
			N.T === null ? o.isTransition = !1 : n(!0), r(o), n = t.pending, n === null ? (o.next = t.pending = o, Ko(t, o)) : (o.next = n.next, t.pending = n.next = o);
		}
	}
	function Ko(e, t) {
		var n = t.action, r = t.payload, i = e.state;
		if (t.isTransition) {
			var a = N.T, o = {};
			N.T = o;
			try {
				var s = n(i, r), c = N.S;
				c !== null && c(o, s), qo(e, t, s);
			} catch (n) {
				Yo(e, t, n);
			} finally {
				a !== null && o.types !== null && (a.types = o.types), N.T = a;
			}
		} else try {
			a = n(i, r), qo(e, t, a);
		} catch (n) {
			Yo(e, t, n);
		}
	}
	function qo(e, t, n) {
		typeof n == "object" && n && typeof n.then == "function" ? n.then(function(n) {
			Jo(e, t, n);
		}, function(n) {
			return Yo(e, t, n);
		}) : Jo(e, t, n);
	}
	function Jo(e, t, n) {
		t.status = "fulfilled", t.value = n, Xo(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Ko(e, n)));
	}
	function Yo(e, t, n) {
		var r = e.pending;
		if (e.pending = null, r !== null) {
			r = r.next;
			do
				t.status = "rejected", t.reason = n, Xo(t), t = t.next;
			while (t !== r);
		}
		e.action = null;
	}
	function Xo(e) {
		e = e.listeners;
		for (var t = 0; t < e.length; t++) (0, e[t])();
	}
	function Zo(e, t) {
		return t;
	}
	function Qo(e, t) {
		if (W) {
			var n = zl.formState;
			if (n !== null) {
				a: {
					var r = G;
					if (W) {
						if (ki) {
							b: {
								for (var i = ki, a = ji; i.nodeType !== 8;) {
									if (!a) {
										i = null;
										break b;
									}
									if (i = lf(i.nextSibling), i === null) {
										i = null;
										break b;
									}
								}
								a = i.data, i = a === "F!" || a === "F" ? i : null;
							}
							if (i) {
								ki = lf(i.nextSibling), r = i.data === "F!";
								break a;
							}
						}
						Ni(r);
					}
					r = !1;
				}
				r && (t = n[0]);
			}
		}
		return n = Do(), n.memoizedState = n.baseState = t, r = {
			pending: null,
			lanes: 0,
			dispatch: null,
			lastRenderedReducer: Zo,
			lastRenderedState: t
		}, n.queue = r, n = As.bind(null, G, r), r.dispatch = n, r = Uo(!1), a = Ms.bind(null, G, !1, r.queue), r = Do(), i = {
			state: t,
			dispatch: null,
			action: e,
			pending: null
		}, r.queue = i, n = Go.bind(null, G, i, a, n), i.dispatch = n, r.memoizedState = e, [
			t,
			n,
			!1
		];
	}
	function $o(e) {
		return es(Oo(), co, e);
	}
	function es(e, t, n) {
		if (t = Fo(e, t, Zo)[0], e = Po(No)[0], typeof t == "object" && t && typeof t.then == "function") try {
			var r = Ao(t);
		} catch (e) {
			throw e === _a ? ya : e;
		}
		else r = t;
		t = Oo();
		var i = t.queue, a = i.dispatch;
		return n !== t.memoizedState && (G.flags |= 2048, rs(9, { destroy: void 0 }, ts.bind(null, i, n), null)), [
			r,
			a,
			e
		];
	}
	function ts(e, t) {
		e.action = t;
	}
	function ns(e) {
		var t = Oo(), n = co;
		if (n !== null) return es(t, n, e);
		Oo(), t = t.memoizedState, n = Oo();
		var r = n.queue.dispatch;
		return n.memoizedState = e, [
			t,
			r,
			!1
		];
	}
	function rs(e, t, n, r) {
		return e = {
			tag: e,
			create: n,
			deps: r,
			inst: t,
			next: null
		}, t = G.updateQueue, t === null && (t = ko(), G.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e;
	}
	function is() {
		return Oo().memoizedState;
	}
	function as(e, t, n, r) {
		var i = Do();
		G.flags |= e, i.memoizedState = rs(1 | t, { destroy: void 0 }, n, r === void 0 ? null : r);
	}
	function os(e, t, n, r) {
		var i = Oo();
		r = r === void 0 ? null : r;
		var a = i.memoizedState.inst;
		co !== null && r !== null && yo(r, co.memoizedState.deps) ? i.memoizedState = rs(t, a, n, r) : (G.flags |= e, i.memoizedState = rs(1 | t, a, n, r));
	}
	function ss(e, t) {
		as(8390656, 8, e, t);
	}
	function cs(e, t) {
		os(2048, 8, e, t);
	}
	function ls(e) {
		G.flags |= 4;
		var t = G.updateQueue;
		if (t === null) t = ko(), G.updateQueue = t, t.events = [e];
		else {
			var n = t.events;
			n === null ? t.events = [e] : n.push(e);
		}
	}
	function us(e) {
		var t = Oo().memoizedState;
		return ls({
			ref: t,
			nextImpl: e
		}), function() {
			if (K & 2) throw Error(a(440));
			return t.impl.apply(void 0, arguments);
		};
	}
	function ds(e, t) {
		return os(4, 2, e, t);
	}
	function fs(e, t) {
		return os(4, 4, e, t);
	}
	function ps(e, t) {
		if (typeof t == "function") {
			e = e();
			var n = t(e);
			return function() {
				typeof n == "function" ? n() : t(null);
			};
		}
		if (t != null) return e = e(), t.current = e, function() {
			t.current = null;
		};
	}
	function ms(e, t, n) {
		n = n == null ? null : n.concat([e]), os(4, 4, ps.bind(null, t, e), n);
	}
	function hs() {}
	function gs(e, t) {
		var n = Oo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		return t !== null && yo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
	}
	function _s(e, t) {
		var n = Oo();
		t = t === void 0 ? null : t;
		var r = n.memoizedState;
		if (t !== null && yo(t, r[1])) return r[0];
		if (r = e(), po) {
			Me(!0);
			try {
				e();
			} finally {
				Me(!1);
			}
		}
		return n.memoizedState = [r, t], r;
	}
	function vs(e, t, n) {
		return n === void 0 || so & 1073741824 && !(J & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = mu(), G.lanes |= e, Kl |= e, n);
	}
	function ys(e, t, n, r) {
		return _r(n, t) ? n : qa.current === null ? !(so & 42) || so & 1073741824 && !(J & 261930) ? (tc = !0, e.memoizedState = n) : (e = mu(), G.lanes |= e, Kl |= e, t) : (e = vs(e, n, r), _r(e, t) || (tc = !0), e);
	}
	function bs(e, t, n, r, i) {
		var a = P.p;
		P.p = a !== 0 && 8 > a ? a : 8;
		var o = N.T, s = {};
		N.T = s, Ms(e, !1, t, n);
		try {
			var c = i(), l = N.S;
			l !== null && l(s, c), typeof c == "object" && c && typeof c.then == "function" ? js(e, t, da(c, r), X(e)) : js(e, t, r, X(e));
		} catch (n) {
			js(e, t, {
				then: function() {},
				status: "rejected",
				reason: n
			}, X());
		} finally {
			P.p = a, o !== null && s.types !== null && (o.types = s.types), N.T = o;
		}
	}
	function xs() {}
	function Ss(e, t, n, r) {
		if (e.tag !== 5) throw Error(a(476));
		var i = Cs(e).queue;
		bs(e, i, t, F, n === null ? xs : function() {
			return ws(e), n(r);
		});
	}
	function Cs(e) {
		var t = e.memoizedState;
		if (t !== null) return t;
		t = {
			memoizedState: F,
			baseState: F,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: No,
				lastRenderedState: F
			},
			next: null
		};
		var n = {};
		return t.next = {
			memoizedState: n,
			baseState: n,
			baseQueue: null,
			queue: {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: No,
				lastRenderedState: n
			},
			next: null
		}, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
	}
	function ws(e) {
		var t = Cs(e);
		t.next === null && (t = e.alternate.memoizedState), js(e, t.next.queue, {}, X());
	}
	function Ts() {
		return Xi(Qf);
	}
	function Es() {
		return Oo().memoizedState;
	}
	function Ds() {
		return Oo().memoizedState;
	}
	function Os(e) {
		for (var t = e.return; t !== null;) {
			switch (t.tag) {
				case 24:
				case 3:
					var n = X();
					e = Ra(n);
					var r = za(t, e, n);
					r !== null && (hu(r, t, n), Ba(r, t, n)), t = { cache: ra() }, e.payload = t;
					return;
			}
			t = t.return;
		}
	}
	function ks(e, t, n) {
		var r = X();
		n = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ns(e) ? Ps(t, n) : (n = Zr(e, t, n, r), n !== null && (hu(n, e, r), Fs(n, t, r)));
	}
	function As(e, t, n) {
		js(e, t, n, X());
	}
	function js(e, t, n, r) {
		var i = {
			lane: r,
			revertLane: 0,
			gesture: null,
			action: n,
			hasEagerState: !1,
			eagerState: null,
			next: null
		};
		if (Ns(e)) Ps(t, i);
		else {
			var a = e.alternate;
			if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
				var o = t.lastRenderedState, s = a(o, n);
				if (i.hasEagerState = !0, i.eagerState = s, _r(s, o)) return Xr(e, t, i, 0), zl === null && Yr(), !1;
			} catch {}
			if (n = Zr(e, t, i, r), n !== null) return hu(n, e, r), Fs(n, t, r), !0;
		}
		return !1;
	}
	function Ms(e, t, n, r) {
		if (r = {
			lane: 2,
			revertLane: dd(),
			gesture: null,
			action: r,
			hasEagerState: !1,
			eagerState: null,
			next: null
		}, Ns(e)) {
			if (t) throw Error(a(479));
		} else t = Zr(e, n, r, 2), t !== null && hu(t, e, 2);
	}
	function Ns(e) {
		var t = e.alternate;
		return e === G || t !== null && t === G;
	}
	function Ps(e, t) {
		fo = uo = !0;
		var n = e.pending;
		n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
	}
	function Fs(e, t, n) {
		if (n & 4194048) {
			var r = t.lanes;
			r &= e.pendingLanes, n |= r, t.lanes = n, Je(e, n);
		}
	}
	var Is = {
		readContext: Xi,
		use: jo,
		useCallback: vo,
		useContext: vo,
		useEffect: vo,
		useImperativeHandle: vo,
		useLayoutEffect: vo,
		useInsertionEffect: vo,
		useMemo: vo,
		useReducer: vo,
		useRef: vo,
		useState: vo,
		useDebugValue: vo,
		useDeferredValue: vo,
		useTransition: vo,
		useSyncExternalStore: vo,
		useId: vo,
		useHostTransitionStatus: vo,
		useFormState: vo,
		useActionState: vo,
		useOptimistic: vo,
		useMemoCache: vo,
		useCacheRefresh: vo
	};
	Is.useEffectEvent = vo;
	var Ls = {
		readContext: Xi,
		use: jo,
		useCallback: function(e, t) {
			return Do().memoizedState = [e, t === void 0 ? null : t], e;
		},
		useContext: Xi,
		useEffect: ss,
		useImperativeHandle: function(e, t, n) {
			n = n == null ? null : n.concat([e]), as(4194308, 4, ps.bind(null, t, e), n);
		},
		useLayoutEffect: function(e, t) {
			return as(4194308, 4, e, t);
		},
		useInsertionEffect: function(e, t) {
			as(4, 2, e, t);
		},
		useMemo: function(e, t) {
			var n = Do();
			t = t === void 0 ? null : t;
			var r = e();
			if (po) {
				Me(!0);
				try {
					e();
				} finally {
					Me(!1);
				}
			}
			return n.memoizedState = [r, t], r;
		},
		useReducer: function(e, t, n) {
			var r = Do();
			if (n !== void 0) {
				var i = n(t);
				if (po) {
					Me(!0);
					try {
						n(t);
					} finally {
						Me(!1);
					}
				}
			} else i = t;
			return r.memoizedState = r.baseState = i, e = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: e,
				lastRenderedState: i
			}, r.queue = e, e = e.dispatch = ks.bind(null, G, e), [r.memoizedState, e];
		},
		useRef: function(e) {
			var t = Do();
			return e = { current: e }, t.memoizedState = e;
		},
		useState: function(e) {
			e = Uo(e);
			var t = e.queue, n = As.bind(null, G, t);
			return t.dispatch = n, [e.memoizedState, n];
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			return vs(Do(), e, t);
		},
		useTransition: function() {
			var e = Uo(!1);
			return e = bs.bind(null, G, e.queue, !0, !1), Do().memoizedState = e, [!1, e];
		},
		useSyncExternalStore: function(e, t, n) {
			var r = G, i = Do();
			if (W) {
				if (n === void 0) throw Error(a(407));
				n = n();
			} else {
				if (n = t(), zl === null) throw Error(a(349));
				J & 127 || Ro(r, t, n);
			}
			i.memoizedState = n;
			var o = {
				value: n,
				getSnapshot: t
			};
			return i.queue = o, ss(Bo.bind(null, r, o, e), [e]), r.flags |= 2048, rs(9, { destroy: void 0 }, zo.bind(null, r, o, n, t), null), n;
		},
		useId: function() {
			var e = Do(), t = zl.identifierPrefix;
			if (W) {
				var n = Si, r = xi;
				n = (r & ~(1 << 32 - Ne(r) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = mo++, 0 < n && (t += "H" + n.toString(32)), t += "_";
			} else n = _o++, t = "_" + t + "r_" + n.toString(32) + "_";
			return e.memoizedState = t;
		},
		useHostTransitionStatus: Ts,
		useFormState: Qo,
		useActionState: Qo,
		useOptimistic: function(e) {
			var t = Do();
			t.memoizedState = t.baseState = e;
			var n = {
				pending: null,
				lanes: 0,
				dispatch: null,
				lastRenderedReducer: null,
				lastRenderedState: null
			};
			return t.queue = n, t = Ms.bind(null, G, !0, n), n.dispatch = t, [e, t];
		},
		useMemoCache: Mo,
		useCacheRefresh: function() {
			return Do().memoizedState = Os.bind(null, G);
		},
		useEffectEvent: function(e) {
			var t = Do(), n = { impl: e };
			return t.memoizedState = n, function() {
				if (K & 2) throw Error(a(440));
				return n.impl.apply(void 0, arguments);
			};
		}
	}, Rs = {
		readContext: Xi,
		use: jo,
		useCallback: gs,
		useContext: Xi,
		useEffect: cs,
		useImperativeHandle: ms,
		useInsertionEffect: ds,
		useLayoutEffect: fs,
		useMemo: _s,
		useReducer: Po,
		useRef: is,
		useState: function() {
			return Po(No);
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			return ys(Oo(), co.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Po(No)[0], t = Oo().memoizedState;
			return [typeof e == "boolean" ? e : Ao(e), t];
		},
		useSyncExternalStore: Lo,
		useId: Es,
		useHostTransitionStatus: Ts,
		useFormState: $o,
		useActionState: $o,
		useOptimistic: function(e, t) {
			return Wo(Oo(), co, e, t);
		},
		useMemoCache: Mo,
		useCacheRefresh: Ds
	};
	Rs.useEffectEvent = us;
	var zs = {
		readContext: Xi,
		use: jo,
		useCallback: gs,
		useContext: Xi,
		useEffect: cs,
		useImperativeHandle: ms,
		useInsertionEffect: ds,
		useLayoutEffect: fs,
		useMemo: _s,
		useReducer: Io,
		useRef: is,
		useState: function() {
			return Io(No);
		},
		useDebugValue: hs,
		useDeferredValue: function(e, t) {
			var n = Oo();
			return co === null ? vs(n, e, t) : ys(n, co.memoizedState, e, t);
		},
		useTransition: function() {
			var e = Io(No)[0], t = Oo().memoizedState;
			return [typeof e == "boolean" ? e : Ao(e), t];
		},
		useSyncExternalStore: Lo,
		useId: Es,
		useHostTransitionStatus: Ts,
		useFormState: ns,
		useActionState: ns,
		useOptimistic: function(e, t) {
			var n = Oo();
			return co === null ? (n.baseState = e, [e, n.queue.dispatch]) : Wo(n, co, e, t);
		},
		useMemoCache: Mo,
		useCacheRefresh: Ds
	};
	zs.useEffectEvent = us;
	function Bs(e, t, n, r) {
		t = e.memoizedState, n = n(r, t), n = n == null ? t : p({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
	}
	var Vs = {
		enqueueSetState: function(e, t, n) {
			e = e._reactInternals;
			var r = X(), i = Ra(r);
			i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueReplaceState: function(e, t, n) {
			e = e._reactInternals;
			var r = X(), i = Ra(r);
			i.tag = 1, i.payload = t, n != null && (i.callback = n), t = za(e, i, r), t !== null && (hu(t, e, r), Ba(t, e, r));
		},
		enqueueForceUpdate: function(e, t) {
			e = e._reactInternals;
			var n = X(), r = Ra(n);
			r.tag = 2, t != null && (r.callback = t), t = za(e, r, n), t !== null && (hu(t, e, n), Ba(t, e, n));
		}
	};
	function Hs(e, t, n, r, i, a, o) {
		return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !vr(n, r) || !vr(i, a) : !0;
	}
	function Us(e, t, n, r) {
		e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Vs.enqueueReplaceState(t, t.state, null);
	}
	function Ws(e, t) {
		var n = t;
		if ("ref" in t) for (var r in n = {}, t) r !== "ref" && (n[r] = t[r]);
		if (e = e.defaultProps) for (var i in n === t && (n = p({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
		return n;
	}
	function Gs(e) {
		Gr(e);
	}
	function Ks(e) {
		console.error(e);
	}
	function qs(e) {
		Gr(e);
	}
	function Js(e, t) {
		try {
			var n = e.onUncaughtError;
			n(t.value, { componentStack: t.stack });
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Ys(e, t, n) {
		try {
			var r = e.onCaughtError;
			r(n.value, {
				componentStack: n.stack,
				errorBoundary: t.tag === 1 ? t.stateNode : null
			});
		} catch (e) {
			setTimeout(function() {
				throw e;
			});
		}
	}
	function Xs(e, t, n) {
		return n = Ra(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
			Js(e, t);
		}, n;
	}
	function Zs(e) {
		return e = Ra(e), e.tag = 3, e;
	}
	function Qs(e, t, n, r) {
		var i = n.type.getDerivedStateFromError;
		if (typeof i == "function") {
			var a = r.value;
			e.payload = function() {
				return i(a);
			}, e.callback = function() {
				Ys(t, n, r);
			};
		}
		var o = n.stateNode;
		o !== null && typeof o.componentDidCatch == "function" && (e.callback = function() {
			Ys(t, n, r), typeof i != "function" && (iu === null ? iu = new Set([this]) : iu.add(this));
			var e = r.stack;
			this.componentDidCatch(r.value, { componentStack: e === null ? "" : e });
		});
	}
	function $s(e, t, n, r, i) {
		if (n.flags |= 32768, typeof r == "object" && r && typeof r.then == "function") {
			if (t = n.alternate, t !== null && qi(t, n, i, !0), n = Qa.current, n !== null) {
				switch (n.tag) {
					case 31:
					case 13: return $a === null ? Du() : n.alternate === null && Gl === 0 && (Gl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Ku(e, r, i)), !1;
					case 22: return n.flags |= 65536, r === ba ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
						transitions: null,
						markerInstances: null,
						retryQueue: new Set([r])
					}, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Ku(e, r, i)), !1;
				}
				throw Error(a(435, n.tag));
			}
			return Ku(e, r, i), Du(), !1;
		}
		if (W) return t = Qa.current, t === null ? (r !== Mi && (t = Error(a(423), { cause: r }), zi(pi(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = pi(r, n), i = Xs(e.stateNode, r, i), Va(e, i), Gl !== 4 && (Gl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Mi && (e = Error(a(422), { cause: r }), zi(pi(e, n)))), !1;
		var o = Error(a(520), { cause: r });
		if (o = pi(o, n), Zl === null ? Zl = [o] : Zl.push(o), Gl !== 4 && (Gl = 2), t === null) return !0;
		r = pi(r, n), n = t;
		do {
			switch (n.tag) {
				case 3: return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Xs(n.stateNode, r, e), Va(n, e), !1;
				case 1: if (t = n.type, o = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == "function" || o !== null && typeof o.componentDidCatch == "function" && (iu === null || !iu.has(o)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Zs(i), Qs(i, e, n, r), Va(n, i), !1;
			}
			n = n.return;
		} while (n !== null);
		return !1;
	}
	var ec = Error(a(461)), tc = !1;
	function nc(e, t, n, r) {
		t.child = e === null ? Pa(t, null, n, r) : Na(t, e.child, n, r);
	}
	function rc(e, t, n, r, i) {
		n = n.render;
		var a = t.ref;
		if ("ref" in r) {
			var o = {};
			for (var s in r) s !== "ref" && (o[s] = r[s]);
		} else o = r;
		return Yi(t), r = bo(e, t, n, o, a, i), s = wo(), e !== null && !tc ? (To(e, t, i), Dc(e, t, i)) : (W && s && Ti(t), t.flags |= 1, nc(e, t, r, i), t.child);
	}
	function ic(e, t, n, r, i) {
		if (e === null) {
			var a = n.type;
			return typeof a == "function" && !ii(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ac(e, t, a, r, i)) : (e = si(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e);
		}
		if (a = e.child, !Oc(e, i)) {
			var o = a.memoizedProps;
			if (n = n.compare, n = n === null ? vr : n, n(o, r) && e.ref === t.ref) return Dc(e, t, i);
		}
		return t.flags |= 1, e = ai(a, r), e.ref = t.ref, e.return = t, t.child = e;
	}
	function ac(e, t, n, r, i) {
		if (e !== null) {
			var a = e.memoizedProps;
			if (vr(a, r) && e.ref === t.ref) if (tc = !1, t.pendingProps = r = a, Oc(e, i)) e.flags & 131072 && (tc = !0);
			else return t.lanes = e.lanes, Dc(e, t, i);
		}
		return pc(e, t, n, r, i);
	}
	function oc(e, t, n, r) {
		var i = r.children, a = e === null ? null : e.memoizedState;
		if (e === null && t.stateNode === null && (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), r.mode === "hidden") {
			if (t.flags & 128) {
				if (a = a === null ? n : a.baseLanes | n, e !== null) {
					for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
					r = i & ~a;
				} else r = 0, t.child = null;
				return cc(e, t, a, n, r);
			}
			if (n & 536870912) t.memoizedState = {
				baseLanes: 0,
				cachePool: null
			}, e !== null && ha(t, a === null ? null : a.cachePool), a === null ? Xa() : Ya(t, a), no(t);
			else return r = t.lanes = 536870912, cc(e, t, a === null ? n : a.baseLanes | n, n, r);
		} else a === null ? (e !== null && ha(t, null), Xa(), ro(t)) : (ha(t, a.cachePool), Ya(t, a), ro(t), t.memoizedState = null);
		return nc(e, t, i, n), t.child;
	}
	function sc(e, t) {
		return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
			_visibility: 1,
			_pendingMarkers: null,
			_retryCache: null,
			_transitions: null
		}), t.sibling;
	}
	function cc(e, t, n, r, i) {
		var a = ma();
		return a = a === null ? null : {
			parent: na._currentValue,
			pool: a
		}, t.memoizedState = {
			baseLanes: n,
			cachePool: a
		}, e !== null && ha(t, null), Xa(), no(t), e !== null && qi(e, t, r, !0), t.childLanes = i, null;
	}
	function lc(e, t) {
		return t = Sc({
			mode: t.mode,
			children: t.children
		}, e.mode), t.ref = e.ref, e.child = t, t.return = e, t;
	}
	function uc(e, t, n) {
		return Na(t, e.child, null, n), e = lc(t, t.pendingProps), e.flags |= 2, io(t), t.memoizedState = null, e;
	}
	function dc(e, t, n) {
		var r = t.pendingProps, i = (t.flags & 128) != 0;
		if (t.flags &= -129, e === null) {
			if (W) {
				if (r.mode === "hidden") return e = lc(t, r), t.lanes = 536870912, sc(null, e);
				if (to(t), (e = ki) ? (e = af(e, ji), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return t.lanes = 536870912, null;
			}
			return lc(t, r);
		}
		var o = e.memoizedState;
		if (o !== null) {
			var s = o.dehydrated;
			if (to(t), i) if (t.flags & 256) t.flags &= -257, t = uc(e, t, n);
			else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
			else throw Error(a(558));
			else if (tc || qi(e, t, n, !1), i = (n & e.childLanes) !== 0, tc || i) {
				if (r = zl, r !== null && (s = Ye(r, n), s !== 0 && s !== o.retryLane)) throw o.retryLane = s, Qr(e, s), hu(r, e, s), ec;
				Du(), t = uc(e, t, n);
			} else e = o.treeContext, ki = lf(s.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = lc(t, r), t.flags |= 4096;
			return t;
		}
		return e = ai(e.child, {
			mode: r.mode,
			children: r.children
		}), e.ref = t.ref, t.child = e, e.return = t, e;
	}
	function fc(e, t) {
		var n = t.ref;
		if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
		else {
			if (typeof n != "function" && typeof n != "object") throw Error(a(284));
			(e === null || e.ref !== n) && (t.flags |= 4194816);
		}
	}
	function pc(e, t, n, r, i) {
		return Yi(t), n = bo(e, t, n, r, void 0, i), r = wo(), e !== null && !tc ? (To(e, t, i), Dc(e, t, i)) : (W && r && Ti(t), t.flags |= 1, nc(e, t, n, i), t.child);
	}
	function mc(e, t, n, r, i, a) {
		return Yi(t), t.updateQueue = null, n = So(t, r, n, i), xo(e), r = wo(), e !== null && !tc ? (To(e, t, a), Dc(e, t, a)) : (W && r && Ti(t), t.flags |= 1, nc(e, t, n, a), t.child);
	}
	function hc(e, t, n, r, i) {
		if (Yi(t), t.stateNode === null) {
			var a = ti, o = n.contextType;
			typeof o == "object" && o && (a = Xi(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Vs, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, Ia(t), o = n.contextType, a.context = typeof o == "object" && o ? Xi(o) : ti, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == "function" && (Bs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof a.getSnapshotBeforeUpdate == "function" || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (o = a.state, typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount(), o !== a.state && Vs.enqueueReplaceState(a, a.state, null), Wa(t, r, a, i), Ua(), a.state = t.memoizedState), typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !0;
		} else if (e === null) {
			a = t.stateNode;
			var s = t.memoizedProps, c = Ws(n, s);
			a.props = c;
			var l = a.context, u = n.contextType;
			o = ti, typeof u == "object" && u && (o = Xi(u));
			var d = n.getDerivedStateFromProps;
			u = typeof d == "function" || typeof a.getSnapshotBeforeUpdate == "function", s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (s || l !== o) && Us(t, a, r, o), Fa = !1;
			var f = t.memoizedState;
			a.state = f, Wa(t, r, a, i), Ua(), l = t.memoizedState, s || f !== l || Fa ? (typeof d == "function" && (Bs(t, n, d, r), l = t.memoizedState), (c = Fa || Hs(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != "function" && typeof a.componentWillMount != "function" || (typeof a.componentWillMount == "function" && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == "function" && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
		} else {
			a = t.stateNode, La(e, t), o = t.memoizedProps, u = Ws(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = ti, typeof l == "object" && l && (c = Xi(l)), s = n.getDerivedStateFromProps, (l = typeof s == "function" || typeof a.getSnapshotBeforeUpdate == "function") || typeof a.UNSAFE_componentWillReceiveProps != "function" && typeof a.componentWillReceiveProps != "function" || (o !== d || f !== c) && Us(t, a, r, c), Fa = !1, f = t.memoizedState, a.state = f, Wa(t, r, a, i), Ua();
			var p = t.memoizedState;
			o !== d || f !== p || Fa || e !== null && e.dependencies !== null && Ji(e.dependencies) ? (typeof s == "function" && (Bs(t, n, s, r), p = t.memoizedState), (u = Fa || Hs(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Ji(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != "function" && typeof a.componentWillUpdate != "function" || (typeof a.componentWillUpdate == "function" && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == "function" && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == "function" && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != "function" || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1);
		}
		return a = r, fc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != "function" ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Na(t, e.child, null, i), t.child = Na(t, null, n, i)) : nc(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Dc(e, t, i), e;
	}
	function gc(e, t, n, r) {
		return Li(), t.flags |= 256, nc(e, t, n, r), t.child;
	}
	var _c = {
		dehydrated: null,
		treeContext: null,
		retryLane: 0,
		hydrationErrors: null
	};
	function vc(e) {
		return {
			baseLanes: e,
			cachePool: ga()
		};
	}
	function yc(e, t, n) {
		return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Yl), e;
	}
	function bc(e, t, n) {
		var r = t.pendingProps, i = !1, o = (t.flags & 128) != 0, s;
		if ((s = o) || (s = e !== null && e.memoizedState === null ? !1 : (ao.current & 2) != 0), s && (i = !0, t.flags &= -129), s = (t.flags & 32) != 0, t.flags &= -33, e === null) {
			if (W) {
				if (i ? eo(t) : ro(t), (e = ki) ? (e = af(e, ji), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
					dehydrated: e,
					treeContext: bi === null ? null : {
						id: xi,
						overflow: Si
					},
					retryLane: 536870912,
					hydrationErrors: null
				}, n = ui(e), n.return = t, t.child = n, Oi = t, ki = null)) : e = null, e === null) throw Ni(t);
				return sf(e) ? t.lanes = 32 : t.lanes = 536870912, null;
			}
			var c = r.children;
			return r = r.fallback, i ? (ro(t), i = t.mode, c = Sc({
				mode: "hidden",
				children: c
			}, i), r = ci(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = vc(n), r.childLanes = yc(e, s, n), t.memoizedState = _c, sc(null, r)) : (eo(t), xc(t, c));
		}
		var l = e.memoizedState;
		if (l !== null && (c = l.dehydrated, c !== null)) {
			if (o) t.flags & 256 ? (eo(t), t.flags &= -257, t = Cc(e, t, n)) : t.memoizedState === null ? (ro(t), c = r.fallback, i = t.mode, r = Sc({
				mode: "visible",
				children: r.children
			}, i), c = ci(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Na(t, e.child, null, n), r = t.child, r.memoizedState = vc(n), r.childLanes = yc(e, s, n), t.memoizedState = _c, t = sc(null, r)) : (ro(t), t.child = e.child, t.flags |= 128, t = null);
			else if (eo(t), sf(c)) {
				if (s = c.nextSibling && c.nextSibling.dataset, s) var u = s.dgst;
				s = u, r = Error(a(419)), r.stack = "", r.digest = s, zi({
					value: r,
					source: null,
					stack: null
				}), t = Cc(e, t, n);
			} else if (tc || qi(e, t, n, !1), s = (n & e.childLanes) !== 0, tc || s) {
				if (s = zl, s !== null && (r = Ye(s, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Qr(e, r), hu(s, e, r), ec;
				of(c) || Du(), t = Cc(e, t, n);
			} else of(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, ki = lf(c.nextSibling), Oi = t, W = !0, Ai = null, ji = !1, e !== null && Di(t, e), t = xc(t, r.children), t.flags |= 4096);
			return t;
		}
		return i ? (ro(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = ai(l, {
			mode: "hidden",
			children: r.children
		}), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ci(c, i, n, null), c.flags |= 2) : c = ai(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, sc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = vc(n) : (i = c.cachePool, i === null ? i = ga() : (l = na._currentValue, i = i.parent === l ? i : {
			parent: l,
			pool: l
		}), c = {
			baseLanes: c.baseLanes | n,
			cachePool: i
		}), r.memoizedState = c, r.childLanes = yc(e, s, n), t.memoizedState = _c, sc(e.child, r)) : (eo(t), n = e.child, e = n.sibling, n = ai(n, {
			mode: "visible",
			children: r.children
		}), n.return = t, n.sibling = null, e !== null && (s = t.deletions, s === null ? (t.deletions = [e], t.flags |= 16) : s.push(e)), t.child = n, t.memoizedState = null, n);
	}
	function xc(e, t) {
		return t = Sc({
			mode: "visible",
			children: t
		}, e.mode), t.return = e, e.child = t;
	}
	function Sc(e, t) {
		return e = ri(22, e, null, t), e.lanes = 0, e;
	}
	function Cc(e, t, n) {
		return Na(t, e.child, null, n), e = xc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
	}
	function wc(e, t, n) {
		e.lanes |= t;
		var r = e.alternate;
		r !== null && (r.lanes |= t), Gi(e.return, t, n);
	}
	function Tc(e, t, n, r, i, a) {
		var o = e.memoizedState;
		o === null ? e.memoizedState = {
			isBackwards: t,
			rendering: null,
			renderingStartTime: 0,
			last: r,
			tail: n,
			tailMode: i,
			treeForkCount: a
		} : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a);
	}
	function Ec(e, t, n) {
		var r = t.pendingProps, i = r.revealOrder, a = r.tail;
		r = r.children;
		var o = ao.current, s = (o & 2) != 0;
		if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, z(ao, o), nc(e, t, r, n), r = W ? _i : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
			if (e.tag === 13) e.memoizedState !== null && wc(e, n, t);
			else if (e.tag === 19) wc(e, n, t);
			else if (e.child !== null) {
				e.child.return = e, e = e.child;
				continue;
			}
			if (e === t) break a;
			for (; e.sibling === null;) {
				if (e.return === null || e.return === t) break a;
				e = e.return;
			}
			e.sibling.return = e.return, e = e.sibling;
		}
		switch (i) {
			case "forwards":
				for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && oo(e) === null && (i = n), n = n.sibling;
				n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), Tc(t, !1, i, n, a, r);
				break;
			case "backwards":
			case "unstable_legacy-backwards":
				for (n = null, i = t.child, t.child = null; i !== null;) {
					if (e = i.alternate, e !== null && oo(e) === null) {
						t.child = i;
						break;
					}
					e = i.sibling, i.sibling = n, n = i, i = e;
				}
				Tc(t, !0, n, null, a, r);
				break;
			case "together":
				Tc(t, !1, null, null, void 0, r);
				break;
			default: t.memoizedState = null;
		}
		return t.child;
	}
	function Dc(e, t, n) {
		if (e !== null && (t.dependencies = e.dependencies), Kl |= t.lanes, (n & t.childLanes) === 0) if (e !== null) {
			if (qi(e, t, n, !1), (n & t.childLanes) === 0) return null;
		} else return null;
		if (e !== null && t.child !== e.child) throw Error(a(153));
		if (t.child !== null) {
			for (e = t.child, n = ai(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ai(e, e.pendingProps), n.return = t;
			n.sibling = null;
		}
		return t.child;
	}
	function Oc(e, t) {
		return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Ji(e))) : !0;
	}
	function kc(e, t, n) {
		switch (t.tag) {
			case 3:
				oe(t, t.stateNode.containerInfo), Ui(t, na, e.memoizedState.cache), Li();
				break;
			case 27:
			case 5:
				ce(t);
				break;
			case 4:
				oe(t, t.stateNode.containerInfo);
				break;
			case 10:
				Ui(t, t.type, t.memoizedProps.value);
				break;
			case 31:
				if (t.memoizedState !== null) return t.flags |= 128, to(t), null;
				break;
			case 13:
				var r = t.memoizedState;
				if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (eo(t), e = Dc(e, t, n), e === null ? null : e.sibling) : bc(e, t, n) : (eo(t), t.flags |= 128, null);
				eo(t);
				break;
			case 19:
				var i = (e.flags & 128) != 0;
				if (r = (n & t.childLanes) !== 0, r ||= (qi(e, t, n, !1), (n & t.childLanes) !== 0), i) {
					if (r) return Ec(e, t, n);
					t.flags |= 128;
				}
				if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), z(ao, ao.current), r) break;
				return null;
			case 22: return t.lanes = 0, oc(e, t, n, t.pendingProps);
			case 24: Ui(t, na, e.memoizedState.cache);
		}
		return Dc(e, t, n);
	}
	function Ac(e, t, n) {
		if (e !== null) if (e.memoizedProps !== t.pendingProps) tc = !0;
		else {
			if (!Oc(e, n) && !(t.flags & 128)) return tc = !1, kc(e, t, n);
			tc = !!(e.flags & 131072);
		}
		else tc = !1, W && t.flags & 1048576 && wi(t, _i, t.index);
		switch (t.lanes = 0, t.tag) {
			case 16:
				a: {
					var r = t.pendingProps;
					if (e = Ca(t.elementType), t.type = e, typeof e == "function") ii(e) ? (r = Ws(e, r), t.tag = 1, t = hc(null, t, e, r, n)) : (t.tag = 0, t = pc(null, t, e, r, n));
					else {
						if (e != null) {
							var i = e.$$typeof;
							if (i === S) {
								t.tag = 11, t = rc(null, t, e, r, n);
								break a;
							} else if (i === T) {
								t.tag = 14, t = ic(null, t, e, r, n);
								break a;
							}
						}
						throw t = M(e) || e, Error(a(306, t, ""));
					}
				}
				return t;
			case 0: return pc(e, t, t.type, t.pendingProps, n);
			case 1: return r = t.type, i = Ws(r, t.pendingProps), hc(e, t, r, i, n);
			case 3:
				a: {
					if (oe(t, t.stateNode.containerInfo), e === null) throw Error(a(387));
					r = t.pendingProps;
					var o = t.memoizedState;
					i = o.element, La(e, t), Wa(t, r, null, n);
					var s = t.memoizedState;
					if (r = s.cache, Ui(t, na, r), r !== o.cache && Ki(t, [na], n, !0), Ua(), r = s.element, o.isDehydrated) if (o = {
						element: r,
						isDehydrated: !1,
						cache: s.cache
					}, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
						t = gc(e, t, r, n);
						break a;
					} else if (r !== i) {
						i = pi(Error(a(424)), t), zi(i), t = gc(e, t, r, n);
						break a;
					} else {
						switch (e = t.stateNode.containerInfo, e.nodeType) {
							case 9:
								e = e.body;
								break;
							default: e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
						}
						for (ki = lf(e.firstChild), Oi = t, W = !0, Ai = null, ji = !0, n = Pa(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling;
					}
					else {
						if (Li(), r === i) {
							t = Dc(e, t, n);
							break a;
						}
						nc(e, t, r, n);
					}
					t = t.child;
				}
				return t;
			case 26: return fc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : W || (n = t.type, e = t.pendingProps, r = Vd(re.current).createElement(n), r[tt] = t, r[nt] = e, Fd(r, n, e), mt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
			case 27: return ce(t), e === null && W && (r = t.stateNode = pf(t.type, t.pendingProps, re.current), Oi = t, ji = !0, i = ki, Qd(t.type) ? (uf = i, ki = lf(r.firstChild)) : ki = i), nc(e, t, t.pendingProps.children, n), fc(e, t), e === null && (t.flags |= 4194304), t.child;
			case 5: return e === null && W && ((i = r = ki) && (r = nf(r, t.type, t.pendingProps, ji), r === null ? i = !1 : (t.stateNode = r, Oi = t, ki = lf(r.firstChild), ji = !1, i = !0)), i || Ni(t)), ce(t), i = t.type, o = t.pendingProps, s = e === null ? null : e.memoizedProps, r = o.children, Wd(i, o) ? r = null : s !== null && Wd(i, s) && (t.flags |= 32), t.memoizedState !== null && (i = bo(e, t, Co, null, null, n), Qf._currentValue = i), fc(e, t), nc(e, t, r, n), t.child;
			case 6: return e === null && W && ((e = n = ki) && (n = rf(n, t.pendingProps, ji), n === null ? e = !1 : (t.stateNode = n, Oi = t, ki = null, e = !0)), e || Ni(t)), null;
			case 13: return bc(e, t, n);
			case 4: return oe(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Na(t, null, r, n) : nc(e, t, r, n), t.child;
			case 11: return rc(e, t, t.type, t.pendingProps, n);
			case 7: return nc(e, t, t.pendingProps, n), t.child;
			case 8: return nc(e, t, t.pendingProps.children, n), t.child;
			case 12: return nc(e, t, t.pendingProps.children, n), t.child;
			case 10: return r = t.pendingProps, Ui(t, t.type, r.value), nc(e, t, r.children, n), t.child;
			case 9: return i = t.type._context, r = t.pendingProps.children, Yi(t), i = Xi(i), r = r(i), t.flags |= 1, nc(e, t, r, n), t.child;
			case 14: return ic(e, t, t.type, t.pendingProps, n);
			case 15: return ac(e, t, t.type, t.pendingProps, n);
			case 19: return Ec(e, t, n);
			case 31: return dc(e, t, n);
			case 22: return oc(e, t, n, t.pendingProps);
			case 24: return Yi(t), r = Xi(na), e === null ? (i = ma(), i === null && (i = zl, o = ra(), i.pooledCache = o, o.refCount++, o !== null && (i.pooledCacheLanes |= n), i = o), t.memoizedState = {
				parent: r,
				cache: i
			}, Ia(t), Ui(t, na, i)) : ((e.lanes & n) !== 0 && (La(e, t), Wa(t, null, null, n), Ua()), i = e.memoizedState, o = t.memoizedState, i.parent === r ? (r = o.cache, Ui(t, na, r), r !== i.cache && Ki(t, [na], n, !0)) : (i = {
				parent: r,
				cache: r
			}, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), Ui(t, na, r))), nc(e, t, t.pendingProps.children, n), t.child;
			case 29: throw t.pendingProps;
		}
		throw Error(a(156, t.tag));
	}
	function jc(e) {
		e.flags |= 4;
	}
	function Mc(e, t, n, r, i) {
		if ((t = (e.mode & 32) != 0) && (t = !1), t) {
			if (e.flags |= 16777216, (i & 335544128) === i) if (e.stateNode.complete) e.flags |= 8192;
			else if (wu()) e.flags |= 8192;
			else throw wa = ba, va;
		} else e.flags &= -16777217;
	}
	function Nc(e, t) {
		if (t.type !== "stylesheet" || t.state.loading & 4) e.flags &= -16777217;
		else if (e.flags |= 16777216, !Wf(t)) if (wu()) e.flags |= 8192;
		else throw wa = ba, va;
	}
	function Pc(e, t) {
		t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : Ue(), e.lanes |= t, Xl |= t);
	}
	function Fc(e, t) {
		if (!W) switch (e.tailMode) {
			case "hidden":
				t = e.tail;
				for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
				n === null ? e.tail = null : n.sibling = null;
				break;
			case "collapsed":
				n = e.tail;
				for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
				r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
		}
	}
	function Ic(e) {
		var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
		if (t) for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
		else for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
		return e.subtreeFlags |= r, e.childLanes = n, t;
	}
	function Lc(e, t, n) {
		var r = t.pendingProps;
		switch (Ei(t), t.tag) {
			case 16:
			case 15:
			case 0:
			case 11:
			case 7:
			case 8:
			case 12:
			case 9:
			case 14: return Ic(t), null;
			case 1: return Ic(t), null;
			case 3: return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Wi(na), se(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ii(t) ? jc(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Ri())), Ic(t), null;
			case 26:
				var i = t.type, o = t.memoizedState;
				return e === null ? (jc(t), o === null ? (Ic(t), Mc(t, i, null, r, n)) : (Ic(t), Nc(t, o))) : o ? o === e.memoizedState ? (Ic(t), t.flags &= -16777217) : (jc(t), Ic(t), Nc(t, o)) : (e = e.memoizedProps, e !== r && jc(t), Ic(t), Mc(t, i, e, r, n)), null;
			case 27:
				if (le(t), n = re.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return Ic(t), null;
					}
					e = B.current, Ii(t) ? Pi(t, e) : (e = pf(i, r, n), t.stateNode = e, jc(t));
				}
				return Ic(t), null;
			case 5:
				if (le(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (!r) {
						if (t.stateNode === null) throw Error(a(166));
						return Ic(t), null;
					}
					if (o = B.current, Ii(t)) Pi(t, o);
					else {
						var s = Vd(re.current);
						switch (o) {
							case 1:
								o = s.createElementNS("http://www.w3.org/2000/svg", i);
								break;
							case 2:
								o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
								break;
							default: switch (i) {
								case "svg":
									o = s.createElementNS("http://www.w3.org/2000/svg", i);
									break;
								case "math":
									o = s.createElementNS("http://www.w3.org/1998/Math/MathML", i);
									break;
								case "script":
									o = s.createElement("div"), o.innerHTML = "<script><\/script>", o = o.removeChild(o.firstChild);
									break;
								case "select":
									o = typeof r.is == "string" ? s.createElement("select", { is: r.is }) : s.createElement("select"), r.multiple ? o.multiple = !0 : r.size && (o.size = r.size);
									break;
								default: o = typeof r.is == "string" ? s.createElement(i, { is: r.is }) : s.createElement(i);
							}
						}
						o[tt] = t, o[nt] = r;
						a: for (s = t.child; s !== null;) {
							if (s.tag === 5 || s.tag === 6) o.appendChild(s.stateNode);
							else if (s.tag !== 4 && s.tag !== 27 && s.child !== null) {
								s.child.return = s, s = s.child;
								continue;
							}
							if (s === t) break a;
							for (; s.sibling === null;) {
								if (s.return === null || s.return === t) break a;
								s = s.return;
							}
							s.sibling.return = s.return, s = s.sibling;
						}
						t.stateNode = o;
						a: switch (Fd(o, i, r), i) {
							case "button":
							case "input":
							case "select":
							case "textarea":
								r = !!r.autoFocus;
								break a;
							case "img":
								r = !0;
								break a;
							default: r = !1;
						}
						r && jc(t);
					}
				}
				return Ic(t), Mc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
			case 6:
				if (e && t.stateNode != null) e.memoizedProps !== r && jc(t);
				else {
					if (typeof r != "string" && t.stateNode === null) throw Error(a(166));
					if (e = re.current, Ii(t)) {
						if (e = t.stateNode, n = t.memoizedProps, r = null, i = Oi, i !== null) switch (i.tag) {
							case 27:
							case 5: r = i.memoizedProps;
						}
						e[tt] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || Md(e.nodeValue, n)), e || Ni(t, !0);
					} else e = Vd(e).createTextNode(r), e[tt] = t, t.stateNode = e;
				}
				return Ic(t), null;
			case 31:
				if (n = t.memoizedState, e === null || e.memoizedState !== null) {
					if (r = Ii(t), n !== null) {
						if (e === null) {
							if (!r) throw Error(a(318));
							if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(a(557));
							e[tt] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Ic(t), e = !1;
					} else n = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
					if (!e) return t.flags & 256 ? (io(t), t) : (io(t), null);
					if (t.flags & 128) throw Error(a(558));
				}
				return Ic(t), null;
			case 13:
				if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
					if (i = Ii(t), r !== null && r.dehydrated !== null) {
						if (e === null) {
							if (!i) throw Error(a(318));
							if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(a(317));
							i[tt] = t;
						} else Li(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
						Ic(t), i = !1;
					} else i = Ri(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
					if (!i) return t.flags & 256 ? (io(t), t) : (io(t), null);
				}
				return io(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), o = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (o = r.memoizedState.cachePool.pool), o !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), Pc(t, t.updateQueue), Ic(t), null);
			case 4: return se(), e === null && Sd(t.stateNode.containerInfo), Ic(t), null;
			case 10: return Wi(t.type), Ic(t), null;
			case 19:
				if (R(ao), r = t.memoizedState, r === null) return Ic(t), null;
				if (i = (t.flags & 128) != 0, o = r.rendering, o === null) if (i) Fc(r, !1);
				else {
					if (Gl !== 0 || e !== null && e.flags & 128) for (e = t.child; e !== null;) {
						if (o = oo(e), o !== null) {
							for (t.flags |= 128, Fc(r, !1), e = o.updateQueue, t.updateQueue = e, Pc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) oi(n, e), n = n.sibling;
							return z(ao, ao.current & 1 | 2), W && Ci(t, r.treeForkCount), t.child;
						}
						e = e.sibling;
					}
					r.tail !== null && Se() > nu && (t.flags |= 128, i = !0, Fc(r, !1), t.lanes = 4194304);
				}
				else {
					if (!i) if (e = oo(o), e !== null) {
						if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, Pc(t, e), Fc(r, !0), r.tail === null && r.tailMode === "hidden" && !o.alternate && !W) return Ic(t), null;
					} else 2 * Se() - r.renderingStartTime > nu && n !== 536870912 && (t.flags |= 128, i = !0, Fc(r, !1), t.lanes = 4194304);
					r.isBackwards ? (o.sibling = t.child, t.child = o) : (e = r.last, e === null ? t.child = o : e.sibling = o, r.last = o);
				}
				return r.tail === null ? (Ic(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Se(), e.sibling = null, n = ao.current, z(ao, i ? n & 1 | 2 : n & 1), W && Ci(t, r.treeForkCount), e);
			case 22:
			case 23: return io(t), Za(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (Ic(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ic(t), n = t.updateQueue, n !== null && Pc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && R(pa), null;
			case 24: return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Wi(na), Ic(t), null;
			case 25: return null;
			case 30: return null;
		}
		throw Error(a(156, t.tag));
	}
	function Rc(e, t) {
		switch (Ei(t), t.tag) {
			case 1: return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 3: return Wi(na), se(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
			case 26:
			case 27:
			case 5: return le(t), null;
			case 31:
				if (t.memoizedState !== null) {
					if (io(t), t.alternate === null) throw Error(a(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 13:
				if (io(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
					if (t.alternate === null) throw Error(a(340));
					Li();
				}
				return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 19: return R(ao), null;
			case 4: return se(), null;
			case 10: return Wi(t.type), null;
			case 22:
			case 23: return io(t), Za(), e !== null && R(pa), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
			case 24: return Wi(na), null;
			case 25: return null;
			default: return null;
		}
	}
	function zc(e, t) {
		switch (Ei(t), t.tag) {
			case 3:
				Wi(na), se();
				break;
			case 26:
			case 27:
			case 5:
				le(t);
				break;
			case 4:
				se();
				break;
			case 31:
				t.memoizedState !== null && io(t);
				break;
			case 13:
				io(t);
				break;
			case 19:
				R(ao);
				break;
			case 10:
				Wi(t.type);
				break;
			case 22:
			case 23:
				io(t), Za(), e !== null && R(pa);
				break;
			case 24: Wi(na);
		}
	}
	function Bc(e, t) {
		try {
			var n = t.updateQueue, r = n === null ? null : n.lastEffect;
			if (r !== null) {
				var i = r.next;
				n = i;
				do {
					if ((n.tag & e) === e) {
						r = void 0;
						var a = n.create, o = n.inst;
						r = a(), o.destroy = r;
					}
					n = n.next;
				} while (n !== i);
			}
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function Vc(e, t, n) {
		try {
			var r = t.updateQueue, i = r === null ? null : r.lastEffect;
			if (i !== null) {
				var a = i.next;
				r = a;
				do {
					if ((r.tag & e) === e) {
						var o = r.inst, s = o.destroy;
						if (s !== void 0) {
							o.destroy = void 0, i = t;
							var c = n, l = s;
							try {
								l();
							} catch (e) {
								Gu(i, c, e);
							}
						}
					}
					r = r.next;
				} while (r !== a);
			}
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function Hc(e) {
		var t = e.updateQueue;
		if (t !== null) {
			var n = e.stateNode;
			try {
				Ka(t, n);
			} catch (t) {
				Gu(e, e.return, t);
			}
		}
	}
	function Uc(e, t, n) {
		n.props = Ws(e.type, e.memoizedProps), n.state = e.memoizedState;
		try {
			n.componentWillUnmount();
		} catch (n) {
			Gu(e, t, n);
		}
	}
	function Wc(e, t) {
		try {
			var n = e.ref;
			if (n !== null) {
				switch (e.tag) {
					case 26:
					case 27:
					case 5:
						var r = e.stateNode;
						break;
					case 30:
						r = e.stateNode;
						break;
					default: r = e.stateNode;
				}
				typeof n == "function" ? e.refCleanup = n(r) : n.current = r;
			}
		} catch (n) {
			Gu(e, t, n);
		}
	}
	function Gc(e, t) {
		var n = e.ref, r = e.refCleanup;
		if (n !== null) if (typeof r == "function") try {
			r();
		} catch (n) {
			Gu(e, t, n);
		} finally {
			e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
		}
		else if (typeof n == "function") try {
			n(null);
		} catch (n) {
			Gu(e, t, n);
		}
		else n.current = null;
	}
	function Kc(e) {
		var t = e.type, n = e.memoizedProps, r = e.stateNode;
		try {
			a: switch (t) {
				case "button":
				case "input":
				case "select":
				case "textarea":
					n.autoFocus && r.focus();
					break a;
				case "img": n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet);
			}
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	function qc(e, t, n) {
		try {
			var r = e.stateNode;
			Id(r, e.type, n, t), r[nt] = t;
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	function Jc(e) {
		return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Qd(e.type) || e.tag === 4;
	}
	function Yc(e) {
		a: for (;;) {
			for (; e.sibling === null;) {
				if (e.return === null || Jc(e.return)) return null;
				e = e.return;
			}
			for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
				if (e.tag === 27 && Qd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
				e.child.return = e, e = e.child;
			}
			if (!(e.flags & 2)) return e.stateNode;
		}
	}
	function Xc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Jt));
		else if (r !== 4 && (r === 27 && Qd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null)) for (Xc(e, t, n), e = e.sibling; e !== null;) Xc(e, t, n), e = e.sibling;
	}
	function Zc(e, t, n) {
		var r = e.tag;
		if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
		else if (r !== 4 && (r === 27 && Qd(e.type) && (n = e.stateNode), e = e.child, e !== null)) for (Zc(e, t, n), e = e.sibling; e !== null;) Zc(e, t, n), e = e.sibling;
	}
	function Qc(e) {
		var t = e.stateNode, n = e.memoizedProps;
		try {
			for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
			Fd(t, r, n), t[tt] = e, t[nt] = n;
		} catch (t) {
			Gu(e, e.return, t);
		}
	}
	var $c = !1, el = !1, tl = !1, nl = typeof WeakSet == "function" ? WeakSet : Set, rl = null;
	function il(e, t) {
		if (e = e.containerInfo, zd = sp, e = Sr(e), Cr(e)) {
			if ("selectionStart" in e) var n = {
				start: e.selectionStart,
				end: e.selectionEnd
			};
			else a: {
				n = (n = e.ownerDocument) && n.defaultView || window;
				var r = n.getSelection && n.getSelection();
				if (r && r.rangeCount !== 0) {
					n = r.anchorNode;
					var i = r.anchorOffset, o = r.focusNode;
					r = r.focusOffset;
					try {
						n.nodeType, o.nodeType;
					} catch {
						n = null;
						break a;
					}
					var s = 0, c = -1, l = -1, u = 0, d = 0, f = e, p = null;
					b: for (;;) {
						for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = s + i), f !== o || r !== 0 && f.nodeType !== 3 || (l = s + r), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
						for (;;) {
							if (f === e) break b;
							if (p === n && ++u === i && (c = s), p === o && ++d === r && (l = s), (m = f.nextSibling) !== null) break;
							f = p, p = f.parentNode;
						}
						f = m;
					}
					n = c === -1 || l === -1 ? null : {
						start: c,
						end: l
					};
				} else n = null;
			}
			n ||= {
				start: 0,
				end: 0
			};
		} else n = null;
		for (Bd = {
			focusedElem: e,
			selectionRange: n
		}, sp = !1, rl = t; rl !== null;) if (t = rl, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, rl = e;
		else for (; rl !== null;) {
			switch (t = rl, o = t.alternate, e = t.flags, t.tag) {
				case 0:
					if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null)) for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
					break;
				case 11:
				case 15: break;
				case 1:
					if (e & 1024 && o !== null) {
						e = void 0, n = t, i = o.memoizedProps, o = o.memoizedState, r = n.stateNode;
						try {
							var h = Ws(n.type, i);
							e = r.getSnapshotBeforeUpdate(h, o), r.__reactInternalSnapshotBeforeUpdate = e;
						} catch (e) {
							Gu(n, n.return, e);
						}
					}
					break;
				case 3:
					if (e & 1024) {
						if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) tf(e);
						else if (n === 1) switch (e.nodeName) {
							case "HEAD":
							case "HTML":
							case "BODY":
								tf(e);
								break;
							default: e.textContent = "";
						}
					}
					break;
				case 5:
				case 26:
				case 27:
				case 6:
				case 4:
				case 17: break;
				default: if (e & 1024) throw Error(a(163));
			}
			if (e = t.sibling, e !== null) {
				e.return = t.return, rl = e;
				break;
			}
			rl = t.return;
		}
	}
	function al(e, t, n) {
		var r = n.flags;
		switch (n.tag) {
			case 0:
			case 11:
			case 15:
				bl(e, n), r & 4 && Bc(5, n);
				break;
			case 1:
				if (bl(e, n), r & 4) if (e = n.stateNode, t === null) try {
					e.componentDidMount();
				} catch (e) {
					Gu(n, n.return, e);
				}
				else {
					var i = Ws(n.type, t.memoizedProps);
					t = t.memoizedState;
					try {
						e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate);
					} catch (e) {
						Gu(n, n.return, e);
					}
				}
				r & 64 && Hc(n), r & 512 && Wc(n, n.return);
				break;
			case 3:
				if (bl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
					if (t = null, n.child !== null) switch (n.child.tag) {
						case 27:
						case 5:
							t = n.child.stateNode;
							break;
						case 1: t = n.child.stateNode;
					}
					try {
						Ka(e, t);
					} catch (e) {
						Gu(n, n.return, e);
					}
				}
				break;
			case 27: t === null && r & 4 && Qc(n);
			case 26:
			case 5:
				bl(e, n), t === null && r & 4 && Kc(n), r & 512 && Wc(n, n.return);
				break;
			case 12:
				bl(e, n);
				break;
			case 31:
				bl(e, n), r & 4 && dl(e, n);
				break;
			case 13:
				bl(e, n), r & 4 && fl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = Yu.bind(null, n), cf(e, n))));
				break;
			case 22:
				if (r = n.memoizedState !== null || $c, !r) {
					t = t !== null && t.memoizedState !== null || el, i = $c;
					var a = el;
					$c = r, (el = t) && !a ? Sl(e, n, (n.subtreeFlags & 8772) != 0) : bl(e, n), $c = i, el = a;
				}
				break;
			case 30: break;
			default: bl(e, n);
		}
	}
	function ol(e) {
		var t = e.alternate;
		t !== null && (e.alternate = null, ol(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && lt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
	}
	var sl = null, cl = !1;
	function ll(e, t, n) {
		for (n = n.child; n !== null;) ul(e, t, n), n = n.sibling;
	}
	function ul(e, t, n) {
		if (je && typeof je.onCommitFiberUnmount == "function") try {
			je.onCommitFiberUnmount(Ae, n);
		} catch {}
		switch (n.tag) {
			case 26:
				el || Gc(n, t), ll(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
				break;
			case 27:
				el || Gc(n, t);
				var r = sl, i = cl;
				Qd(n.type) && (sl = n.stateNode, cl = !1), ll(e, t, n), mf(n.stateNode), sl = r, cl = i;
				break;
			case 5: el || Gc(n, t);
			case 6:
				if (r = sl, i = cl, sl = null, ll(e, t, n), sl = r, cl = i, sl !== null) if (cl) try {
					(sl.nodeType === 9 ? sl.body : sl.nodeName === "HTML" ? sl.ownerDocument.body : sl).removeChild(n.stateNode);
				} catch (e) {
					Gu(n, t, e);
				}
				else try {
					sl.removeChild(n.stateNode);
				} catch (e) {
					Gu(n, t, e);
				}
				break;
			case 18:
				sl !== null && (cl ? (e = sl, $d(e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, n.stateNode), Np(e)) : $d(sl, n.stateNode));
				break;
			case 4:
				r = sl, i = cl, sl = n.stateNode.containerInfo, cl = !0, ll(e, t, n), sl = r, cl = i;
				break;
			case 0:
			case 11:
			case 14:
			case 15:
				Vc(2, n, t), el || Vc(4, n, t), ll(e, t, n);
				break;
			case 1:
				el || (Gc(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function" && Uc(n, t, r)), ll(e, t, n);
				break;
			case 21:
				ll(e, t, n);
				break;
			case 22:
				el = (r = el) || n.memoizedState !== null, ll(e, t, n), el = r;
				break;
			default: ll(e, t, n);
		}
	}
	function dl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
			e = e.dehydrated;
			try {
				Np(e);
			} catch (e) {
				Gu(t, t.return, e);
			}
		}
	}
	function fl(e, t) {
		if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
			Np(e);
		} catch (e) {
			Gu(t, t.return, e);
		}
	}
	function pl(e) {
		switch (e.tag) {
			case 31:
			case 13:
			case 19:
				var t = e.stateNode;
				return t === null && (t = e.stateNode = new nl()), t;
			case 22: return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new nl()), t;
			default: throw Error(a(435, e.tag));
		}
	}
	function ml(e, t) {
		var n = pl(e);
		t.forEach(function(t) {
			if (!n.has(t)) {
				n.add(t);
				var r = Xu.bind(null, e, t);
				t.then(r, r);
			}
		});
	}
	function hl(e, t) {
		var n = t.deletions;
		if (n !== null) for (var r = 0; r < n.length; r++) {
			var i = n[r], o = e, s = t, c = s;
			a: for (; c !== null;) {
				switch (c.tag) {
					case 27:
						if (Qd(c.type)) {
							sl = c.stateNode, cl = !1;
							break a;
						}
						break;
					case 5:
						sl = c.stateNode, cl = !1;
						break a;
					case 3:
					case 4:
						sl = c.stateNode.containerInfo, cl = !0;
						break a;
				}
				c = c.return;
			}
			if (sl === null) throw Error(a(160));
			ul(o, s, i), sl = null, cl = !1, o = i.alternate, o !== null && (o.return = null), i.return = null;
		}
		if (t.subtreeFlags & 13886) for (t = t.child; t !== null;) _l(t, e), t = t.sibling;
	}
	var gl = null;
	function _l(e, t) {
		var n = e.alternate, r = e.flags;
		switch (e.tag) {
			case 0:
			case 11:
			case 14:
			case 15:
				hl(t, e), vl(e), r & 4 && (Vc(3, e, e.return), Bc(3, e), Vc(5, e, e.return));
				break;
			case 1:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 64 && $c && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
				break;
			case 26:
				var i = gl;
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), r & 4) {
					var o = n === null ? null : n.memoizedState;
					if (r = e.memoizedState, n === null) if (r === null) if (e.stateNode === null) {
						a: {
							r = e.type, n = e.memoizedProps, i = i.ownerDocument || i;
							b: switch (r) {
								case "title":
									o = i.getElementsByTagName("title")[0], (!o || o[ct] || o[tt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = i.createElement(r), i.head.insertBefore(o, i.querySelector("head > title"))), Fd(o, r, n), o[tt] = e, mt(o), r = o;
									break a;
								case "link":
									var s = Vf("link", "href", i).get(r + (n.href || ""));
									if (s) {
										for (var c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && o.getAttribute("rel") === (n.rel == null ? null : n.rel) && o.getAttribute("title") === (n.title == null ? null : n.title) && o.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = i.createElement(r), Fd(o, r, n), i.head.appendChild(o);
									break;
								case "meta":
									if (s = Vf("meta", "content", i).get(r + (n.content || ""))) {
										for (c = 0; c < s.length; c++) if (o = s[c], o.getAttribute("content") === (n.content == null ? null : "" + n.content) && o.getAttribute("name") === (n.name == null ? null : n.name) && o.getAttribute("property") === (n.property == null ? null : n.property) && o.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && o.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
											s.splice(c, 1);
											break b;
										}
									}
									o = i.createElement(r), Fd(o, r, n), i.head.appendChild(o);
									break;
								default: throw Error(a(468, r));
							}
							o[tt] = e, mt(o), r = o;
						}
						e.stateNode = r;
					} else Hf(i, e.type, e.stateNode);
					else e.stateNode = If(i, r, e.memoizedProps);
					else o === r ? r === null && e.stateNode !== null && qc(e, e.memoizedProps, n.memoizedProps) : (o === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : o.count--, r === null ? Hf(i, e.type, e.stateNode) : If(i, r, e.memoizedProps));
				}
				break;
			case 27:
				hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), n !== null && r & 4 && qc(e, e.memoizedProps, n.memoizedProps);
				break;
			case 5:
				if (hl(t, e), vl(e), r & 512 && (el || n === null || Gc(n, n.return)), e.flags & 32) {
					i = e.stateNode;
					try {
						Bt(i, "");
					} catch (t) {
						Gu(e, e.return, t);
					}
				}
				r & 4 && e.stateNode != null && (i = e.memoizedProps, qc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (tl = !0);
				break;
			case 6:
				if (hl(t, e), vl(e), r & 4) {
					if (e.stateNode === null) throw Error(a(162));
					r = e.memoizedProps, n = e.stateNode;
					try {
						n.nodeValue = r;
					} catch (t) {
						Gu(e, e.return, t);
					}
				}
				break;
			case 3:
				if (Bf = null, i = gl, gl = _f(t.containerInfo), hl(t, e), gl = i, vl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
					Np(t.containerInfo);
				} catch (t) {
					Gu(e, e.return, t);
				}
				tl && (tl = !1, yl(e));
				break;
			case 4:
				r = gl, gl = _f(e.stateNode.containerInfo), hl(t, e), vl(e), gl = r;
				break;
			case 12:
				hl(t, e), vl(e);
				break;
			case 31:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 13:
				hl(t, e), vl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (eu = Se()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 22:
				i = e.memoizedState !== null;
				var l = n !== null && n.memoizedState !== null, u = $c, d = el;
				if ($c = u || i, el = d || l, hl(t, e), el = d, $c = u, vl(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || $c || el || xl(e)), n = null, t = e;;) {
					if (t.tag === 5 || t.tag === 26) {
						if (n === null) {
							l = n = t;
							try {
								if (o = l.stateNode, i) s = o.style, typeof s.setProperty == "function" ? s.setProperty("display", "none", "important") : s.display = "none";
								else {
									c = l.stateNode;
									var f = l.memoizedProps.style, p = f != null && f.hasOwnProperty("display") ? f.display : null;
									c.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
								}
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if (t.tag === 6) {
						if (n === null) {
							l = t;
							try {
								l.stateNode.nodeValue = i ? "" : l.memoizedProps;
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if (t.tag === 18) {
						if (n === null) {
							l = t;
							try {
								var m = l.stateNode;
								i ? ef(m, !0) : ef(l.stateNode, !1);
							} catch (e) {
								Gu(l, l.return, e);
							}
						}
					} else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
						t.child.return = t, t = t.child;
						continue;
					}
					if (t === e) break a;
					for (; t.sibling === null;) {
						if (t.return === null || t.return === e) break a;
						n === t && (n = null), t = t.return;
					}
					n === t && (n = null), t.sibling.return = t.return, t = t.sibling;
				}
				r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ml(e, n))));
				break;
			case 19:
				hl(t, e), vl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ml(e, r)));
				break;
			case 30: break;
			case 21: break;
			default: hl(t, e), vl(e);
		}
	}
	function vl(e) {
		var t = e.flags;
		if (t & 2) {
			try {
				for (var n, r = e.return; r !== null;) {
					if (Jc(r)) {
						n = r;
						break;
					}
					r = r.return;
				}
				if (n == null) throw Error(a(160));
				switch (n.tag) {
					case 27:
						var i = n.stateNode;
						Zc(e, Yc(e), i);
						break;
					case 5:
						var o = n.stateNode;
						n.flags & 32 && (Bt(o, ""), n.flags &= -33), Zc(e, Yc(e), o);
						break;
					case 3:
					case 4:
						var s = n.stateNode.containerInfo;
						Xc(e, Yc(e), s);
						break;
					default: throw Error(a(161));
				}
			} catch (t) {
				Gu(e, e.return, t);
			}
			e.flags &= -3;
		}
		t & 4096 && (e.flags &= -4097);
	}
	function yl(e) {
		if (e.subtreeFlags & 1024) for (e = e.child; e !== null;) {
			var t = e;
			yl(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling;
		}
	}
	function bl(e, t) {
		if (t.subtreeFlags & 8772) for (t = t.child; t !== null;) al(e, t.alternate, t), t = t.sibling;
	}
	function xl(e) {
		for (e = e.child; e !== null;) {
			var t = e;
			switch (t.tag) {
				case 0:
				case 11:
				case 14:
				case 15:
					Vc(4, t, t.return), xl(t);
					break;
				case 1:
					Gc(t, t.return);
					var n = t.stateNode;
					typeof n.componentWillUnmount == "function" && Uc(t, t.return, n), xl(t);
					break;
				case 27: mf(t.stateNode);
				case 26:
				case 5:
					Gc(t, t.return), xl(t);
					break;
				case 22:
					t.memoizedState === null && xl(t);
					break;
				case 30:
					xl(t);
					break;
				default: xl(t);
			}
			e = e.sibling;
		}
	}
	function Sl(e, t, n) {
		for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
			var r = t.alternate, i = e, a = t, o = a.flags;
			switch (a.tag) {
				case 0:
				case 11:
				case 15:
					Sl(i, a, n), Bc(4, a);
					break;
				case 1:
					if (Sl(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == "function") try {
						i.componentDidMount();
					} catch (e) {
						Gu(r, r.return, e);
					}
					if (r = a, i = r.updateQueue, i !== null) {
						var s = r.stateNode;
						try {
							var c = i.shared.hiddenCallbacks;
							if (c !== null) for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ga(c[i], s);
						} catch (e) {
							Gu(r, r.return, e);
						}
					}
					n && o & 64 && Hc(a), Wc(a, a.return);
					break;
				case 27: Qc(a);
				case 26:
				case 5:
					Sl(i, a, n), n && r === null && o & 4 && Kc(a), Wc(a, a.return);
					break;
				case 12:
					Sl(i, a, n);
					break;
				case 31:
					Sl(i, a, n), n && o & 4 && dl(i, a);
					break;
				case 13:
					Sl(i, a, n), n && o & 4 && fl(i, a);
					break;
				case 22:
					a.memoizedState === null && Sl(i, a, n), Wc(a, a.return);
					break;
				case 30: break;
				default: Sl(i, a, n);
			}
			t = t.sibling;
		}
	}
	function Cl(e, t) {
		var n = null;
		e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ia(n));
	}
	function wl(e, t) {
		e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e));
	}
	function Tl(e, t, n, r) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) El(e, t, n, r), t = t.sibling;
	}
	function El(e, t, n, r) {
		var i = t.flags;
		switch (t.tag) {
			case 0:
			case 11:
			case 15:
				Tl(e, t, n, r), i & 2048 && Bc(9, t);
				break;
			case 1:
				Tl(e, t, n, r);
				break;
			case 3:
				Tl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ia(e)));
				break;
			case 12:
				if (i & 2048) {
					Tl(e, t, n, r), e = t.stateNode;
					try {
						var a = t.memoizedProps, o = a.id, s = a.onPostCommit;
						typeof s == "function" && s(o, t.alternate === null ? "mount" : "update", e.passiveEffectDuration, -0);
					} catch (e) {
						Gu(t, t.return, e);
					}
				} else Tl(e, t, n, r);
				break;
			case 31:
				Tl(e, t, n, r);
				break;
			case 13:
				Tl(e, t, n, r);
				break;
			case 23: break;
			case 22:
				a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? Tl(e, t, n, r) : (a._visibility |= 2, Dl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? Tl(e, t, n, r) : Ol(e, t), i & 2048 && Cl(o, t);
				break;
			case 24:
				Tl(e, t, n, r), i & 2048 && wl(t.alternate, t);
				break;
			default: Tl(e, t, n, r);
		}
	}
	function Dl(e, t, n, r, i) {
		for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
			var a = e, o = t, s = n, c = r, l = o.flags;
			switch (o.tag) {
				case 0:
				case 11:
				case 15:
					Dl(a, o, s, c, i), Bc(8, o);
					break;
				case 23: break;
				case 22:
					var u = o.stateNode;
					o.memoizedState === null ? (u._visibility |= 2, Dl(a, o, s, c, i)) : u._visibility & 2 ? Dl(a, o, s, c, i) : Ol(a, o), i && l & 2048 && Cl(o.alternate, o);
					break;
				case 24:
					Dl(a, o, s, c, i), i && l & 2048 && wl(o.alternate, o);
					break;
				default: Dl(a, o, s, c, i);
			}
			t = t.sibling;
		}
	}
	function Ol(e, t) {
		if (t.subtreeFlags & 10256) for (t = t.child; t !== null;) {
			var n = e, r = t, i = r.flags;
			switch (r.tag) {
				case 22:
					Ol(n, r), i & 2048 && Cl(r.alternate, r);
					break;
				case 24:
					Ol(n, r), i & 2048 && wl(r.alternate, r);
					break;
				default: Ol(n, r);
			}
			t = t.sibling;
		}
	}
	var kl = 8192;
	function Al(e, t, n) {
		if (e.subtreeFlags & kl) for (e = e.child; e !== null;) jl(e, t, n), e = e.sibling;
	}
	function jl(e, t, n) {
		switch (e.tag) {
			case 26:
				Al(e, t, n), e.flags & kl && e.memoizedState !== null && Gf(n, gl, e.memoizedState, e.memoizedProps);
				break;
			case 5:
				Al(e, t, n);
				break;
			case 3:
			case 4:
				var r = gl;
				gl = _f(e.stateNode.containerInfo), Al(e, t, n), gl = r;
				break;
			case 22:
				e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = kl, kl = 16777216, Al(e, t, n), kl = r) : Al(e, t, n));
				break;
			default: Al(e, t, n);
		}
	}
	function Ml(e) {
		var t = e.alternate;
		if (t !== null && (e = t.child, e !== null)) {
			t.child = null;
			do
				t = e.sibling, e.sibling = null, e = t;
			while (e !== null);
		}
	}
	function Nl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		if (e.subtreeFlags & 10256) for (e = e.child; e !== null;) Pl(e), e = e.sibling;
	}
	function Pl(e) {
		switch (e.tag) {
			case 0:
			case 11:
			case 15:
				Nl(e), e.flags & 2048 && Vc(9, e, e.return);
				break;
			case 3:
				Nl(e);
				break;
			case 12:
				Nl(e);
				break;
			case 22:
				var t = e.stateNode;
				e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Fl(e)) : Nl(e);
				break;
			default: Nl(e);
		}
	}
	function Fl(e) {
		var t = e.deletions;
		if (e.flags & 16) {
			if (t !== null) for (var n = 0; n < t.length; n++) {
				var r = t[n];
				rl = r, Il(r, e);
			}
			Ml(e);
		}
		for (e = e.child; e !== null;) {
			switch (t = e, t.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, t, t.return), Fl(t);
					break;
				case 22:
					n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Fl(t));
					break;
				default: Fl(t);
			}
			e = e.sibling;
		}
	}
	function Il(e, t) {
		for (; rl !== null;) {
			var n = rl;
			switch (n.tag) {
				case 0:
				case 11:
				case 15:
					Vc(8, n, t);
					break;
				case 23:
				case 22:
					if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
						var r = n.memoizedState.cachePool.pool;
						r != null && r.refCount++;
					}
					break;
				case 24: ia(n.memoizedState.cache);
			}
			if (r = n.child, r !== null) r.return = n, rl = r;
			else a: for (n = e; rl !== null;) {
				r = rl;
				var i = r.sibling, a = r.return;
				if (ol(r), r === n) {
					rl = null;
					break a;
				}
				if (i !== null) {
					i.return = a, rl = i;
					break a;
				}
				rl = a;
			}
		}
	}
	var Ll = {
		getCacheForType: function(e) {
			var t = Xi(na), n = t.data.get(e);
			return n === void 0 && (n = e(), t.data.set(e, n)), n;
		},
		cacheSignal: function() {
			return Xi(na).controller.signal;
		}
	}, Rl = typeof WeakMap == "function" ? WeakMap : Map, K = 0, zl = null, q = null, J = 0, Y = 0, Bl = null, Vl = !1, Hl = !1, Ul = !1, Wl = 0, Gl = 0, Kl = 0, ql = 0, Jl = 0, Yl = 0, Xl = 0, Zl = null, Ql = null, $l = !1, eu = 0, tu = 0, nu = Infinity, ru = null, iu = null, au = 0, ou = null, su = null, cu = 0, lu = 0, uu = null, du = null, fu = 0, pu = null;
	function X() {
		return K & 2 && J !== 0 ? J & -J : N.T === null ? Qe() : dd();
	}
	function mu() {
		if (Yl === 0) if (!(J & 536870912) || W) {
			var e = Le;
			Le <<= 1, !(Le & 3932160) && (Le = 262144), Yl = e;
		} else Yl = 536870912;
		return e = Qa.current, e !== null && (e.flags |= 32), Yl;
	}
	function hu(e, t, n) {
		(e === zl && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) && (Su(e, 0), yu(e, J, Yl, !1)), Ge(e, n), (!(K & 2) || e !== zl) && (e === zl && (!(K & 2) && (ql |= n), Gl === 4 && yu(e, J, Yl, !1)), id(e));
	}
	function gu(e, t, n) {
		if (K & 6) throw Error(a(327));
		var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || Ve(e, t), i = r ? Au(e, t) : Ou(e, t, !0), o = r;
		do {
			if (i === 0) {
				Hl && !r && yu(e, t, 0, !1);
				break;
			} else {
				if (n = e.current.alternate, o && !vu(n)) {
					i = Ou(e, t, !1), o = !1;
					continue;
				}
				if (i === 2) {
					if (o = t, e.errorRecoveryDisabledLanes & o) var s = 0;
					else s = e.pendingLanes & -536870913, s = s === 0 ? s & 536870912 ? 536870912 : 0 : s;
					if (s !== 0) {
						t = s;
						a: {
							var c = e;
							i = Zl;
							var l = c.current.memoizedState.isDehydrated;
							if (l && (Su(c, s).flags |= 256), s = Ou(c, s, !1), s !== 2) {
								if (Ul && !l) {
									c.errorRecoveryDisabledLanes |= o, ql |= o, i = 4;
									break a;
								}
								o = Ql, Ql = i, o !== null && (Ql === null ? Ql = o : Ql.push.apply(Ql, o));
							}
							i = s;
						}
						if (o = !1, i !== 2) continue;
					}
				}
				if (i === 1) {
					Su(e, 0), yu(e, t, 0, !0);
					break;
				}
				a: {
					switch (r = e, o = i, o) {
						case 0:
						case 1: throw Error(a(345));
						case 4: if ((t & 4194048) !== t) break;
						case 6:
							yu(r, t, Yl, !Vl);
							break a;
						case 2:
							Ql = null;
							break;
						case 3:
						case 5: break;
						default: throw Error(a(329));
					}
					if ((t & 62914560) === t && (i = eu + 300 - Se(), 10 < i)) {
						if (yu(r, t, Yl, !Vl), Be(r, 0, !0) !== 0) break a;
						cu = t, r.timeoutHandle = qd(_u.bind(null, r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, "Throttled", -0, 0), i);
						break a;
					}
					_u(r, n, Ql, ru, $l, t, Yl, ql, Xl, Vl, o, null, -0, 0);
				}
			}
			break;
		} while (1);
		id(e);
	}
	function _u(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
		if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
			d = {
				stylesheets: null,
				count: 0,
				imgCount: 0,
				imgBytes: 0,
				suspenseyImages: [],
				waitingForImages: !0,
				waitingForViewTransition: !1,
				unsuspend: Jt
			}, jl(t, a, d);
			var m = (a & 62914560) === a ? eu - Se() : (a & 4194048) === a ? tu - Se() : 0;
			if (m = qf(d, m), m !== null) {
				cu = a, e.cancelPendingCommit = m(Lu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), yu(e, a, o, !l);
				return;
			}
		}
		Lu(e, t, a, n, r, i, o, s, c);
	}
	function vu(e) {
		for (var t = e;;) {
			var n = t.tag;
			if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null))) for (var r = 0; r < n.length; r++) {
				var i = n[r], a = i.getSnapshot;
				i = i.value;
				try {
					if (!_r(a(), i)) return !1;
				} catch {
					return !1;
				}
			}
			if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
			else {
				if (t === e) break;
				for (; t.sibling === null;) {
					if (t.return === null || t.return === e) return !0;
					t = t.return;
				}
				t.sibling.return = t.return, t = t.sibling;
			}
		}
		return !0;
	}
	function yu(e, t, n, r) {
		t &= ~Jl, t &= ~ql, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
		for (var i = t; 0 < i;) {
			var a = 31 - Ne(i), o = 1 << a;
			r[a] = -1, i &= ~o;
		}
		n !== 0 && qe(e, n, t);
	}
	function bu() {
		return K & 6 ? !0 : (ad(0, !1), !1);
	}
	function xu() {
		if (q !== null) {
			if (Y === 0) var e = q.return;
			else e = q, Hi = Vi = null, Eo(e), Da = null, Oa = 0, e = q;
			for (; e !== null;) zc(e.alternate, e), e = e.return;
			q = null;
		}
	}
	function Su(e, t) {
		var n = e.timeoutHandle;
		n !== -1 && (e.timeoutHandle = -1, Jd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), cu = 0, xu(), zl = e, q = n = ai(e.current, null), J = t, Y = 0, Bl = null, Vl = !1, Hl = Ve(e, t), Ul = !1, Xl = Yl = Jl = ql = Kl = Gl = 0, Ql = Zl = null, $l = !1, t & 8 && (t |= t & 32);
		var r = e.entangledLanes;
		if (r !== 0) for (e = e.entanglements, r &= t; 0 < r;) {
			var i = 31 - Ne(r), a = 1 << i;
			t |= e[i], r &= ~a;
		}
		return Wl = t, Yr(), n;
	}
	function Cu(e, t) {
		G = null, N.H = Is, t === _a || t === ya ? (t = Ta(), Y = 3) : t === va ? (t = Ta(), Y = 4) : Y = t === ec ? 8 : typeof t == "object" && t && typeof t.then == "function" ? 6 : 1, Bl = t, q === null && (Gl = 1, Js(e, pi(t, e.current)));
	}
	function wu() {
		var e = Qa.current;
		return e === null ? !0 : (J & 4194048) === J ? $a === null : (J & 62914560) === J || J & 536870912 ? e === $a : !1;
	}
	function Tu() {
		var e = N.H;
		return N.H = Is, e === null ? Is : e;
	}
	function Eu() {
		var e = N.A;
		return N.A = Ll, e;
	}
	function Du() {
		Gl = 4, Vl || (J & 4194048) !== J && Qa.current !== null || (Hl = !0), !(Kl & 134217727) && !(ql & 134217727) || zl === null || yu(zl, J, Yl, !1);
	}
	function Ou(e, t, n) {
		var r = K;
		K |= 2;
		var i = Tu(), a = Eu();
		(zl !== e || J !== t) && (ru = null, Su(e, t)), t = !1;
		var o = Gl;
		a: do
			try {
				if (Y !== 0 && q !== null) {
					var s = q, c = Bl;
					switch (Y) {
						case 8:
							xu(), o = 6;
							break a;
						case 3:
						case 2:
						case 9:
						case 6:
							Qa.current === null && (t = !0);
							var l = Y;
							if (Y = 0, Bl = null, Pu(e, s, c, l), n && Hl) {
								o = 0;
								break a;
							}
							break;
						default: l = Y, Y = 0, Bl = null, Pu(e, s, c, l);
					}
				}
				ku(), o = Gl;
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return t && e.shellSuspendCounter++, Hi = Vi = null, K = r, N.H = i, N.A = a, q === null && (zl = null, J = 0, Yr()), o;
	}
	function ku() {
		for (; q !== null;) Mu(q);
	}
	function Au(e, t) {
		var n = K;
		K |= 2;
		var r = Tu(), i = Eu();
		zl !== e || J !== t ? (ru = null, nu = Se() + 500, Su(e, t)) : Hl = Ve(e, t);
		a: do
			try {
				if (Y !== 0 && q !== null) {
					t = q;
					var o = Bl;
					b: switch (Y) {
						case 1:
							Y = 0, Bl = null, Pu(e, t, o, 1);
							break;
						case 2:
						case 9:
							if (xa(o)) {
								Y = 0, Bl = null, Nu(t);
								break;
							}
							t = function() {
								Y !== 2 && Y !== 9 || zl !== e || (Y = 7), id(e);
							}, o.then(t, t);
							break a;
						case 3:
							Y = 7;
							break a;
						case 4:
							Y = 5;
							break a;
						case 7:
							xa(o) ? (Y = 0, Bl = null, Nu(t)) : (Y = 0, Bl = null, Pu(e, t, o, 7));
							break;
						case 5:
							var s = null;
							switch (q.tag) {
								case 26: s = q.memoizedState;
								case 5:
								case 27:
									var c = q;
									if (s ? Wf(s) : c.stateNode.complete) {
										Y = 0, Bl = null;
										var l = c.sibling;
										if (l !== null) q = l;
										else {
											var u = c.return;
											u === null ? q = null : (q = u, Fu(u));
										}
										break b;
									}
							}
							Y = 0, Bl = null, Pu(e, t, o, 5);
							break;
						case 6:
							Y = 0, Bl = null, Pu(e, t, o, 6);
							break;
						case 8:
							xu(), Gl = 6;
							break a;
						default: throw Error(a(462));
					}
				}
				ju();
				break;
			} catch (t) {
				Cu(e, t);
			}
		while (1);
		return Hi = Vi = null, N.H = r, N.A = i, K = n, q === null ? (zl = null, J = 0, Yr(), Gl) : 0;
	}
	function ju() {
		for (; q !== null && !be();) Mu(q);
	}
	function Mu(e) {
		var t = Ac(e.alternate, e, Wl);
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
	}
	function Nu(e) {
		var t = e, n = t.alternate;
		switch (t.tag) {
			case 15:
			case 0:
				t = mc(n, t, t.pendingProps, t.type, void 0, J);
				break;
			case 11:
				t = mc(n, t, t.pendingProps, t.type.render, t.ref, J);
				break;
			case 5: Eo(t);
			default: zc(n, t), t = q = oi(t, Wl), t = Ac(n, t, Wl);
		}
		e.memoizedProps = e.pendingProps, t === null ? Fu(e) : q = t;
	}
	function Pu(e, t, n, r) {
		Hi = Vi = null, Eo(t), Da = null, Oa = 0;
		var i = t.return;
		try {
			if ($s(e, i, t, n, J)) {
				Gl = 1, Js(e, pi(n, e.current)), q = null;
				return;
			}
		} catch (t) {
			if (i !== null) throw q = i, t;
			Gl = 1, Js(e, pi(n, e.current)), q = null;
			return;
		}
		t.flags & 32768 ? (W || r === 1 ? e = !0 : Hl || J & 536870912 ? e = !1 : (Vl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = Qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Iu(t, e)) : Fu(t);
	}
	function Fu(e) {
		var t = e;
		do {
			if (t.flags & 32768) {
				Iu(t, Vl);
				return;
			}
			e = t.return;
			var n = Lc(t.alternate, t, Wl);
			if (n !== null) {
				q = n;
				return;
			}
			if (t = t.sibling, t !== null) {
				q = t;
				return;
			}
			q = t = e;
		} while (t !== null);
		Gl === 0 && (Gl = 5);
	}
	function Iu(e, t) {
		do {
			var n = Rc(e.alternate, e);
			if (n !== null) {
				n.flags &= 32767, q = n;
				return;
			}
			if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
				q = e;
				return;
			}
			q = e = n;
		} while (e !== null);
		Gl = 6, q = null;
	}
	function Lu(e, t, n, r, i, o, s, c, l) {
		e.cancelPendingCommit = null;
		do
			Hu();
		while (au !== 0);
		if (K & 6) throw Error(a(327));
		if (t !== null) {
			if (t === e.current) throw Error(a(177));
			if (o = t.lanes | t.childLanes, o |= Jr, Ke(e, n, o, s, c, l), e === zl && (q = zl = null, J = 0), su = t, ou = e, cu = n, lu = o, uu = i, du = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Zu(V, function() {
				return Uu(), null;
			})) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
				r = N.T, N.T = null, i = P.p, P.p = 2, s = K, K |= 4;
				try {
					il(e, t, n);
				} finally {
					K = s, P.p = i, N.T = r;
				}
			}
			au = 1, Ru(), zu(), Bu();
		}
	}
	function Ru() {
		if (au === 1) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 13878) != 0;
			if (t.subtreeFlags & 13878 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = K;
				K |= 4;
				try {
					_l(t, e);
					var a = Bd, o = Sr(e.containerInfo), s = a.focusedElem, c = a.selectionRange;
					if (o !== s && s && s.ownerDocument && xr(s.ownerDocument.documentElement, s)) {
						if (c !== null && Cr(s)) {
							var l = c.start, u = c.end;
							if (u === void 0 && (u = l), "selectionStart" in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
							else {
								var d = s.ownerDocument || document, f = d && d.defaultView || window;
								if (f.getSelection) {
									var p = f.getSelection(), m = s.textContent.length, h = Math.min(c.start, m), g = c.end === void 0 ? h : Math.min(c.end, m);
									!p.extend && h > g && (o = g, g = h, h = o);
									var _ = br(s, h), v = br(s, g);
									if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
										var y = d.createRange();
										y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y));
									}
								}
							}
						}
						for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
							element: p,
							left: p.scrollLeft,
							top: p.scrollTop
						});
						for (typeof s.focus == "function" && s.focus(), s = 0; s < d.length; s++) {
							var b = d[s];
							b.element.scrollLeft = b.left, b.element.scrollTop = b.top;
						}
					}
					sp = !!zd, Bd = zd = null;
				} finally {
					K = i, P.p = r, N.T = n;
				}
			}
			e.current = t, au = 2;
		}
	}
	function zu() {
		if (au === 2) {
			au = 0;
			var e = ou, t = su, n = (t.flags & 8772) != 0;
			if (t.subtreeFlags & 8772 || n) {
				n = N.T, N.T = null;
				var r = P.p;
				P.p = 2;
				var i = K;
				K |= 4;
				try {
					al(e, t.alternate, t);
				} finally {
					K = i, P.p = r, N.T = n;
				}
			}
			au = 3;
		}
	}
	function Bu() {
		if (au === 4 || au === 3) {
			au = 0, xe();
			var e = ou, t = su, n = cu, r = du;
			t.subtreeFlags & 10256 || t.flags & 10256 ? au = 5 : (au = 0, su = ou = null, Vu(e, e.pendingLanes));
			var i = e.pendingLanes;
			if (i === 0 && (iu = null), Ze(n), t = t.stateNode, je && typeof je.onCommitFiberRoot == "function") try {
				je.onCommitFiberRoot(Ae, t, void 0, (t.current.flags & 128) == 128);
			} catch {}
			if (r !== null) {
				t = N.T, i = P.p, P.p = 2, N.T = null;
				try {
					for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
						var s = r[o];
						a(s.value, { componentStack: s.stack });
					}
				} finally {
					N.T = t, P.p = i;
				}
			}
			cu & 3 && Hu(), id(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === pu ? fu++ : (fu = 0, pu = e) : fu = 0, ad(0, !1);
		}
	}
	function Vu(e, t) {
		(e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ia(t)));
	}
	function Hu() {
		return Ru(), zu(), Bu(), Uu();
	}
	function Uu() {
		if (au !== 5) return !1;
		var e = ou, t = lu;
		lu = 0;
		var n = Ze(cu), r = N.T, i = P.p;
		try {
			P.p = 32 > n ? 32 : n, N.T = null, n = uu, uu = null;
			var o = ou, s = cu;
			if (au = 0, su = ou = null, cu = 0, K & 6) throw Error(a(331));
			var c = K;
			if (K |= 4, Pl(o.current), El(o, o.current, s, n), K = c, ad(0, !1), je && typeof je.onPostCommitFiberRoot == "function") try {
				je.onPostCommitFiberRoot(Ae, o);
			} catch {}
			return !0;
		} finally {
			P.p = i, N.T = r, Vu(e, t);
		}
	}
	function Wu(e, t, n) {
		t = pi(n, t), t = Xs(e.stateNode, t, 2), e = za(e, t, 2), e !== null && (Ge(e, 2), id(e));
	}
	function Gu(e, t, n) {
		if (e.tag === 3) Wu(e, e, n);
		else for (; t !== null;) {
			if (t.tag === 3) {
				Wu(t, e, n);
				break;
			} else if (t.tag === 1) {
				var r = t.stateNode;
				if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (iu === null || !iu.has(r))) {
					e = pi(n, e), n = Zs(2), r = za(t, n, 2), r !== null && (Qs(n, r, t, e), Ge(r, 2), id(r));
					break;
				}
			}
			t = t.return;
		}
	}
	function Ku(e, t, n) {
		var r = e.pingCache;
		if (r === null) {
			r = e.pingCache = new Rl();
			var i = /* @__PURE__ */ new Set();
			r.set(t, i);
		} else i = r.get(t), i === void 0 && (i = /* @__PURE__ */ new Set(), r.set(t, i));
		i.has(n) || (Ul = !0, i.add(n), e = qu.bind(null, e, t, n), t.then(e, e));
	}
	function qu(e, t, n) {
		var r = e.pingCache;
		r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, zl === e && (J & n) === n && (Gl === 4 || Gl === 3 && (J & 62914560) === J && 300 > Se() - eu ? !(K & 2) && Su(e, 0) : Jl |= n, Xl === J && (Xl = 0)), id(e);
	}
	function Ju(e, t) {
		t === 0 && (t = Ue()), e = Qr(e, t), e !== null && (Ge(e, t), id(e));
	}
	function Yu(e) {
		var t = e.memoizedState, n = 0;
		t !== null && (n = t.retryLane), Ju(e, n);
	}
	function Xu(e, t) {
		var n = 0;
		switch (e.tag) {
			case 31:
			case 13:
				var r = e.stateNode, i = e.memoizedState;
				i !== null && (n = i.retryLane);
				break;
			case 19:
				r = e.stateNode;
				break;
			case 22:
				r = e.stateNode._retryCache;
				break;
			default: throw Error(a(314));
		}
		r !== null && r.delete(t), Ju(e, n);
	}
	function Zu(e, t) {
		return ve(e, t);
	}
	var Qu = null, $u = null, ed = !1, td = !1, nd = !1, rd = 0;
	function id(e) {
		e !== $u && e.next === null && ($u === null ? Qu = $u = e : $u = $u.next = e), td = !0, ed || (ed = !0, ud());
	}
	function ad(e, t) {
		if (!nd && td) {
			nd = !0;
			do
				for (var n = !1, r = Qu; r !== null;) {
					if (!t) if (e !== 0) {
						var i = r.pendingLanes;
						if (i === 0) var a = 0;
						else {
							var o = r.suspendedLanes, s = r.pingedLanes;
							a = (1 << 31 - Ne(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0;
						}
						a !== 0 && (n = !0, ld(r, a));
					} else a = J, a = Be(r, r === zl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || Ve(r, a) || (n = !0, ld(r, a));
					r = r.next;
				}
			while (n);
			nd = !1;
		}
	}
	function od() {
		sd();
	}
	function sd() {
		td = ed = !1;
		var e = 0;
		rd !== 0 && Kd() && (e = rd);
		for (var t = Se(), n = null, r = Qu; r !== null;) {
			var i = r.next, a = Z(r, t);
			a === 0 ? (r.next = null, n === null ? Qu = i : n.next = i, i === null && ($u = n)) : (n = r, (e !== 0 || a & 3) && (td = !0)), r = i;
		}
		au !== 0 && au !== 5 || ad(e, !1), rd !== 0 && (rd = 0);
	}
	function Z(e, t) {
		for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
			var o = 31 - Ne(a), s = 1 << o, c = i[o];
			c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = He(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s;
		}
		if (t = zl, n = J, n = Be(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Y === 2 || Y === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && ye(r), e.callbackNode = null, e.callbackPriority = 0;
		if (!(n & 3) || Ve(e, n)) {
			if (t = n & -n, t === e.callbackPriority) return t;
			switch (r !== null && ye(r), Ze(n)) {
				case 2:
				case 8:
					n = Te;
					break;
				case 32:
					n = V;
					break;
				case 268435456:
					n = De;
					break;
				default: n = V;
			}
			return r = cd.bind(null, e), n = ve(n, r), e.callbackPriority = t, e.callbackNode = n, t;
		}
		return r !== null && r !== null && ye(r), e.callbackPriority = 2, e.callbackNode = null, 2;
	}
	function cd(e, t) {
		if (au !== 0 && au !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
		var n = e.callbackNode;
		if (Hu() && e.callbackNode !== n) return null;
		var r = J;
		return r = Be(e, e === zl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (gu(e, r, t), Z(e, Se()), e.callbackNode != null && e.callbackNode === n ? cd.bind(null, e) : null);
	}
	function ld(e, t) {
		if (Hu()) return null;
		gu(e, t, !0);
	}
	function ud() {
		Xd(function() {
			K & 6 ? ve(we, od) : sd();
		});
	}
	function dd() {
		if (rd === 0) {
			var e = sa;
			e === 0 && (e = U, U <<= 1, !(U & 261888) && (U = 256)), rd = e;
		}
		return rd;
	}
	function fd(e) {
		return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : qt("" + e);
	}
	function pd(e, t) {
		var n = t.ownerDocument.createElement("input");
		return n.name = t.name, n.value = t.value, e.id && n.setAttribute("form", e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e;
	}
	function md(e, t, n, r, i) {
		if (t === "submit" && n && n.stateNode === i) {
			var a = fd((i[nt] || null).action), o = r.submitter;
			o && (t = (t = o[nt] || null) ? fd(t.formAction) : o.getAttribute("formAction"), t !== null && (a = t, o = null));
			var s = new gn("action", "action", null, r, i);
			e.push({
				event: s,
				listeners: [{
					instance: null,
					listener: function() {
						if (r.defaultPrevented) {
							if (rd !== 0) {
								var e = o ? pd(i, o) : new FormData(i);
								Ss(n, {
									pending: !0,
									data: e,
									method: i.method,
									action: a
								}, null, e);
							}
						} else typeof a == "function" && (s.preventDefault(), e = o ? pd(i, o) : new FormData(i), Ss(n, {
							pending: !0,
							data: e,
							method: i.method,
							action: a
						}, a, e));
					},
					currentTarget: i
				}]
			});
		}
	}
	for (var hd = 0; hd < Ur.length; hd++) {
		var gd = Ur[hd];
		Wr(gd.toLowerCase(), "on" + (gd[0].toUpperCase() + gd.slice(1)));
	}
	Wr(Fr, "onAnimationEnd"), Wr(Ir, "onAnimationIteration"), Wr(Lr, "onAnimationStart"), Wr("dblclick", "onDoubleClick"), Wr("focusin", "onFocus"), Wr("focusout", "onBlur"), Wr(Rr, "onTransitionRun"), Wr(zr, "onTransitionStart"), Wr(Br, "onTransitionCancel"), Wr(Vr, "onTransitionEnd"), vt("onMouseEnter", ["mouseout", "mouseover"]), vt("onMouseLeave", ["mouseout", "mouseover"]), vt("onPointerEnter", ["pointerout", "pointerover"]), vt("onPointerLeave", ["pointerout", "pointerover"]), _t("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), _t("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), _t("onBeforeInput", [
		"compositionend",
		"keypress",
		"textInput",
		"paste"
	]), _t("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), _t("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
	var _d = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), vd = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_d));
	function yd(e, t) {
		t = (t & 4) != 0;
		for (var n = 0; n < e.length; n++) {
			var r = e[n], i = r.event;
			r = r.listeners;
			a: {
				var a = void 0;
				if (t) for (var o = r.length - 1; 0 <= o; o--) {
					var s = r[o], c = s.instance, l = s.currentTarget;
					if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
				else for (o = 0; o < r.length; o++) {
					if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
					a = s, i.currentTarget = l;
					try {
						a(i);
					} catch (e) {
						Gr(e);
					}
					i.currentTarget = null, a = c;
				}
			}
		}
	}
	function Q(e, t) {
		var n = t[it];
		n === void 0 && (n = t[it] = /* @__PURE__ */ new Set());
		var r = e + "__bubble";
		n.has(r) || (Cd(t, e, 2, !1), n.add(r));
	}
	function bd(e, t, n) {
		var r = 0;
		t && (r |= 4), Cd(n, e, r, t);
	}
	var xd = "_reactListening" + Math.random().toString(36).slice(2);
	function Sd(e) {
		if (!e[xd]) {
			e[xd] = !0, ht.forEach(function(t) {
				t !== "selectionchange" && (vd.has(t) || bd(t, !1, e), bd(t, !0, e));
			});
			var t = e.nodeType === 9 ? e : e.ownerDocument;
			t === null || t[xd] || (t[xd] = !0, bd("selectionchange", !1, t));
		}
	}
	function Cd(e, t, n, r) {
		switch (mp(t)) {
			case 2:
				var i = cp;
				break;
			case 8:
				i = lp;
				break;
			default: i = up;
		}
		n = i.bind(null, t, n, e), i = void 0, !an || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
			capture: !0,
			passive: i
		}) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, { passive: i });
	}
	function wd(e, t, n, r, i) {
		var a = r;
		if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
			if (r === null) return;
			var o = r.tag;
			if (o === 3 || o === 4) {
				var c = r.stateNode.containerInfo;
				if (c === i) break;
				if (o === 4) for (o = r.return; o !== null;) {
					var l = o.tag;
					if ((l === 3 || l === 4) && o.stateNode.containerInfo === i) return;
					o = o.return;
				}
				for (; c !== null;) {
					if (o = ut(c), o === null) return;
					if (l = o.tag, l === 5 || l === 6 || l === 26 || l === 27) {
						r = a = o;
						continue a;
					}
					c = c.parentNode;
				}
			}
			r = r.return;
		}
		tn(function() {
			var r = a, i = Xt(n), o = [];
			a: {
				var c = Hr.get(e);
				if (c !== void 0) {
					var l = gn, u = e;
					switch (e) {
						case "keypress": if (dn(n) === 0) break a;
						case "keydown":
						case "keyup":
							l = Pn;
							break;
						case "focusin":
							u = "focus", l = Tn;
							break;
						case "focusout":
							u = "blur", l = Tn;
							break;
						case "beforeblur":
						case "afterblur":
							l = Tn;
							break;
						case "click": if (n.button === 2) break a;
						case "auxclick":
						case "dblclick":
						case "mousedown":
						case "mousemove":
						case "mouseup":
						case "mouseout":
						case "mouseover":
						case "contextmenu":
							l = Cn;
							break;
						case "drag":
						case "dragend":
						case "dragenter":
						case "dragexit":
						case "dragleave":
						case "dragover":
						case "dragstart":
						case "drop":
							l = wn;
							break;
						case "touchcancel":
						case "touchend":
						case "touchmove":
						case "touchstart":
							l = In;
							break;
						case Fr:
						case Ir:
						case Lr:
							l = En;
							break;
						case Vr:
							l = Ln;
							break;
						case "scroll":
						case "scrollend":
							l = vn;
							break;
						case "wheel":
							l = Rn;
							break;
						case "copy":
						case "cut":
						case "paste":
							l = Dn;
							break;
						case "gotpointercapture":
						case "lostpointercapture":
						case "pointercancel":
						case "pointerdown":
						case "pointermove":
						case "pointerout":
						case "pointerover":
						case "pointerup":
							l = Fn;
							break;
						case "toggle":
						case "beforetoggle": l = zn;
					}
					var d = (t & 4) != 0, f = !d && (e === "scroll" || e === "scrollend"), p = d ? c === null ? null : c + "Capture" : c;
					d = [];
					for (var m = r, h; m !== null;) {
						var g = m;
						if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = nn(m, p), g != null && d.push(Td(m, g, h))), f) break;
						m = m.return;
					}
					0 < d.length && (c = new l(c, u, null, n, i), o.push({
						event: c,
						listeners: d
					}));
				}
			}
			if (!(t & 7)) {
				a: {
					if (c = e === "mouseover" || e === "pointerover", l = e === "mouseout" || e === "pointerout", c && n !== Yt && (u = n.relatedTarget || n.fromElement) && (ut(u) || u[rt])) break a;
					if ((l || c) && (c = i.window === i ? i : (c = i.ownerDocument) ? c.defaultView || c.parentWindow : window, l ? (u = n.relatedTarget || n.toElement, l = r, u = u ? ut(u) : null, u !== null && (f = s(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (l = null, u = r), l !== u)) {
						if (d = Cn, g = "onMouseLeave", p = "onMouseEnter", m = "mouse", (e === "pointerout" || e === "pointerover") && (d = Fn, g = "onPointerLeave", p = "onPointerEnter", m = "pointer"), f = l == null ? c : ft(l), h = u == null ? c : ft(u), c = new d(g, m + "leave", l, n, i), c.target = f, c.relatedTarget = h, g = null, ut(i) === r && (d = new d(p, m + "enter", u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, l && u) b: {
							for (d = Dd, p = l, m = u, h = 0, g = p; g; g = d(g)) h++;
							g = 0;
							for (var _ = m; _; _ = d(_)) g++;
							for (; 0 < h - g;) p = d(p), h--;
							for (; 0 < g - h;) m = d(m), g--;
							for (; h--;) {
								if (p === m || m !== null && p === m.alternate) {
									d = p;
									break b;
								}
								p = d(p), m = d(m);
							}
							d = null;
						}
						else d = null;
						l !== null && Od(o, c, l, d, !1), u !== null && f !== null && Od(o, f, u, d, !0);
					}
				}
				a: {
					if (c = r ? ft(r) : window, l = c.nodeName && c.nodeName.toLowerCase(), l === "select" || l === "input" && c.type === "file") var v = ar;
					else if ($n(c)) if (or) v = hr;
					else {
						v = pr;
						var y = fr;
					}
					else l = c.nodeName, !l || l.toLowerCase() !== "input" || c.type !== "checkbox" && c.type !== "radio" ? r && Wt(r.elementType) && (v = ar) : v = mr;
					if (v &&= v(e, r)) {
						er(o, v, n, i);
						break a;
					}
					y && y(e, c, r), e === "focusout" && r && c.type === "number" && r.memoizedProps.value != null && It(c, "number", c.value);
				}
				switch (y = r ? ft(r) : window, e) {
					case "focusin":
						($n(y) || y.contentEditable === "true") && (Tr = y, Er = r, Dr = null);
						break;
					case "focusout":
						Dr = Er = Tr = null;
						break;
					case "mousedown":
						Or = !0;
						break;
					case "contextmenu":
					case "mouseup":
					case "dragend":
						Or = !1, kr(o, n, i);
						break;
					case "selectionchange": if (wr) break;
					case "keydown":
					case "keyup": kr(o, n, i);
				}
				var b;
				if (Vn) b: {
					switch (e) {
						case "compositionstart":
							var x = "onCompositionStart";
							break b;
						case "compositionend":
							x = "onCompositionEnd";
							break b;
						case "compositionupdate":
							x = "onCompositionUpdate";
							break b;
					}
					x = void 0;
				}
				else Yn ? qn(e, n) && (x = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (x = "onCompositionStart");
				x && (Wn && n.locale !== "ko" && (Yn || x !== "onCompositionStart" ? x === "onCompositionEnd" && Yn && (b = un()) : (sn = i, cn = "value" in sn ? sn.value : sn.textContent, Yn = !0)), y = Ed(r, x), 0 < y.length && (x = new On(x, e, null, n, i), o.push({
					event: x,
					listeners: y
				}), b ? x.data = b : (b = Jn(n), b !== null && (x.data = b)))), (b = Un ? Xn(e, n) : Zn(e, n)) && (x = Ed(r, "onBeforeInput"), 0 < x.length && (y = new On("onBeforeInput", "beforeinput", null, n, i), o.push({
					event: y,
					listeners: x
				}), y.data = b)), md(o, e, r, n, i);
			}
			yd(o, t);
		});
	}
	function Td(e, t, n) {
		return {
			instance: e,
			listener: t,
			currentTarget: n
		};
	}
	function Ed(e, t) {
		for (var n = t + "Capture", r = []; e !== null;) {
			var i = e, a = i.stateNode;
			if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = nn(e, n), i != null && r.unshift(Td(e, i, a)), i = nn(e, t), i != null && r.push(Td(e, i, a))), e.tag === 3) return r;
			e = e.return;
		}
		return [];
	}
	function Dd(e) {
		if (e === null) return null;
		do
			e = e.return;
		while (e && e.tag !== 5 && e.tag !== 27);
		return e || null;
	}
	function Od(e, t, n, r, i) {
		for (var a = t._reactName, o = []; n !== null && n !== r;) {
			var s = n, c = s.alternate, l = s.stateNode;
			if (s = s.tag, c !== null && c === r) break;
			s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = nn(n, a), l != null && o.unshift(Td(n, l, c))) : i || (l = nn(n, a), l != null && o.push(Td(n, l, c)))), n = n.return;
		}
		o.length !== 0 && e.push({
			event: t,
			listeners: o
		});
	}
	var kd = /\r\n?/g, Ad = /\u0000|\uFFFD/g;
	function jd(e) {
		return (typeof e == "string" ? e : "" + e).replace(kd, "\n").replace(Ad, "");
	}
	function Md(e, t) {
		return t = jd(t), jd(e) === t;
	}
	function Nd(e, t, n, r, i, o) {
		switch (n) {
			case "children":
				typeof r == "string" ? t === "body" || t === "textarea" && r === "" || Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && t !== "body" && Bt(e, "" + r);
				break;
			case "className":
				wt(e, "class", r);
				break;
			case "tabIndex":
				wt(e, "tabindex", r);
				break;
			case "dir":
			case "role":
			case "viewBox":
			case "width":
			case "height":
				wt(e, n, r);
				break;
			case "style":
				Ut(e, r, o);
				break;
			case "data": if (t !== "object") {
				wt(e, "data", r);
				break;
			}
			case "src":
			case "href":
				if (r === "" && (t !== "a" || n !== "href")) {
					e.removeAttribute(n);
					break;
				}
				if (r == null || typeof r == "function" || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "action":
			case "formAction":
				if (typeof r == "function") {
					e.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
					break;
				} else typeof o == "function" && (n === "formAction" ? (t !== "input" && Nd(e, t, "name", i.name, i, null), Nd(e, t, "formEncType", i.formEncType, i, null), Nd(e, t, "formMethod", i.formMethod, i, null), Nd(e, t, "formTarget", i.formTarget, i, null)) : (Nd(e, t, "encType", i.encType, i, null), Nd(e, t, "method", i.method, i, null), Nd(e, t, "target", i.target, i, null)));
				if (r == null || typeof r == "symbol" || typeof r == "boolean") {
					e.removeAttribute(n);
					break;
				}
				r = qt("" + r), e.setAttribute(n, r);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
						e.innerHTML = n;
					}
				}
				break;
			case "multiple":
				e.multiple = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "muted":
				e.muted = r && typeof r != "function" && typeof r != "symbol";
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "defaultValue":
			case "defaultChecked":
			case "innerHTML":
			case "ref": break;
			case "autoFocus": break;
			case "xlinkHref":
				if (r == null || typeof r == "function" || typeof r == "boolean" || typeof r == "symbol") {
					e.removeAttribute("xlink:href");
					break;
				}
				n = qt("" + r), e.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
				break;
			case "contentEditable":
			case "spellCheck":
			case "draggable":
			case "value":
			case "autoReverse":
			case "externalResourcesRequired":
			case "focusable":
			case "preserveAlpha":
				r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "" + r) : e.removeAttribute(n);
				break;
			case "inert":
			case "allowFullScreen":
			case "async":
			case "autoPlay":
			case "controls":
			case "default":
			case "defer":
			case "disabled":
			case "disablePictureInPicture":
			case "disableRemotePlayback":
			case "formNoValidate":
			case "hidden":
			case "loop":
			case "noModule":
			case "noValidate":
			case "open":
			case "playsInline":
			case "readOnly":
			case "required":
			case "reversed":
			case "scoped":
			case "seamless":
			case "itemScope":
				r && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
				break;
			case "capture":
			case "download":
				!0 === r ? e.setAttribute(n, "") : !1 !== r && r != null && typeof r != "function" && typeof r != "symbol" ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "cols":
			case "rows":
			case "size":
			case "span":
				r != null && typeof r != "function" && typeof r != "symbol" && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
				break;
			case "rowSpan":
			case "start":
				r == null || typeof r == "function" || typeof r == "symbol" || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
				break;
			case "popover":
				Q("beforetoggle", e), Q("toggle", e), Ct(e, "popover", r);
				break;
			case "xlinkActuate":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:actuate", r);
				break;
			case "xlinkArcrole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:arcrole", r);
				break;
			case "xlinkRole":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:role", r);
				break;
			case "xlinkShow":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:show", r);
				break;
			case "xlinkTitle":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:title", r);
				break;
			case "xlinkType":
				Tt(e, "http://www.w3.org/1999/xlink", "xlink:type", r);
				break;
			case "xmlBase":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:base", r);
				break;
			case "xmlLang":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:lang", r);
				break;
			case "xmlSpace":
				Tt(e, "http://www.w3.org/XML/1998/namespace", "xml:space", r);
				break;
			case "is":
				Ct(e, "is", r);
				break;
			case "innerText":
			case "textContent": break;
			default: (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = Gt.get(n) || n, Ct(e, n, r));
		}
	}
	function Pd(e, t, n, r, i, o) {
		switch (n) {
			case "style":
				Ut(e, r, o);
				break;
			case "dangerouslySetInnerHTML":
				if (r != null) {
					if (typeof r != "object" || !("__html" in r)) throw Error(a(61));
					if (n = r.__html, n != null) {
						if (i.children != null) throw Error(a(60));
						e.innerHTML = n;
					}
				}
				break;
			case "children":
				typeof r == "string" ? Bt(e, r) : (typeof r == "number" || typeof r == "bigint") && Bt(e, "" + r);
				break;
			case "onScroll":
				r != null && Q("scroll", e);
				break;
			case "onScrollEnd":
				r != null && Q("scrollend", e);
				break;
			case "onClick":
				r != null && (e.onclick = Jt);
				break;
			case "suppressContentEditableWarning":
			case "suppressHydrationWarning":
			case "innerHTML":
			case "ref": break;
			case "innerText":
			case "textContent": break;
			default: if (!gt.hasOwnProperty(n)) a: {
				if (n[0] === "o" && n[1] === "n" && (i = n.endsWith("Capture"), t = n.slice(2, i ? n.length - 7 : void 0), o = e[nt] || null, o = o == null ? null : o[n], typeof o == "function" && e.removeEventListener(t, o, i), typeof r == "function")) {
					typeof o != "function" && o !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
					break a;
				}
				n in e ? e[n] = r : !0 === r ? e.setAttribute(n, "") : Ct(e, n, r);
			}
		}
	}
	function Fd(e, t, n) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "img":
				Q("error", e), Q("load", e);
				var r = !1, i = !1, o;
				for (o in n) if (n.hasOwnProperty(o)) {
					var s = n[o];
					if (s != null) switch (o) {
						case "src":
							r = !0;
							break;
						case "srcSet":
							i = !0;
							break;
						case "children":
						case "dangerouslySetInnerHTML": throw Error(a(137, t));
						default: Nd(e, t, o, s, n, null);
					}
				}
				i && Nd(e, t, "srcSet", n.srcSet, n, null), r && Nd(e, t, "src", n.src, n, null);
				return;
			case "input":
				Q("invalid", e);
				var c = o = s = i = null, l = null, u = null;
				for (r in n) if (n.hasOwnProperty(r)) {
					var d = n[r];
					if (d != null) switch (r) {
						case "name":
							i = d;
							break;
						case "type":
							s = d;
							break;
						case "checked":
							l = d;
							break;
						case "defaultChecked":
							u = d;
							break;
						case "value":
							o = d;
							break;
						case "defaultValue":
							c = d;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (d != null) throw Error(a(137, t));
							break;
						default: Nd(e, t, r, d, n, null);
					}
				}
				Ft(e, o, c, l, u, s, i, !1);
				return;
			case "select":
				for (i in Q("invalid", e), r = s = o = null, n) if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
					case "value":
						o = c;
						break;
					case "defaultValue":
						s = c;
						break;
					case "multiple": r = c;
					default: Nd(e, t, i, c, n, null);
				}
				t = o, n = s, e.multiple = !!r, t == null ? n != null && Lt(e, !!r, n, !0) : Lt(e, !!r, t, !1);
				return;
			case "textarea":
				for (s in Q("invalid", e), o = i = r = null, n) if (n.hasOwnProperty(s) && (c = n[s], c != null)) switch (s) {
					case "value":
						r = c;
						break;
					case "defaultValue":
						i = c;
						break;
					case "children":
						o = c;
						break;
					case "dangerouslySetInnerHTML":
						if (c != null) throw Error(a(91));
						break;
					default: Nd(e, t, s, c, n, null);
				}
				zt(e, r, i, o);
				return;
			case "option":
				for (l in n) if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
					case "selected":
						e.selected = r && typeof r != "function" && typeof r != "symbol";
						break;
					default: Nd(e, t, l, r, n, null);
				}
				return;
			case "dialog":
				Q("beforetoggle", e), Q("toggle", e), Q("cancel", e), Q("close", e);
				break;
			case "iframe":
			case "object":
				Q("load", e);
				break;
			case "video":
			case "audio":
				for (r = 0; r < _d.length; r++) Q(_d[r], e);
				break;
			case "image":
				Q("error", e), Q("load", e);
				break;
			case "details":
				Q("toggle", e);
				break;
			case "embed":
			case "source":
			case "link": Q("error", e), Q("load", e);
			case "area":
			case "base":
			case "br":
			case "col":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "track":
			case "wbr":
			case "menuitem":
				for (u in n) if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML": throw Error(a(137, t));
					default: Nd(e, t, u, r, n, null);
				}
				return;
			default: if (Wt(t)) {
				for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Pd(e, t, d, r, n, void 0));
				return;
			}
		}
		for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Nd(e, t, c, r, n, null));
	}
	function Id(e, t, n, r) {
		switch (t) {
			case "div":
			case "span":
			case "svg":
			case "path":
			case "a":
			case "g":
			case "p":
			case "li": break;
			case "input":
				var i = null, o = null, s = null, c = null, l = null, u = null, d = null;
				for (m in n) {
					var f = n[m];
					if (n.hasOwnProperty(m) && f != null) switch (m) {
						case "checked": break;
						case "value": break;
						case "defaultValue": l = f;
						default: r.hasOwnProperty(m) || Nd(e, t, m, null, r, f);
					}
				}
				for (var p in r) {
					var m = r[p];
					if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
						case "type":
							o = m;
							break;
						case "name":
							i = m;
							break;
						case "checked":
							u = m;
							break;
						case "defaultChecked":
							d = m;
							break;
						case "value":
							s = m;
							break;
						case "defaultValue":
							c = m;
							break;
						case "children":
						case "dangerouslySetInnerHTML":
							if (m != null) throw Error(a(137, t));
							break;
						default: m !== f && Nd(e, t, p, m, r, f);
					}
				}
				Pt(e, s, c, l, u, d, o, i);
				return;
			case "select":
				for (o in m = s = c = p = null, n) if (l = n[o], n.hasOwnProperty(o) && l != null) switch (o) {
					case "value": break;
					case "multiple": m = l;
					default: r.hasOwnProperty(o) || Nd(e, t, o, null, r, l);
				}
				for (i in r) if (o = r[i], l = n[i], r.hasOwnProperty(i) && (o != null || l != null)) switch (i) {
					case "value":
						p = o;
						break;
					case "defaultValue":
						c = o;
						break;
					case "multiple": s = o;
					default: o !== l && Nd(e, t, i, o, r, l);
				}
				t = c, n = s, r = m, p == null ? !!r != !!n && (t == null ? Lt(e, !!n, n ? [] : "", !1) : Lt(e, !!n, t, !0)) : Lt(e, !!n, p, !1);
				return;
			case "textarea":
				for (c in m = p = null, n) if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
					case "value": break;
					case "children": break;
					default: Nd(e, t, c, null, r, i);
				}
				for (s in r) if (i = r[s], o = n[s], r.hasOwnProperty(s) && (i != null || o != null)) switch (s) {
					case "value":
						p = i;
						break;
					case "defaultValue":
						m = i;
						break;
					case "children": break;
					case "dangerouslySetInnerHTML":
						if (i != null) throw Error(a(91));
						break;
					default: i !== o && Nd(e, t, s, i, r, o);
				}
				Rt(e, p, m);
				return;
			case "option":
				for (var h in n) if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
					case "selected":
						e.selected = !1;
						break;
					default: Nd(e, t, h, null, r, p);
				}
				for (l in r) if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
					case "selected":
						e.selected = p && typeof p != "function" && typeof p != "symbol";
						break;
					default: Nd(e, t, l, p, r, m);
				}
				return;
			case "img":
			case "link":
			case "area":
			case "base":
			case "br":
			case "col":
			case "embed":
			case "hr":
			case "keygen":
			case "meta":
			case "param":
			case "source":
			case "track":
			case "wbr":
			case "menuitem":
				for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Nd(e, t, g, null, r, p);
				for (u in r) if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
					case "children":
					case "dangerouslySetInnerHTML":
						if (p != null) throw Error(a(137, t));
						break;
					default: Nd(e, t, u, p, r, m);
				}
				return;
			default: if (Wt(t)) {
				for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Pd(e, t, _, void 0, r, p);
				for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Pd(e, t, d, p, r, m);
				return;
			}
		}
		for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Nd(e, t, v, null, r, p);
		for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Nd(e, t, f, p, r, m);
	}
	function Ld(e) {
		switch (e) {
			case "css":
			case "script":
			case "font":
			case "img":
			case "image":
			case "input":
			case "link": return !0;
			default: return !1;
		}
	}
	function Rd() {
		if (typeof performance.getEntriesByType == "function") {
			for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), r = 0; r < n.length; r++) {
				var i = n[r], a = i.transferSize, o = i.initiatorType, s = i.duration;
				if (a && s && Ld(o)) {
					for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
						var c = n[r], l = c.startTime;
						if (l > s) break;
						var u = c.transferSize, d = c.initiatorType;
						u && Ld(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)));
					}
					if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break;
				}
			}
			if (0 < e) return t / e / 1e6;
		}
		return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
	}
	var zd = null, Bd = null;
	function Vd(e) {
		return e.nodeType === 9 ? e : e.ownerDocument;
	}
	function Hd(e) {
		switch (e) {
			case "http://www.w3.org/2000/svg": return 1;
			case "http://www.w3.org/1998/Math/MathML": return 2;
			default: return 0;
		}
	}
	function Ud(e, t) {
		if (e === 0) switch (t) {
			case "svg": return 1;
			case "math": return 2;
			default: return 0;
		}
		return e === 1 && t === "foreignObject" ? 0 : e;
	}
	function Wd(e, t) {
		return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
	}
	var Gd = null;
	function Kd() {
		var e = window.event;
		return e && e.type === "popstate" ? e === Gd ? !1 : (Gd = e, !0) : (Gd = null, !1);
	}
	var qd = typeof setTimeout == "function" ? setTimeout : void 0, Jd = typeof clearTimeout == "function" ? clearTimeout : void 0, Yd = typeof Promise == "function" ? Promise : void 0, Xd = typeof queueMicrotask == "function" ? queueMicrotask : Yd === void 0 ? qd : function(e) {
		return Yd.resolve(null).then(e).catch(Zd);
	};
	function Zd(e) {
		setTimeout(function() {
			throw e;
		});
	}
	function Qd(e) {
		return e === "head";
	}
	function $d(e, t) {
		var n = t, r = 0;
		do {
			var i = n.nextSibling;
			if (e.removeChild(n), i && i.nodeType === 8) if (n = i.data, n === "/$" || n === "/&") {
				if (r === 0) {
					e.removeChild(i), Np(t);
					return;
				}
				r--;
			} else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&") r++;
			else if (n === "html") mf(e.ownerDocument.documentElement);
			else if (n === "head") {
				n = e.ownerDocument.head, mf(n);
				for (var a = n.firstChild; a;) {
					var o = a.nextSibling, s = a.nodeName;
					a[ct] || s === "SCRIPT" || s === "STYLE" || s === "LINK" && a.rel.toLowerCase() === "stylesheet" || n.removeChild(a), a = o;
				}
			} else n === "body" && mf(e.ownerDocument.body);
			n = i;
		} while (n);
		Np(t);
	}
	function ef(e, t) {
		var n = e;
		e = 0;
		do {
			var r = n.nextSibling;
			if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), r && r.nodeType === 8) if (n = r.data, n === "/$") {
				if (e === 0) break;
				e--;
			} else n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
			n = r;
		} while (n);
	}
	function tf(e) {
		var t = e.firstChild;
		for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
			var n = t;
			switch (t = t.nextSibling, n.nodeName) {
				case "HTML":
				case "HEAD":
				case "BODY":
					tf(n), lt(n);
					continue;
				case "SCRIPT":
				case "STYLE": continue;
				case "LINK": if (n.rel.toLowerCase() === "stylesheet") continue;
			}
			e.removeChild(n);
		}
	}
	function nf(e, t, n, r) {
		for (; e.nodeType === 1;) {
			var i = n;
			if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
				if (!r && (e.nodeName !== "INPUT" || e.type !== "hidden")) break;
			} else if (!r) if (t === "input" && e.type === "hidden") {
				var a = i.name == null ? null : "" + i.name;
				if (i.type === "hidden" && e.getAttribute("name") === a) return e;
			} else return e;
			else if (!e[ct]) switch (t) {
				case "meta":
					if (!e.hasAttribute("itemprop")) break;
					return e;
				case "link":
					if (a = e.getAttribute("rel"), a === "stylesheet" && e.hasAttribute("data-precedence") || a !== i.rel || e.getAttribute("href") !== (i.href == null || i.href === "" ? null : i.href) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute("title") !== (i.title == null ? null : i.title)) break;
					return e;
				case "style":
					if (e.hasAttribute("data-precedence")) break;
					return e;
				case "script":
					if (a = e.getAttribute("src"), (a !== (i.src == null ? null : i.src) || e.getAttribute("type") !== (i.type == null ? null : i.type) || e.getAttribute("crossorigin") !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute("async") && !e.hasAttribute("itemprop")) break;
					return e;
				default: return e;
			}
			if (e = lf(e.nextSibling), e === null) break;
		}
		return null;
	}
	function rf(e, t, n) {
		if (t === "") return null;
		for (; e.nodeType !== 3;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = lf(e.nextSibling), e === null)) return null;
		return e;
	}
	function af(e, t) {
		for (; e.nodeType !== 8;) if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = lf(e.nextSibling), e === null)) return null;
		return e;
	}
	function of(e) {
		return e.data === "$?" || e.data === "$~";
	}
	function sf(e) {
		return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
	}
	function cf(e, t) {
		var n = e.ownerDocument;
		if (e.data === "$~") e._reactRetry = t;
		else if (e.data !== "$?" || n.readyState !== "loading") t();
		else {
			var r = function() {
				t(), n.removeEventListener("DOMContentLoaded", r);
			};
			n.addEventListener("DOMContentLoaded", r), e._reactRetry = r;
		}
	}
	function lf(e) {
		for (; e != null; e = e.nextSibling) {
			var t = e.nodeType;
			if (t === 1 || t === 3) break;
			if (t === 8) {
				if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F") break;
				if (t === "/$" || t === "/&") return null;
			}
		}
		return e;
	}
	var uf = null;
	function df(e) {
		e = e.nextSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "/$" || n === "/&") {
					if (t === 0) return lf(e.nextSibling);
					t--;
				} else n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
			}
			e = e.nextSibling;
		}
		return null;
	}
	function ff(e) {
		e = e.previousSibling;
		for (var t = 0; e;) {
			if (e.nodeType === 8) {
				var n = e.data;
				if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
					if (t === 0) return e;
					t--;
				} else n !== "/$" && n !== "/&" || t++;
			}
			e = e.previousSibling;
		}
		return null;
	}
	function pf(e, t, n) {
		switch (t = Vd(n), e) {
			case "html":
				if (e = t.documentElement, !e) throw Error(a(452));
				return e;
			case "head":
				if (e = t.head, !e) throw Error(a(453));
				return e;
			case "body":
				if (e = t.body, !e) throw Error(a(454));
				return e;
			default: throw Error(a(451));
		}
	}
	function mf(e) {
		for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
		lt(e);
	}
	var hf = /* @__PURE__ */ new Map(), gf = /* @__PURE__ */ new Set();
	function _f(e) {
		return typeof e.getRootNode == "function" ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument;
	}
	var $ = P.d;
	P.d = {
		f: vf,
		r: yf,
		D: Sf,
		C: Cf,
		L: wf,
		m: Tf,
		X: Df,
		S: Ef,
		M: Of
	};
	function vf() {
		var e = $.f(), t = bu();
		return e || t;
	}
	function yf(e) {
		var t = dt(e);
		t !== null && t.tag === 5 && t.type === "form" ? ws(t) : $.r(e);
	}
	var bf = typeof document > "u" ? null : document;
	function xf(e, t, n) {
		var r = bf;
		if (r && typeof t == "string" && t) {
			var i = Nt(t);
			i = "link[rel=\"" + e + "\"][href=\"" + i + "\"]", typeof n == "string" && (i += "[crossorigin=\"" + n + "\"]"), gf.has(i) || (gf.add(i), e = {
				rel: e,
				crossOrigin: n,
				href: t
			}, r.querySelector(i) === null && (t = r.createElement("link"), Fd(t, "link", e), mt(t), r.head.appendChild(t)));
		}
	}
	function Sf(e) {
		$.D(e), xf("dns-prefetch", e, null);
	}
	function Cf(e, t) {
		$.C(e, t), xf("preconnect", e, t);
	}
	function wf(e, t, n) {
		$.L(e, t, n);
		var r = bf;
		if (r && e && t) {
			var i = "link[rel=\"preload\"][as=\"" + Nt(t) + "\"]";
			t === "image" && n && n.imageSrcSet ? (i += "[imagesrcset=\"" + Nt(n.imageSrcSet) + "\"]", typeof n.imageSizes == "string" && (i += "[imagesizes=\"" + Nt(n.imageSizes) + "\"]")) : i += "[href=\"" + Nt(e) + "\"]";
			var a = i;
			switch (t) {
				case "style":
					a = Af(e);
					break;
				case "script": a = Pf(e);
			}
			hf.has(a) || (e = p({
				rel: "preload",
				href: t === "image" && n && n.imageSrcSet ? void 0 : e,
				as: t
			}, n), hf.set(a, e), r.querySelector(i) !== null || t === "style" && r.querySelector(jf(a)) || t === "script" && r.querySelector(Ff(a)) || (t = r.createElement("link"), Fd(t, "link", e), mt(t), r.head.appendChild(t)));
		}
	}
	function Tf(e, t) {
		$.m(e, t);
		var n = bf;
		if (n && e) {
			var r = t && typeof t.as == "string" ? t.as : "script", i = "link[rel=\"modulepreload\"][as=\"" + Nt(r) + "\"][href=\"" + Nt(e) + "\"]", a = i;
			switch (r) {
				case "audioworklet":
				case "paintworklet":
				case "serviceworker":
				case "sharedworker":
				case "worker":
				case "script": a = Pf(e);
			}
			if (!hf.has(a) && (e = p({
				rel: "modulepreload",
				href: e
			}, t), hf.set(a, e), n.querySelector(i) === null)) {
				switch (r) {
					case "audioworklet":
					case "paintworklet":
					case "serviceworker":
					case "sharedworker":
					case "worker":
					case "script": if (n.querySelector(Ff(a))) return;
				}
				r = n.createElement("link"), Fd(r, "link", e), mt(r), n.head.appendChild(r);
			}
		}
	}
	function Ef(e, t, n) {
		$.S(e, t, n);
		var r = bf;
		if (r && e) {
			var i = pt(r).hoistableStyles, a = Af(e);
			t ||= "default";
			var o = i.get(a);
			if (!o) {
				var s = {
					loading: 0,
					preload: null
				};
				if (o = r.querySelector(jf(a))) s.loading = 5;
				else {
					e = p({
						rel: "stylesheet",
						href: e,
						"data-precedence": t
					}, n), (n = hf.get(a)) && Rf(e, n);
					var c = o = r.createElement("link");
					mt(c), Fd(c, "link", e), c._p = new Promise(function(e, t) {
						c.onload = e, c.onerror = t;
					}), c.addEventListener("load", function() {
						s.loading |= 1;
					}), c.addEventListener("error", function() {
						s.loading |= 2;
					}), s.loading |= 4, Lf(o, t, r);
				}
				o = {
					type: "stylesheet",
					instance: o,
					count: 1,
					state: s
				}, i.set(a, o);
			}
		}
	}
	function Df(e, t) {
		$.X(e, t);
		var n = bf;
		if (n && e) {
			var r = pt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = p({
				src: e,
				async: !0
			}, t), (t = hf.get(i)) && zf(e, t), a = n.createElement("script"), mt(a), Fd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function Of(e, t) {
		$.M(e, t);
		var n = bf;
		if (n && e) {
			var r = pt(n).hoistableScripts, i = Pf(e), a = r.get(i);
			a || (a = n.querySelector(Ff(i)), a || (e = p({
				src: e,
				async: !0,
				type: "module"
			}, t), (t = hf.get(i)) && zf(e, t), a = n.createElement("script"), mt(a), Fd(a, "link", e), n.head.appendChild(a)), a = {
				type: "script",
				instance: a,
				count: 1,
				state: null
			}, r.set(i, a));
		}
	}
	function kf(e, t, n, r) {
		var i = (i = re.current) ? _f(i) : null;
		if (!i) throw Error(a(446));
		switch (e) {
			case "meta":
			case "title": return null;
			case "style": return typeof n.precedence == "string" && typeof n.href == "string" ? (t = Af(n.href), n = pt(i).hoistableStyles, r = n.get(t), r || (r = {
				type: "style",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			case "link":
				if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
					e = Af(n.href);
					var o = pt(i).hoistableStyles, s = o.get(e);
					if (s || (i = i.ownerDocument || i, s = {
						type: "stylesheet",
						instance: null,
						count: 0,
						state: {
							loading: 0,
							preload: null
						}
					}, o.set(e, s), (o = i.querySelector(jf(e))) && !o._p && (s.instance = o, s.state.loading = 5), hf.has(e) || (n = {
						rel: "preload",
						as: "style",
						href: n.href,
						crossOrigin: n.crossOrigin,
						integrity: n.integrity,
						media: n.media,
						hrefLang: n.hrefLang,
						referrerPolicy: n.referrerPolicy
					}, hf.set(e, n), o || Nf(i, e, n, s.state))), t && r === null) throw Error(a(528, ""));
					return s;
				}
				if (t && r !== null) throw Error(a(529, ""));
				return null;
			case "script": return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (t = Pf(n), n = pt(i).hoistableScripts, r = n.get(t), r || (r = {
				type: "script",
				instance: null,
				count: 0,
				state: null
			}, n.set(t, r)), r) : {
				type: "void",
				instance: null,
				count: 0,
				state: null
			};
			default: throw Error(a(444, e));
		}
	}
	function Af(e) {
		return "href=\"" + Nt(e) + "\"";
	}
	function jf(e) {
		return "link[rel=\"stylesheet\"][" + e + "]";
	}
	function Mf(e) {
		return p({}, e, {
			"data-precedence": e.precedence,
			precedence: null
		});
	}
	function Nf(e, t, n, r) {
		e.querySelector("link[rel=\"preload\"][as=\"style\"][" + t + "]") ? r.loading = 1 : (t = e.createElement("link"), r.preload = t, t.addEventListener("load", function() {
			return r.loading |= 1;
		}), t.addEventListener("error", function() {
			return r.loading |= 2;
		}), Fd(t, "link", n), mt(t), e.head.appendChild(t));
	}
	function Pf(e) {
		return "[src=\"" + Nt(e) + "\"]";
	}
	function Ff(e) {
		return "script[async]" + e;
	}
	function If(e, t, n) {
		if (t.count++, t.instance === null) switch (t.type) {
			case "style":
				var r = e.querySelector("style[data-href~=\"" + Nt(n.href) + "\"]");
				if (r) return t.instance = r, mt(r), r;
				var i = p({}, n, {
					"data-href": n.href,
					"data-precedence": n.precedence,
					href: null,
					precedence: null
				});
				return r = (e.ownerDocument || e).createElement("style"), mt(r), Fd(r, "style", i), Lf(r, n.precedence, e), t.instance = r;
			case "stylesheet":
				i = Af(n.href);
				var o = e.querySelector(jf(i));
				if (o) return t.state.loading |= 4, t.instance = o, mt(o), o;
				r = Mf(n), (i = hf.get(i)) && Rf(r, i), o = (e.ownerDocument || e).createElement("link"), mt(o);
				var s = o;
				return s._p = new Promise(function(e, t) {
					s.onload = e, s.onerror = t;
				}), Fd(o, "link", r), t.state.loading |= 4, Lf(o, n.precedence, e), t.instance = o;
			case "script": return o = Pf(n.src), (i = e.querySelector(Ff(o))) ? (t.instance = i, mt(i), i) : (r = n, (i = hf.get(o)) && (r = p({}, n), zf(r, i)), e = e.ownerDocument || e, i = e.createElement("script"), mt(i), Fd(i, "link", r), e.head.appendChild(i), t.instance = i);
			case "void": return null;
			default: throw Error(a(443, t.type));
		}
		else t.type === "stylesheet" && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
		return t.instance;
	}
	function Lf(e, t, n) {
		for (var r = n.querySelectorAll("link[rel=\"stylesheet\"][data-precedence],style[data-precedence]"), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
			var s = r[o];
			if (s.dataset.precedence === t) a = s;
			else if (a !== i) break;
		}
		a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
	}
	function Rf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title;
	}
	function zf(e, t) {
		e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity;
	}
	var Bf = null;
	function Vf(e, t, n) {
		if (Bf === null) {
			var r = /* @__PURE__ */ new Map(), i = Bf = /* @__PURE__ */ new Map();
			i.set(n, r);
		} else i = Bf, r = i.get(n), r || (r = /* @__PURE__ */ new Map(), i.set(n, r));
		if (r.has(e)) return r;
		for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
			var a = n[i];
			if (!(a[ct] || a[tt] || e === "link" && a.getAttribute("rel") === "stylesheet") && a.namespaceURI !== "http://www.w3.org/2000/svg") {
				var o = a.getAttribute(t) || "";
				o = e + o;
				var s = r.get(o);
				s ? s.push(a) : r.set(o, [a]);
			}
		}
		return r;
	}
	function Hf(e, t, n) {
		e = e.ownerDocument || e, e.head.insertBefore(n, t === "title" ? e.querySelector("head > title") : null);
	}
	function Uf(e, t, n) {
		if (n === 1 || t.itemProp != null) return !1;
		switch (e) {
			case "meta":
			case "title": return !0;
			case "style":
				if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "") break;
				return !0;
			case "link":
				if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError) break;
				switch (t.rel) {
					case "stylesheet": return e = t.disabled, typeof t.precedence == "string" && e == null;
					default: return !0;
				}
			case "script": if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string") return !0;
		}
		return !1;
	}
	function Wf(e) {
		return !(e.type === "stylesheet" && !(e.state.loading & 3));
	}
	function Gf(e, t, n, r) {
		if (n.type === "stylesheet" && (typeof r.media != "string" || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
			if (n.instance === null) {
				var i = Af(r.href), a = t.querySelector(jf(i));
				if (a) {
					t = a._p, typeof t == "object" && t && typeof t.then == "function" && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, mt(a);
					return;
				}
				a = t.ownerDocument || t, r = Mf(r), (i = hf.get(i)) && Rf(r, i), a = a.createElement("link"), mt(a);
				var o = a;
				o._p = new Promise(function(e, t) {
					o.onload = e, o.onerror = t;
				}), Fd(a, "link", r), n.instance = a;
			}
			e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
		}
	}
	var Kf = 0;
	function qf(e, t) {
		return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
			var r = setTimeout(function() {
				if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, 6e4 + t);
			0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Rd());
			var i = setTimeout(function() {
				if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
					var t = e.unsuspend;
					e.unsuspend = null, t();
				}
			}, (e.imgBytes > Kf ? 50 : 800) + t);
			return e.unsuspend = n, function() {
				e.unsuspend = null, clearTimeout(r), clearTimeout(i);
			};
		} : null;
	}
	function Jf() {
		if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
			if (this.stylesheets) Xf(this, this.stylesheets);
			else if (this.unsuspend) {
				var e = this.unsuspend;
				this.unsuspend = null, e();
			}
		}
	}
	var Yf = null;
	function Xf(e, t) {
		e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = /* @__PURE__ */ new Map(), t.forEach(Zf, e), Yf = null, Jf.call(e));
	}
	function Zf(e, t) {
		if (!(t.state.loading & 4)) {
			var n = Yf.get(e);
			if (n) var r = n.get(null);
			else {
				n = /* @__PURE__ */ new Map(), Yf.set(e, n);
				for (var i = e.querySelectorAll("link[data-precedence],style[data-precedence]"), a = 0; a < i.length; a++) {
					var o = i[a];
					(o.nodeName === "LINK" || o.getAttribute("media") !== "not all") && (n.set(o.dataset.precedence, o), r = o);
				}
				r && n.set(null, r);
			}
			i = t.instance, o = i.getAttribute("data-precedence"), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener("load", r), i.addEventListener("error", r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4;
		}
	}
	var Qf = {
		$$typeof: x,
		Provider: null,
		Consumer: null,
		_currentValue: F,
		_currentValue2: F,
		_threadCount: 0
	};
	function $f(e, t, n, r, i, a, o, s, c) {
		this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = We(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = We(0), this.hiddenUpdates = We(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = /* @__PURE__ */ new Map();
	}
	function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
		return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = ri(3, null, null, t), e.current = a, a.stateNode = e, t = ra(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
			element: r,
			isDehydrated: n,
			cache: t
		}, Ia(a), e;
	}
	function tp(e) {
		return e ? (e = ti, e) : ti;
	}
	function np(e, t, n, r, i, a) {
		i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Ra(t), r.payload = { element: n }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = za(e, r, t), n !== null && (hu(n, e, t), Ba(n, e, t));
	}
	function rp(e, t) {
		if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
			var n = e.retryLane;
			e.retryLane = n !== 0 && n < t ? n : t;
		}
	}
	function ip(e, t) {
		rp(e, t), (e = e.alternate) && rp(e, t);
	}
	function ap(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = Qr(e, 67108864);
			t !== null && hu(t, e, 67108864), ip(e, 67108864);
		}
	}
	function op(e) {
		if (e.tag === 13 || e.tag === 31) {
			var t = X();
			t = Xe(t);
			var n = Qr(e, t);
			n !== null && hu(n, e, t), ip(e, t);
		}
	}
	var sp = !0;
	function cp(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 2, up(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function lp(e, t, n, r) {
		var i = N.T;
		N.T = null;
		var a = P.p;
		try {
			P.p = 8, up(e, t, n, r);
		} finally {
			P.p = a, N.T = i;
		}
	}
	function up(e, t, n, r) {
		if (sp) {
			var i = dp(r);
			if (i === null) wd(e, t, r, fp, n), Cp(e, r);
			else if (Tp(i, e, t, n, r)) r.stopPropagation();
			else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
				for (; i !== null;) {
					var a = dt(i);
					if (a !== null) switch (a.tag) {
						case 3:
							if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
								var o = ze(a.pendingLanes);
								if (o !== 0) {
									var s = a;
									for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
										var c = 1 << 31 - Ne(o);
										s.entanglements[1] |= c, o &= ~c;
									}
									id(a), !(K & 6) && (nu = Se() + 500, ad(0, !1));
								}
							}
							break;
						case 31:
						case 13: s = Qr(a, 2), s !== null && hu(s, a, 2), bu(), ip(a, 2);
					}
					if (a = dp(r), a === null && wd(e, t, r, fp, n), a === i) break;
					i = a;
				}
				i !== null && r.stopPropagation();
			} else wd(e, t, r, null, n);
		}
	}
	function dp(e) {
		return e = Xt(e), pp(e);
	}
	var fp = null;
	function pp(e) {
		if (fp = null, e = ut(e), e !== null) {
			var t = s(e);
			if (t === null) e = null;
			else {
				var n = t.tag;
				if (n === 13) {
					if (e = c(t), e !== null) return e;
					e = null;
				} else if (n === 31) {
					if (e = l(t), e !== null) return e;
					e = null;
				} else if (n === 3) {
					if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
					e = null;
				} else t !== e && (e = null);
			}
		}
		return fp = e, null;
	}
	function mp(e) {
		switch (e) {
			case "beforetoggle":
			case "cancel":
			case "click":
			case "close":
			case "contextmenu":
			case "copy":
			case "cut":
			case "auxclick":
			case "dblclick":
			case "dragend":
			case "dragstart":
			case "drop":
			case "focusin":
			case "focusout":
			case "input":
			case "invalid":
			case "keydown":
			case "keypress":
			case "keyup":
			case "mousedown":
			case "mouseup":
			case "paste":
			case "pause":
			case "play":
			case "pointercancel":
			case "pointerdown":
			case "pointerup":
			case "ratechange":
			case "reset":
			case "resize":
			case "seeked":
			case "submit":
			case "toggle":
			case "touchcancel":
			case "touchend":
			case "touchstart":
			case "volumechange":
			case "change":
			case "selectionchange":
			case "textInput":
			case "compositionstart":
			case "compositionend":
			case "compositionupdate":
			case "beforeblur":
			case "afterblur":
			case "beforeinput":
			case "blur":
			case "fullscreenchange":
			case "focus":
			case "hashchange":
			case "popstate":
			case "select":
			case "selectstart": return 2;
			case "drag":
			case "dragenter":
			case "dragexit":
			case "dragleave":
			case "dragover":
			case "mousemove":
			case "mouseout":
			case "mouseover":
			case "pointermove":
			case "pointerout":
			case "pointerover":
			case "scroll":
			case "touchmove":
			case "wheel":
			case "mouseenter":
			case "mouseleave":
			case "pointerenter":
			case "pointerleave": return 8;
			case "message": switch (Ce()) {
				case we: return 2;
				case Te: return 8;
				case V:
				case Ee: return 32;
				case De: return 268435456;
				default: return 32;
			}
			default: return 32;
		}
	}
	var hp = !1, gp = null, _p = null, vp = null, yp = /* @__PURE__ */ new Map(), bp = /* @__PURE__ */ new Map(), xp = [], Sp = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
	function Cp(e, t) {
		switch (e) {
			case "focusin":
			case "focusout":
				gp = null;
				break;
			case "dragenter":
			case "dragleave":
				_p = null;
				break;
			case "mouseover":
			case "mouseout":
				vp = null;
				break;
			case "pointerover":
			case "pointerout":
				yp.delete(t.pointerId);
				break;
			case "gotpointercapture":
			case "lostpointercapture": bp.delete(t.pointerId);
		}
	}
	function wp(e, t, n, r, i, a) {
		return e === null || e.nativeEvent !== a ? (e = {
			blockedOn: t,
			domEventName: n,
			eventSystemFlags: r,
			nativeEvent: a,
			targetContainers: [i]
		}, t !== null && (t = dt(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e);
	}
	function Tp(e, t, n, r, i) {
		switch (t) {
			case "focusin": return gp = wp(gp, e, t, n, r, i), !0;
			case "dragenter": return _p = wp(_p, e, t, n, r, i), !0;
			case "mouseover": return vp = wp(vp, e, t, n, r, i), !0;
			case "pointerover":
				var a = i.pointerId;
				return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
			case "gotpointercapture": return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0;
		}
		return !1;
	}
	function Ep(e) {
		var t = ut(e.target);
		if (t !== null) {
			var n = s(t);
			if (n !== null) {
				if (t = n.tag, t === 13) {
					if (t = c(n), t !== null) {
						e.blockedOn = t, $e(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 31) {
					if (t = l(n), t !== null) {
						e.blockedOn = t, $e(e.priority, function() {
							op(n);
						});
						return;
					}
				} else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
					e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
					return;
				}
			}
		}
		e.blockedOn = null;
	}
	function Dp(e) {
		if (e.blockedOn !== null) return !1;
		for (var t = e.targetContainers; 0 < t.length;) {
			var n = dp(e.nativeEvent);
			if (n === null) {
				n = e.nativeEvent;
				var r = new n.constructor(n.type, n);
				Yt = r, n.target.dispatchEvent(r), Yt = null;
			} else return t = dt(n), t !== null && ap(t), e.blockedOn = n, !1;
			t.shift();
		}
		return !0;
	}
	function Op(e, t, n) {
		Dp(e) && n.delete(t);
	}
	function kp() {
		hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op);
	}
	function Ap(e, t) {
		e.blockedOn === t && (e.blockedOn = null, hp || (hp = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, kp)));
	}
	var jp = null;
	function Mp(e) {
		jp !== e && (jp = e, n.unstable_scheduleCallback(n.unstable_NormalPriority, function() {
			jp === e && (jp = null);
			for (var t = 0; t < e.length; t += 3) {
				var n = e[t], r = e[t + 1], i = e[t + 2];
				if (typeof r != "function") {
					if (pp(r || n) === null) continue;
					break;
				}
				var a = dt(n);
				a !== null && (e.splice(t, 3), t -= 3, Ss(a, {
					pending: !0,
					data: i,
					method: n.method,
					action: r
				}, r, i));
			}
		}));
	}
	function Np(e) {
		function t(t) {
			return Ap(t, e);
		}
		gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
		for (var n = 0; n < xp.length; n++) {
			var r = xp[n];
			r.blockedOn === e && (r.blockedOn = null);
		}
		for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
		if (n = (e.ownerDocument || e).$$reactFormReplay, n != null) for (r = 0; r < n.length; r += 3) {
			var i = n[r], a = n[r + 1], o = i[nt] || null;
			if (typeof a == "function") o || Mp(n);
			else if (o) {
				var s = null;
				if (a && a.hasAttribute("formAction")) {
					if (i = a, o = a[nt] || null) s = o.formAction;
					else if (pp(i) !== null) continue;
				} else s = o.action;
				typeof s == "function" ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n);
			}
		}
	}
	function Pp() {
		function e(e) {
			e.canIntercept && e.info === "react-transition" && e.intercept({
				handler: function() {
					return new Promise(function(e) {
						return i = e;
					});
				},
				focusReset: "manual",
				scroll: "manual"
			});
		}
		function t() {
			i !== null && (i(), i = null), r || setTimeout(n, 20);
		}
		function n() {
			if (!r && !navigation.transition) {
				var e = navigation.currentEntry;
				e && e.url != null && navigation.navigate(e.url, {
					state: e.getState(),
					info: "react-transition",
					history: "replace"
				});
			}
		}
		if (typeof navigation == "object") {
			var r = !1, i = null;
			return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
				r = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), i !== null && (i(), i = null);
			};
		}
	}
	function Fp(e) {
		this._internalRoot = e;
	}
	Ip.prototype.render = Fp.prototype.render = function(e) {
		var t = this._internalRoot;
		if (t === null) throw Error(a(409));
		var n = t.current;
		np(n, X(), e, t, null, null);
	}, Ip.prototype.unmount = Fp.prototype.unmount = function() {
		var e = this._internalRoot;
		if (e !== null) {
			this._internalRoot = null;
			var t = e.containerInfo;
			np(e.current, 2, null, e, null, null), bu(), t[rt] = null;
		}
	};
	function Ip(e) {
		this._internalRoot = e;
	}
	Ip.prototype.unstable_scheduleHydration = function(e) {
		if (e) {
			var t = Qe();
			e = {
				blockedOn: null,
				target: e,
				priority: t
			};
			for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
			xp.splice(n, 0, e), n === 0 && Ep(e);
		}
	};
	var Lp = r.version;
	if (Lp !== "19.2.6") throw Error(a(527, Lp, "19.2.6"));
	P.findDOMNode = function(e) {
		var t = e._reactInternals;
		if (t === void 0) throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
		return e = d(t), e = e === null ? null : f(e), e = e === null ? null : e.stateNode, e;
	};
	var Rp = {
		bundleType: 0,
		version: "19.2.6",
		rendererPackageName: "react-dom",
		currentDispatcherRef: N,
		reconcilerVersion: "19.2.6"
	};
	if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
		var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
		if (!zp.isDisabled && zp.supportsFiber) try {
			Ae = zp.inject(Rp), je = zp;
		} catch {}
	}
	t.createRoot = function(e, t) {
		if (!o(e)) throw Error(a(299));
		var n = !1, r = "", i = Gs, s = Ks, c = qs;
		return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (s = t.onCaughtError), t.onRecoverableError !== void 0 && (c = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, i, s, c, Pp), e[rt] = t.current, Sd(e), new Fp(t);
	};
})), Ie = (/* @__PURE__ */ v(((e, t) => {
	function n() {
		if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
			__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
		} catch (e) {
			console.error(e);
		}
	}
	n(), t.exports = Fe();
})))(), H = /* @__PURE__ */ a(e(), 1), U = c();
function Le() {
	let e = new Date(Date.now() + 3600 * 1e3);
	e.setMinutes(0, 0, 0);
	let t = (e) => String(e).padStart(2, "0");
	return `${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())}T${t(e.getHours())}:${t(e.getMinutes())}`;
}
function Re({ publicKey: e, sessionToken: t, apiBaseUrl: n = "", meetingCode: r = "", initialView: i = "lobby", mode: a = "modal", onEvent: s, onClose: c }) {
	let [l, u] = (0, H.useState)(r), [d, f] = (0, H.useState)(i === "schedule" ? "schedule" : "lobby"), [p, m] = (0, H.useState)(""), [h, g] = (0, H.useState)(!0), [_, v] = (0, H.useState)(!0), [y, b] = (0, H.useState)(null), [x, S] = (0, H.useState)([]), [C, w] = (0, H.useState)(0), [T, E] = (0, H.useState)("Technical Interview"), [D, O] = (0, H.useState)(Le), [k, j] = (0, H.useState)(""), [M, ee] = (0, H.useState)(""), [N, F] = (0, H.useState)(!1), [I, te] = (0, H.useState)(null), L = (0, H.useRef)(null), R = (0, H.useRef)(null), z = (0, H.useRef)(null), B = (0, H.useRef)(/* @__PURE__ */ new Map()), ne = (e, t = {}) => {
		typeof s == "function" && s({
			type: e,
			detail: t
		});
	}, re = async (n, r = {}) => {
		let i = () => o().sessionToken || t, a = (t) => fetch(n, {
			...r,
			headers: {
				...r.headers,
				"X-Api-Key": e,
				Authorization: `Bearer ${t}`
			}
		}), s = await a(i());
		if (s.status === 401 && typeof o().refreshSession == "function") try {
			let e = await o().refreshSession();
			e && (s = await a(e));
		} catch {}
		return s;
	};
	(0, H.useEffect)(() => {
		if (d !== "lobby") return;
		let e = !1;
		return navigator.mediaDevices?.getUserMedia({
			video: _,
			audio: h
		}).then((t) => {
			if (e) {
				t.getTracks().forEach((e) => e.stop());
				return;
			}
			R.current = t, L.current && (L.current.srcObject = t);
		}).catch(() => {
			m("Camera or microphone access is blocked. Allow access in browser settings and retry.");
		}), () => {
			e = !0, R.current &&= (R.current.getTracks().forEach((e) => e.stop()), null);
		};
	}, [
		d,
		_,
		h
	]), (0, H.useEffect)(() => {
		if (d !== "active") return;
		let e = setInterval(() => w((e) => e + 1), 1e3);
		return () => clearInterval(e);
	}, [d]);
	let ae = (e) => {
		let t = [], n = (e, n) => {
			t.push({
				sid: e.sid,
				identity: e.identity,
				name: e.name || e.identity,
				isSpeaking: e.isSpeaking,
				isLocal: n,
				participant: e
			});
		};
		n(e.localParticipant, !0), e.remoteParticipants.forEach((e) => n(e, !1)), S(t);
	}, oe = (e) => {
		let t = (e) => {
			let t = B.current.get(e.sid);
			t && e.trackPublications.forEach((e) => {
				if (e.track && (e.track.kind === P.Kind.Video || e.track.kind === P.Kind.Audio) && !e.track.attachedElements.some((e) => t.contains(e))) {
					let n = e.track.attach();
					e.track.kind === P.Kind.Video && (n.style.width = "100%", n.style.height = "100%", n.style.objectFit = "cover"), t.appendChild(n);
				}
			});
		};
		t(e.localParticipant), e.remoteParticipants.forEach(t);
	};
	(0, H.useEffect)(() => {
		z.current && d === "active" && oe(z.current);
	}, [x, d]);
	let se = async (e) => {
		e.preventDefault(), m(""), F(!0);
		try {
			let e = n.replace(/\/$/, ""), t = k.split(",").map((e) => e.trim()).filter(Boolean), r = await re(`${e}/api/v1/sdk/meetings/schedule/`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					title: T.trim(),
					description: M.trim(),
					datetime: new Date(D).toISOString(),
					participant_emails: t
				})
			}), i = await r.json();
			if (!r.ok) throw Error(i.error || i.detail || "Unable to schedule interview.");
			te(i.meeting), ne("scheduled", { meeting: i.meeting });
		} catch (e) {
			m(e.message || "Failed to schedule interview."), ne("error", { message: e.message });
		} finally {
			F(!1);
		}
	}, ce = async () => {
		m(""), f("connecting");
		try {
			let e = await re(`${n.replace(/\/$/, "")}/api/v1/sdk/meetings/${encodeURIComponent(l)}/join/`, { method: "GET" }), t = await e.json();
			if (!e.ok) throw Error(t.error || t.detail || "Unable to join meeting.");
			b(t.meeting);
			let r = new A({
				adaptiveStream: !0,
				dynacast: !0
			});
			z.current = r, r.on(ie.ParticipantConnected, () => ae(r)).on(ie.ParticipantDisconnected, () => ae(r)).on(ie.TrackSubscribed, () => ae(r)).on(ie.LocalTrackPublished, () => ae(r)).on(ie.ActiveSpeakersChanged, () => ae(r)).on(ie.Disconnected, () => {
				ne("left", { meetingCode: l }), f("lobby");
			});
			let i = o().enabled && o().livekitUrl || t.livekit_url;
			await r.connect(i, t.livekit_token), await r.localParticipant.setCameraEnabled(_), await r.localParticipant.setMicrophoneEnabled(h), ae(r), f("active"), ne("joined", {
				meetingCode: l,
				meeting: t.meeting
			});
		} catch (e) {
			m(e.message || "Connection failed."), f("lobby"), ne("error", { message: e.message });
		}
	}, le = async () => {
		z.current &&= (await z.current.disconnect(), null), c && c();
	}, ue = async () => {
		let e = !h;
		g(e), z.current && await z.current.localParticipant.setMicrophoneEnabled(e);
	}, de = async () => {
		let e = !_;
		v(e), z.current && await z.current.localParticipant.setCameraEnabled(e);
	}, fe = (e) => `${String(Math.floor(e / 60)).padStart(2, "0")}:${String(e % 60).padStart(2, "0")}`, pe = ["huddle-shell", a === "inline" ? "huddle-shell--inline" : d === "active" ? "huddle-shell--stage" : "huddle-shell--modal"].join(" "), me = d === "schedule" ? "Schedule Interview" : y?.title || `Room ${l}`, he = d === "schedule" ? I ? "Interview scheduled" : "Create a new interview room" : d === "active" ? `${fe(C)} · ${x.length} in room` : "Ready to join", ge = /* @__PURE__ */ (0, U.jsxs)("div", {
		className: pe,
		children: [/* @__PURE__ */ (0, U.jsxs)("div", {
			className: "huddle-header",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("h2", {
				className: "huddle-title",
				children: me
			}), /* @__PURE__ */ (0, U.jsx)("span", {
				className: "huddle-meta",
				children: he
			})] }), a === "modal" && /* @__PURE__ */ (0, U.jsx)("button", {
				type: "button",
				className: "huddle-close",
				onClick: le,
				"aria-label": "Close",
				children: "✕"
			})]
		}), d === "schedule" ? /* @__PURE__ */ (0, U.jsx)("div", {
			className: "huddle-schedule",
			children: I ? /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "huddle-success-box",
				children: [
					/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("p", {
						className: "huddle-title",
						style: { marginBottom: 4 },
						children: I.title
					}), /* @__PURE__ */ (0, U.jsx)("span", {
						className: "huddle-meta",
						children: new Date(I.scheduled_start).toLocaleString()
					})] }),
					/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("span", {
						className: "huddle-field-label",
						children: "Meeting code"
					}), /* @__PURE__ */ (0, U.jsx)("span", {
						className: "huddle-code-pill",
						children: I.meeting_code
					})] }),
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "huddle-schedule-actions",
						children: [/* @__PURE__ */ (0, U.jsx)("button", {
							type: "button",
							className: "huddle-btn",
							onClick: () => {
								te(null), m("");
							},
							children: "Schedule another"
						}), /* @__PURE__ */ (0, U.jsx)("button", {
							type: "button",
							className: "huddle-btn huddle-btn--primary",
							style: { width: "auto" },
							onClick: () => {
								u(I.meeting_code), b(I), f("lobby");
							},
							children: "Enter interview room"
						})]
					})
				]
			}) : /* @__PURE__ */ (0, U.jsxs)("form", {
				onSubmit: se,
				style: {
					display: "flex",
					flexDirection: "column",
					gap: 14
				},
				children: [
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "huddle-schedule-grid",
						children: [/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
							className: "huddle-field-label",
							children: "Interview title"
						}), /* @__PURE__ */ (0, U.jsx)("input", {
							className: "huddle-input",
							required: !0,
							value: T,
							onChange: (e) => E(e.target.value),
							placeholder: "e.g. Senior Frontend Interview"
						})] }), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
							className: "huddle-field-label",
							children: "Date & time"
						}), /* @__PURE__ */ (0, U.jsx)("input", {
							type: "datetime-local",
							className: "huddle-input",
							required: !0,
							value: D,
							onChange: (e) => O(e.target.value)
						})] })]
					}),
					/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
						className: "huddle-field-label",
						children: "Candidate / participant emails (comma-separated)"
					}), /* @__PURE__ */ (0, U.jsx)("input", {
						className: "huddle-input",
						value: k,
						onChange: (e) => j(e.target.value),
						placeholder: "candidate@example.com, interviewer@company.com"
					})] }),
					/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
						className: "huddle-field-label",
						children: "Notes (optional)"
					}), /* @__PURE__ */ (0, U.jsx)("textarea", {
						className: "huddle-textarea",
						value: M,
						onChange: (e) => ee(e.target.value),
						placeholder: "Role details, agenda, or interview panel notes..."
					})] }),
					p && /* @__PURE__ */ (0, U.jsx)("div", {
						className: "huddle-error",
						children: p
					}),
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "huddle-schedule-actions",
						children: [a === "modal" && /* @__PURE__ */ (0, U.jsx)("button", {
							type: "button",
							className: "huddle-btn",
							onClick: le,
							children: "Cancel"
						}), /* @__PURE__ */ (0, U.jsx)("button", {
							type: "submit",
							className: "huddle-btn huddle-btn--primary",
							style: { width: "auto" },
							disabled: N,
							children: N ? "Scheduling..." : "Schedule interview"
						})]
					})
				]
			})
		}) : d === "active" ? /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "huddle-stage",
			children: x.map((e) => /* @__PURE__ */ (0, U.jsx)("div", {
				ref: (t) => {
					t && B.current.set(e.sid, t);
				},
				className: `huddle-tile ${e.isSpeaking ? "huddle-tile--speaking" : ""}`,
				children: /* @__PURE__ */ (0, U.jsx)("span", {
					className: "huddle-tile-name",
					children: e.isLocal ? `${e.name} (You)` : e.name
				})
			}, e.sid))
		}), /* @__PURE__ */ (0, U.jsx)("div", {
			className: "huddle-dock-wrap",
			children: /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "huddle-dock",
				children: [
					/* @__PURE__ */ (0, U.jsx)("button", {
						type: "button",
						className: `huddle-btn ${h ? "huddle-btn--active" : ""}`,
						onClick: ue,
						children: h ? "Mute" : "Unmute"
					}),
					/* @__PURE__ */ (0, U.jsx)("button", {
						type: "button",
						className: `huddle-btn ${_ ? "huddle-btn--active" : ""}`,
						onClick: de,
						children: _ ? "Stop video" : "Start video"
					}),
					/* @__PURE__ */ (0, U.jsx)("button", {
						type: "button",
						className: "huddle-btn huddle-btn--danger",
						onClick: le,
						children: "Leave"
					})
				]
			})
		})] }) : /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "huddle-lobby",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "huddle-preview",
				children: [_ ? /* @__PURE__ */ (0, U.jsx)("video", {
					ref: L,
					autoPlay: !0,
					muted: !0,
					playsInline: !0
				}) : /* @__PURE__ */ (0, U.jsx)("span", {
					className: "huddle-meta",
					children: "Camera is off"
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "huddle-preview-controls",
					children: [/* @__PURE__ */ (0, U.jsx)("button", {
						type: "button",
						className: `huddle-btn ${h ? "huddle-btn--active" : ""}`,
						onClick: () => g((e) => !e),
						children: h ? "Mic on" : "Mic off"
					}), /* @__PURE__ */ (0, U.jsx)("button", {
						type: "button",
						className: `huddle-btn ${_ ? "huddle-btn--active" : ""}`,
						onClick: () => v((e) => !e),
						children: _ ? "Camera on" : "Camera off"
					})]
				})]
			}), /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "huddle-controls-col",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", { children: [
					/* @__PURE__ */ (0, U.jsx)("p", {
						className: "huddle-field-label",
						children: "Room code"
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "huddle-select",
						children: l
					}),
					p && /* @__PURE__ */ (0, U.jsx)("div", {
						className: "huddle-error",
						style: { marginTop: 12 },
						children: p
					})
				] }), /* @__PURE__ */ (0, U.jsx)("button", {
					type: "button",
					className: "huddle-btn huddle-btn--primary",
					onClick: ce,
					disabled: d === "connecting",
					children: d === "connecting" ? "Connecting..." : "Join room"
				})]
			})]
		})]
	});
	return a === "modal" ? /* @__PURE__ */ (0, U.jsx)("div", {
		className: "huddle-backdrop",
		children: ge
	}) : ge;
}
var ze = m("at-sign", [["circle", {
	cx: "12",
	cy: "12",
	r: "4",
	key: "4exip2"
}], ["path", {
	d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",
	key: "7n84p3"
}]]), Be = m("bell", [["path", {
	d: "M10.268 21a2 2 0 0 0 3.464 0",
	key: "vwvbt9"
}], ["path", {
	d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
	key: "11g9vi"
}]]), Ve = m("bold", [["path", {
	d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8",
	key: "mg9rjx"
}]]), He = m("calendar", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}]
]), Ue = m("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), We = m("external-link", [
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}],
	["path", {
		d: "M10 14 21 3",
		key: "gplh6r"
	}],
	["path", {
		d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
		key: "a6xqqp"
	}]
]), Ge = m("eye-off", [
	["path", {
		d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",
		key: "ct8e1f"
	}],
	["path", {
		d: "M14.084 14.158a3 3 0 0 1-4.242-4.242",
		key: "151rxh"
	}],
	["path", {
		d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",
		key: "13bj9a"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]), Ke = m("eye", [["path", {
	d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
	key: "1nclc0"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]), qe = m("file-text", [
	["path", {
		d: "M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",
		key: "1oefj6"
	}],
	["path", {
		d: "M14 2v5a1 1 0 0 0 1 1h5",
		key: "wfsgrz"
	}],
	["path", {
		d: "M10 9H8",
		key: "b1mrlr"
	}],
	["path", {
		d: "M16 13H8",
		key: "t4e002"
	}],
	["path", {
		d: "M16 17H8",
		key: "z1uh3a"
	}]
]), Je = m("hash", [
	["line", {
		x1: "4",
		x2: "20",
		y1: "9",
		y2: "9",
		key: "4lhtct"
	}],
	["line", {
		x1: "4",
		x2: "20",
		y1: "15",
		y2: "15",
		key: "vyu0kd"
	}],
	["line", {
		x1: "10",
		x2: "8",
		y1: "3",
		y2: "21",
		key: "1ggp8o"
	}],
	["line", {
		x1: "16",
		x2: "14",
		y1: "3",
		y2: "21",
		key: "weycgp"
	}]
]), Ye = m("house", [["path", {
	d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
	key: "5wwlr5"
}], ["path", {
	d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
	key: "r6nss1"
}]]), Xe = m("italic", [
	["line", {
		x1: "19",
		x2: "10",
		y1: "4",
		y2: "4",
		key: "15jd3p"
	}],
	["line", {
		x1: "14",
		x2: "5",
		y1: "20",
		y2: "20",
		key: "bu0au3"
	}],
	["line", {
		x1: "15",
		x2: "9",
		y1: "4",
		y2: "20",
		key: "uljnxc"
	}]
]), Ze = m("link", [["path", {
	d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
	key: "1cjeqo"
}], ["path", {
	d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
	key: "19qd67"
}]]), Qe = m("list", [
	["path", {
		d: "M3 5h.01",
		key: "18ugdj"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M3 19h.01",
		key: "noohij"
	}],
	["path", {
		d: "M8 5h13",
		key: "1pao27"
	}],
	["path", {
		d: "M8 12h13",
		key: "1za7za"
	}],
	["path", {
		d: "M8 19h13",
		key: "m83p4d"
	}]
]), $e = m("phone", [["path", {
	d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
	key: "9njp5v"
}]]), et = m("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]), tt = m("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), nt = m("send", [["path", {
	d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
	key: "1ffxy3"
}], ["path", {
	d: "m21.854 2.147-10.94 10.939",
	key: "12cjpa"
}]]), rt = m("share-2", [
	["circle", {
		cx: "18",
		cy: "5",
		r: "3",
		key: "gq8acd"
	}],
	["circle", {
		cx: "6",
		cy: "12",
		r: "3",
		key: "w7nqdw"
	}],
	["circle", {
		cx: "18",
		cy: "19",
		r: "3",
		key: "1xt0gg"
	}],
	["line", {
		x1: "8.59",
		x2: "15.42",
		y1: "13.51",
		y2: "17.49",
		key: "47mynk"
	}],
	["line", {
		x1: "15.41",
		x2: "8.59",
		y1: "6.51",
		y2: "10.49",
		key: "1n3mei"
	}]
]), it = m("sliders-horizontal", [
	["path", {
		d: "M10 5H3",
		key: "1qgfaw"
	}],
	["path", {
		d: "M12 19H3",
		key: "yhmn1j"
	}],
	["path", {
		d: "M14 3v4",
		key: "1sua03"
	}],
	["path", {
		d: "M16 17v4",
		key: "1q0r14"
	}],
	["path", {
		d: "M21 12h-9",
		key: "1o4lsq"
	}],
	["path", {
		d: "M21 19h-5",
		key: "1rlt1p"
	}],
	["path", {
		d: "M21 5h-7",
		key: "1oszz2"
	}],
	["path", {
		d: "M8 10v4",
		key: "tgpxqk"
	}],
	["path", {
		d: "M8 12H3",
		key: "a7s4jb"
	}]
]), at = m("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]), ot = m("zap", [["path", {
	d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
	key: "1xq2db"
}]]);
//#endregion
//#region src/pages/LoginAuth.jsx
function st() {
	let e = s();
	(0, H.useEffect)(() => {
		localStorage.getItem("token") && e("/dashboard");
	}, [e]);
	let [t, n] = (0, H.useState)(""), [i, a] = (0, H.useState)(""), [o, c] = (0, H.useState)(!1), [l, u] = (0, H.useState)(""), [d, p] = (0, H.useState)(!1), [m, g] = (0, H.useState)(!1);
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "min-h-screen bg-[#F7F8FA] relative flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8",
		children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "pointer-events-none absolute inset-x-0 top-0 h-80",
			style: { background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(22, 43, 102, 0.06), transparent)" }
		}), /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "relative sm:mx-auto sm:w-full sm:max-w-[420px]",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex flex-col items-center",
				children: [
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, U.jsx)("div", {
							className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#162B66] text-white shadow-sm",
							children: /* @__PURE__ */ (0, U.jsx)(f, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, U.jsx)("span", {
							className: "text-2xl font-semibold tracking-tight text-slate-900",
							children: "Huddle"
						})]
					}),
					/* @__PURE__ */ (0, U.jsx)("h1", {
						className: "mt-6 text-center text-2xl font-semibold tracking-tight text-slate-900",
						children: "Sign in to your workspace"
					}),
					/* @__PURE__ */ (0, U.jsx)("p", {
						className: "mt-1.5 text-center text-sm text-slate-500",
						children: "Enter your credentials to access your meetings"
					})
				]
			}), /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "mt-8 bg-white py-8 px-6 sm:px-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-slate-200/80 rounded-2xl",
				children: [
					l && /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "mb-5 flex items-start gap-2.5 rounded-xl bg-red-50/80 px-3.5 py-3 border border-red-200/70 text-sm text-red-700",
						children: [/* @__PURE__ */ (0, U.jsx)(Oe, { className: "h-4 w-4 text-red-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, U.jsx)("span", { children: l })]
					}),
					/* @__PURE__ */ (0, U.jsxs)("form", {
						className: "space-y-5",
						onSubmit: async (n) => {
							n.preventDefault(), u(""), p(!0);
							try {
								let n = await r.post("/api/auth/login/", {
									email: t,
									password: i
								});
								if (n.data.token) {
									localStorage.setItem("token", n.data.token), n.data.refresh && localStorage.setItem("refresh", n.data.refresh), localStorage.setItem("user_id", n.data.user_id || ""), localStorage.setItem("email", n.data.email || ""), localStorage.setItem("username", n.data.username || ""), localStorage.setItem("name", n.data.name || ""), m && localStorage.setItem("remember_me", "true");
									let t = sessionStorage.getItem("pending_meeting");
									if (t) {
										sessionStorage.removeItem("pending_meeting");
										let n = t;
										try {
											n = JSON.parse(t);
										} catch {}
										if (typeof n == "string") {
											sessionStorage.setItem("meeting_authenticated", "true"), e(n.startsWith("/") ? n : `/${n}`);
											return;
										}
										sessionStorage.setItem("meeting_authenticated", "true");
										let { meeting_id: r } = n;
										e(`/lobby/${r}`);
										return;
									}
									let r = sessionStorage.getItem("redirect_after_login");
									r ? (sessionStorage.removeItem("redirect_after_login"), e(r)) : e("/dashboard");
								}
							} catch (e) {
								e.response && e.response.data ? u(e.response.data.detail || e.response.data.message || "Invalid email or password.") : u("Could not connect to the authentication service.");
							} finally {
								p(!1);
							}
						},
						children: [
							/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
								htmlFor: "username",
								className: "block text-sm font-medium text-slate-700 mb-1.5",
								children: "Email or username"
							}), /* @__PURE__ */ (0, U.jsx)("input", {
								id: "username",
								name: "username",
								type: "text",
								required: !0,
								autoComplete: "username",
								value: t,
								onChange: (e) => n(e.target.value),
								className: "block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
								placeholder: "you@company.com"
							})] }),
							/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("div", {
								className: "flex items-center justify-between mb-1.5",
								children: /* @__PURE__ */ (0, U.jsx)("label", {
									htmlFor: "password",
									className: "block text-sm font-medium text-slate-700",
									children: "Password"
								})
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, U.jsx)("input", {
									id: "password",
									name: "password",
									type: o ? "text" : "password",
									required: !0,
									autoComplete: "current-password",
									value: i,
									onChange: (e) => a(e.target.value),
									className: "block w-full h-11 rounded-xl border border-slate-200 bg-white pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
									placeholder: "Enter your password"
								}), /* @__PURE__ */ (0, U.jsx)("button", {
									type: "button",
									onClick: () => c((e) => !e),
									"aria-label": o ? "Hide password" : "Show password",
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer",
									children: o ? /* @__PURE__ */ (0, U.jsx)(Ge, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, U.jsx)(Ke, { className: "h-4 w-4" })
								})]
							})] }),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex items-center",
								children: [/* @__PURE__ */ (0, U.jsx)("input", {
									id: "remember_me",
									name: "remember_me",
									type: "checkbox",
									checked: m,
									onChange: (e) => g(e.target.checked),
									className: "h-4 w-4 rounded border-slate-300 text-[#162B66] focus:ring-[#162B66]/20 cursor-pointer"
								}), /* @__PURE__ */ (0, U.jsx)("label", {
									htmlFor: "remember_me",
									className: "ml-2 block text-sm text-slate-600 cursor-pointer select-none",
									children: "Keep me signed in"
								})]
							}),
							/* @__PURE__ */ (0, U.jsx)("button", {
								type: "submit",
								disabled: d,
								className: "flex w-full h-11 items-center justify-center gap-2 rounded-xl bg-[#162B66] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162B66] disabled:opacity-60 transition-colors cursor-pointer",
								children: d ? /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(L, { className: "h-4 w-4 animate-spin" }), "Signing in..."] }) : "Sign in"
							})
						]
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "mt-6 pt-5 border-t border-slate-100 text-center",
						children: /* @__PURE__ */ (0, U.jsxs)("p", {
							className: "text-sm text-slate-500",
							children: [
								"Don't have an account?",
								" ",
								/* @__PURE__ */ (0, U.jsx)(h, {
									to: "/signup",
									className: "font-medium text-[#162B66] hover:text-[#1E3A8A] transition-colors",
									children: "Create account"
								})
							]
						})
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/pages/SignupAuth.jsx
function ct() {
	let e = s();
	(0, H.useEffect)(() => {
		localStorage.getItem("token") && e("/dashboard");
	}, [e]);
	let [t, n] = (0, H.useState)(""), [i, a] = (0, H.useState)(""), [o, c] = (0, H.useState)(""), [l, u] = (0, H.useState)(""), [d, p] = (0, H.useState)(""), [m, _] = (0, H.useState)(!1), [v, y] = (0, H.useState)(""), [b, x] = (0, H.useState)(!1);
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "min-h-screen bg-[#F7F8FA] relative flex flex-col justify-center px-4 py-12 sm:px-6 lg:px-8",
		children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "pointer-events-none absolute inset-x-0 top-0 h-80",
			style: { background: "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(22, 43, 102, 0.06), transparent)" }
		}), /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "relative sm:mx-auto sm:w-full sm:max-w-[440px]",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex flex-col items-center",
				children: [
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-2.5",
						children: [/* @__PURE__ */ (0, U.jsx)("div", {
							className: "flex h-10 w-10 items-center justify-center rounded-xl bg-[#162B66] text-white shadow-sm",
							children: /* @__PURE__ */ (0, U.jsx)(f, { className: "h-5 w-5" })
						}), /* @__PURE__ */ (0, U.jsx)("span", {
							className: "text-2xl font-semibold tracking-tight text-slate-900",
							children: "Huddle"
						})]
					}),
					/* @__PURE__ */ (0, U.jsx)("h1", {
						className: "mt-6 text-center text-2xl font-semibold tracking-tight text-slate-900",
						children: "Create your account"
					}),
					/* @__PURE__ */ (0, U.jsx)("p", {
						className: "mt-1.5 text-center text-sm text-slate-500",
						children: "Get started with instant and scheduled meetings"
					})
				]
			}), /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "mt-8 bg-white py-8 px-6 sm:px-8 shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-slate-200/80 rounded-2xl",
				children: [
					v && /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "mb-5 flex items-start gap-2.5 rounded-xl bg-red-50/80 px-3.5 py-3 border border-red-200/70 text-sm text-red-700",
						children: [/* @__PURE__ */ (0, U.jsx)(Oe, { className: "h-4 w-4 text-red-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, U.jsx)("span", { children: v })]
					}),
					/* @__PURE__ */ (0, U.jsxs)("form", {
						className: "space-y-4",
						onSubmit: async (n) => {
							if (n.preventDefault(), y(""), l !== d) {
								y("Passwords do not match.");
								return;
							}
							x(!0);
							try {
								let n = await r.post("/api/auth/register/", {
									name: t,
									email: i,
									username: o,
									password: l
								});
								(n.status === 201 || n.status === 200) && (g.success("Account created. Please sign in."), e("/login"));
							} catch (e) {
								if (e.response && e.response.data) {
									let t = e.response.data, n = Object.keys(t)[0], r = t[n];
									y(`${n}: ${Array.isArray(r) ? r[0] : r}`);
								} else y("Could not connect to the authentication service.");
							} finally {
								x(!1);
							}
						},
						children: [
							/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
								htmlFor: "name",
								className: "block text-sm font-medium text-slate-700 mb-1.5",
								children: "Full name"
							}), /* @__PURE__ */ (0, U.jsx)("input", {
								id: "name",
								name: "name",
								type: "text",
								required: !0,
								autoComplete: "name",
								value: t,
								onChange: (e) => n(e.target.value),
								className: "block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
								placeholder: "Alex Morgan"
							})] }),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
									htmlFor: "email",
									className: "block text-sm font-medium text-slate-700 mb-1.5",
									children: "Email address"
								}), /* @__PURE__ */ (0, U.jsx)("input", {
									id: "email",
									name: "email",
									type: "email",
									required: !0,
									autoComplete: "email",
									value: i,
									onChange: (e) => a(e.target.value),
									className: "block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
									placeholder: "alex@company.com"
								})] }), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
									htmlFor: "username",
									className: "block text-sm font-medium text-slate-700 mb-1.5",
									children: "Username"
								}), /* @__PURE__ */ (0, U.jsx)("input", {
									id: "username",
									name: "username",
									type: "text",
									required: !0,
									autoComplete: "username",
									value: o,
									onChange: (e) => c(e.target.value),
									className: "block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
									placeholder: "alexmorgan"
								})] })]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
								htmlFor: "password",
								className: "block text-sm font-medium text-slate-700 mb-1.5",
								children: "Password"
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, U.jsx)("input", {
									id: "password",
									name: "password",
									type: m ? "text" : "password",
									required: !0,
									autoComplete: "new-password",
									value: l,
									onChange: (e) => u(e.target.value),
									className: "block w-full h-11 rounded-xl border border-slate-200 bg-white pl-3.5 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
									placeholder: "Create a password"
								}), /* @__PURE__ */ (0, U.jsx)("button", {
									type: "button",
									onClick: () => _((e) => !e),
									"aria-label": m ? "Hide password" : "Show password",
									className: "absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer",
									children: m ? /* @__PURE__ */ (0, U.jsx)(Ge, { className: "h-4 w-4" }) : /* @__PURE__ */ (0, U.jsx)(Ke, { className: "h-4 w-4" })
								})]
							})] }),
							/* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("label", {
								htmlFor: "password_confirm",
								className: "block text-sm font-medium text-slate-700 mb-1.5",
								children: "Confirm password"
							}), /* @__PURE__ */ (0, U.jsx)("input", {
								id: "password_confirm",
								name: "password_confirm",
								type: m ? "text" : "password",
								required: !0,
								autoComplete: "new-password",
								value: d,
								onChange: (e) => p(e.target.value),
								className: "block w-full h-11 rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#162B66] focus:outline-none focus:ring-3 focus:ring-[#162B66]/10 transition-all",
								placeholder: "Re-enter your password"
							})] }),
							/* @__PURE__ */ (0, U.jsx)("div", {
								className: "pt-2",
								children: /* @__PURE__ */ (0, U.jsx)("button", {
									type: "submit",
									disabled: b,
									className: "flex w-full h-11 items-center justify-center gap-2 rounded-xl bg-[#162B66] px-4 text-sm font-medium text-white shadow-sm hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#162B66] disabled:opacity-60 transition-colors cursor-pointer",
									children: b ? /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(L, { className: "h-4 w-4 animate-spin" }), "Creating account..."] }) : "Create account"
								})
							})
						]
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "mt-6 pt-5 border-t border-slate-100 text-center",
						children: /* @__PURE__ */ (0, U.jsxs)("p", {
							className: "text-sm text-slate-500",
							children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ (0, U.jsx)(h, {
									to: "/login",
									className: "font-medium text-[#162B66] hover:text-[#1E3A8A] transition-colors",
									children: "Sign in"
								})
							]
						})
					})
				]
			})]
		})]
	});
}
//#endregion
//#region src/pages/AuthReturn.jsx
function lt() {
	let e = s(), t = O();
	return (0, H.useEffect)(() => {
		sessionStorage.setItem("microservice_authenticated", "true");
		let n = new URLSearchParams(t.search).get("redirect");
		if (n) {
			e(n);
			return;
		}
		e("/dashboard");
	}, [e, t.search]), /* @__PURE__ */ (0, U.jsx)("div", {
		className: "min-h-screen bg-slate-50 flex flex-col items-center justify-center",
		children: /* @__PURE__ */ (0, U.jsx)("span", {
			className: "text-lg font-semibold text-slate-600",
			children: "Completing login..."
		})
	});
}
//#endregion
//#region node_modules/@radix-ui/react-visually-hidden/dist/index.mjs
var ut = Object.freeze({
	position: "absolute",
	border: 0,
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	wordWrap: "normal"
}), dt = "VisuallyHidden", ft = H.forwardRef((e, t) => /* @__PURE__ */ (0, U.jsx)(j.span, {
	...e,
	ref: t,
	style: {
		...ut,
		...e.style
	}
}));
ft.displayName = dt;
//#endregion
//#region node_modules/@radix-ui/react-collection/dist/index.mjs
function pt(e) {
	let t = e + "CollectionProvider", [n, r] = B(t), [i, a] = n(t, {
		collectionRef: { current: null },
		itemMap: /* @__PURE__ */ new Map()
	}), o = (e) => {
		let { scope: t, children: n } = e, r = H.useRef(null), a = H.useRef(/* @__PURE__ */ new Map()).current;
		return /* @__PURE__ */ (0, U.jsx)(i, {
			scope: t,
			itemMap: a,
			collectionRef: r,
			children: n
		});
	};
	o.displayName = t;
	let s = e + "CollectionSlot", c = _(s), l = H.forwardRef((e, t) => {
		let { scope: n, children: r } = e;
		return /* @__PURE__ */ (0, U.jsx)(c, {
			ref: S(t, a(s, n).collectionRef),
			children: r
		});
	});
	l.displayName = s;
	let u = e + "CollectionItemSlot", d = "data-radix-collection-item", f = _(u), p = H.forwardRef((e, t) => {
		let { scope: n, children: r, ...i } = e, o = H.useRef(null), s = S(t, o), c = a(u, n);
		return H.useEffect(() => (c.itemMap.set(o, {
			ref: o,
			...i
		}), () => void c.itemMap.delete(o))), /* @__PURE__ */ (0, U.jsx)(f, {
			[d]: "",
			ref: s,
			children: r
		});
	});
	p.displayName = u;
	function m(t) {
		let n = a(e + "CollectionConsumer", t);
		return H.useCallback(() => {
			let e = n.collectionRef.current;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(`[${d}]`));
			return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current));
		}, [n.collectionRef, n.itemMap]);
	}
	return [
		{
			Provider: o,
			Slot: l,
			ItemSlot: p
		},
		m,
		r
	];
}
//#endregion
//#region node_modules/@radix-ui/react-direction/dist/index.mjs
var mt = H.createContext(void 0);
function ht(e) {
	let t = H.useContext(mt);
	return e || t || "ltr";
}
//#endregion
//#region node_modules/use-sync-external-store/cjs/use-sync-external-store-shim.production.js
var gt = /* @__PURE__ */ v(((t) => {
	var n = e();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var i = typeof Object.is == "function" ? Object.is : r, a = n.useState, o = n.useEffect, s = n.useLayoutEffect, c = n.useDebugValue;
	function l(e, t) {
		var n = t(), r = a({ inst: {
			value: n,
			getSnapshot: t
		} }), i = r[0].inst, l = r[1];
		return s(function() {
			i.value = n, i.getSnapshot = t, u(i) && l({ inst: i });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(i) && l({ inst: i }), e(function() {
				u(i) && l({ inst: i });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !i(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	t.useSyncExternalStore = n.useSyncExternalStore === void 0 ? f : n.useSyncExternalStore;
})), _t = (/* @__PURE__ */ v(((e, t) => {
	t.exports = gt();
})))();
function vt() {
	return (0, _t.useSyncExternalStore)(yt, () => !0, () => !1);
}
function yt() {
	return () => {};
}
//#endregion
//#region node_modules/@radix-ui/react-avatar/dist/index.mjs
var bt = "Avatar", [xt, St] = B(bt), [Ct, wt] = xt(bt), Tt = H.forwardRef((e, t) => {
	let { __scopeAvatar: n, ...r } = e, [i, a] = H.useState("idle");
	return /* @__PURE__ */ (0, U.jsx)(Ct, {
		scope: n,
		imageLoadingStatus: i,
		onImageLoadingStatusChange: a,
		children: /* @__PURE__ */ (0, U.jsx)(j.span, {
			...r,
			ref: t
		})
	});
});
Tt.displayName = bt;
var Et = "AvatarImage", Dt = H.forwardRef((e, t) => {
	let { __scopeAvatar: n, src: r, onLoadingStatusChange: i = () => {}, ...a } = e, o = wt(Et, n), s = jt(r, a), c = fe((e) => {
		i(e), o.onImageLoadingStatusChange(e);
	});
	return ce(() => {
		s !== "idle" && c(s);
	}, [s, c]), s === "loaded" ? /* @__PURE__ */ (0, U.jsx)(j.img, {
		...a,
		ref: t,
		src: r
	}) : null;
});
Dt.displayName = Et;
var Ot = "AvatarFallback", kt = H.forwardRef((e, t) => {
	let { __scopeAvatar: n, delayMs: r, ...i } = e, a = wt(Ot, n), [o, s] = H.useState(r === void 0);
	return H.useEffect(() => {
		if (r !== void 0) {
			let e = window.setTimeout(() => s(!0), r);
			return () => window.clearTimeout(e);
		}
	}, [r]), o && a.imageLoadingStatus !== "loaded" ? /* @__PURE__ */ (0, U.jsx)(j.span, {
		...i,
		ref: t
	}) : null;
});
kt.displayName = Ot;
function At(e, t) {
	return e ? t ? (e.src !== t && (e.src = t), e.complete && e.naturalWidth > 0 ? "loaded" : "loading") : "error" : "idle";
}
function jt(e, { referrerPolicy: t, crossOrigin: n }) {
	let r = vt(), i = H.useRef(null), a = r ? (i.current ||= new window.Image(), i.current) : null, [o, s] = H.useState(() => At(a, e));
	return ce(() => {
		s(At(a, e));
	}, [a, e]), ce(() => {
		let e = (e) => () => {
			s(e);
		};
		if (!a) return;
		let r = e("loaded"), i = e("error");
		return a.addEventListener("load", r), a.addEventListener("error", i), t && (a.referrerPolicy = t), typeof n == "string" && (a.crossOrigin = n), () => {
			a.removeEventListener("load", r), a.removeEventListener("error", i);
		};
	}, [
		a,
		n,
		t
	]), o;
}
var Mt = Tt, Nt = Dt, Pt = kt;
//#endregion
//#region node_modules/@radix-ui/react-use-previous/dist/index.mjs
function Ft(e) {
	let t = H.useRef({
		value: e,
		previous: e
	});
	return H.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
//#endregion
//#region node_modules/@radix-ui/react-use-size/dist/index.mjs
function It(e) {
	let [t, n] = H.useState(void 0);
	return ce(() => {
		if (e) {
			n({
				width: e.offsetWidth,
				height: e.offsetHeight
			});
			let t = new ResizeObserver((t) => {
				if (!Array.isArray(t) || !t.length) return;
				let r = t[0], i, a;
				if ("borderBoxSize" in r) {
					let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = e.offsetWidth, a = e.offsetHeight;
				n({
					width: i,
					height: a
				});
			});
			return t.observe(e, { box: "border-box" }), () => t.unobserve(e);
		} else n(void 0);
	}, [e]), t;
}
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var Lt = [
	"top",
	"right",
	"bottom",
	"left"
], Rt = Math.min, zt = Math.max, Bt = Math.round, Vt = Math.floor, Ht = (e) => ({
	x: e,
	y: e
}), Ut = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function Wt(e, t, n) {
	return zt(e, Rt(t, n));
}
function Gt(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function Kt(e) {
	return e.split("-")[0];
}
function qt(e) {
	return e.split("-")[1];
}
function Jt(e) {
	return e === "x" ? "y" : "x";
}
function Yt(e) {
	return e === "y" ? "height" : "width";
}
function Xt(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function Zt(e) {
	return Jt(Xt(e));
}
function Qt(e, t, n) {
	n === void 0 && (n = !1);
	let r = qt(e), i = Zt(e), a = Yt(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = cn(o)), [o, cn(o)];
}
function $t(e) {
	let t = cn(e);
	return [
		en(e),
		t,
		en(t)
	];
}
function en(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var tn = ["left", "right"], nn = ["right", "left"], rn = ["top", "bottom"], an = ["bottom", "top"];
function on(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? nn : tn : t ? tn : nn;
		case "left":
		case "right": return t ? rn : an;
		default: return [];
	}
}
function sn(e, t, n, r) {
	let i = qt(e), a = on(Kt(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(en)))), a;
}
function cn(e) {
	let t = Kt(e);
	return Ut[t] + e.slice(t.length);
}
function ln(e) {
	return {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...e
	};
}
function un(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : ln(e);
}
function dn(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function fn(e, t, n) {
	let { reference: r, floating: i } = e, a = Xt(t), o = Zt(t), s = Yt(o), c = Kt(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	switch (qt(t)) {
		case "start":
			p[o] -= f * (n && l ? -1 : 1);
			break;
		case "end":
			p[o] += f * (n && l ? -1 : 1);
			break;
	}
	return p;
}
async function pn(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = Gt(t, e), p = un(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = dn(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = dn(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var mn = 50, hn = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: pn
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = fn(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < mn && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = fn(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, gn = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = Gt(e, t) || {};
		if (l == null) return {};
		let d = un(u), f = {
			x: n,
			y: r
		}, p = Zt(i), m = Yt(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = Rt(d[_], T), D = Rt(d[v], T), O = E, k = C - h[m] - D, A = C / 2 - h[m] / 2 + w, j = Wt(O, A, k), M = !c.arrow && qt(i) != null && A !== j && a.reference[m] / 2 - (A < O ? E : D) - h[m] / 2 < 0, ee = M ? A < O ? A - O : A - k : 0;
		return {
			[p]: f[p] + ee,
			data: {
				[p]: j,
				centerOffset: A - j - ee,
				...M && { alignmentOffset: ee }
			},
			reset: M
		};
	}
}), _n = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = Gt(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = Kt(r), _ = Xt(o), v = Kt(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [cn(o)] : $t(o)), x = p !== "none";
			!d && x && b.push(...sn(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = Qt(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== Xt(t)) || T.every((e) => Xt(e.placement) === _ ? e.overflows[0] > 0 : !0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = Xt(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function vn(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function yn(e) {
	return Lt.some((t) => e[t] >= 0);
}
var bn = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = Gt(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = vn(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: yn(e)
					} };
				}
				case "escaped": {
					let e = vn(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: yn(e)
					} };
				}
				default: return {};
			}
		}
	};
}, xn = /*#__PURE__*/ new Set(["left", "top"]);
async function Sn(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = Kt(n), s = qt(n), c = Xt(n) === "y", l = xn.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = Gt(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Cn = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Sn(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, wn = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = Gt(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = Xt(Kt(i)), p = Jt(f), m = u[p], h = u[f];
			if (o) {
				let e = p === "y" ? "top" : "left", t = p === "y" ? "bottom" : "right", n = m + d[e], r = m - d[t];
				m = Wt(n, m, r);
			}
			if (s) {
				let e = f === "y" ? "top" : "left", t = f === "y" ? "bottom" : "right", n = h + d[e], r = h - d[t];
				h = Wt(n, h, r);
			}
			let g = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				...g,
				data: {
					x: g.x - n,
					y: g.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, Tn = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = Gt(e, t), u = {
				x: n,
				y: r
			}, d = Xt(i), f = Jt(d), p = u[f], m = u[d], h = Gt(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: 0,
				crossAxis: 0,
				...h
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = xn.has(Kt(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, En = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			var n, r;
			let { placement: i, rects: a, platform: o, elements: s } = t, { apply: c = () => {}, ...l } = Gt(e, t), u = await o.detectOverflow(t, l), d = Kt(i), f = qt(i), p = Xt(i) === "y", { width: m, height: h } = a.floating, g, _;
			d === "top" || d === "bottom" ? (g = d, _ = f === (await (o.isRTL == null ? void 0 : o.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (_ = d, g = f === "end" ? "top" : "bottom");
			let v = h - u.top - u.bottom, y = m - u.left - u.right, b = Rt(h - u[g], v), x = Rt(m - u[_], y), S = !t.middlewareData.shift, C = b, w = x;
			if ((n = t.middlewareData.shift) != null && n.enabled.x && (w = y), (r = t.middlewareData.shift) != null && r.enabled.y && (C = v), S && !f) {
				let e = zt(u.left, 0), t = zt(u.right, 0), n = zt(u.top, 0), r = zt(u.bottom, 0);
				p ? w = m - 2 * (e !== 0 || t !== 0 ? e + t : zt(u.left, u.right)) : C = h - 2 * (n !== 0 || r !== 0 ? n + r : zt(u.top, u.bottom));
			}
			await c({
				...t,
				availableWidth: w,
				availableHeight: C
			});
			let T = await o.getDimensions(s.floating);
			return m !== T.width || h !== T.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Dn() {
	return typeof window < "u";
}
function On(e) {
	return jn(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function kn(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function An(e) {
	return ((jn(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function jn(e) {
	return Dn() ? e instanceof Node || e instanceof kn(e).Node : !1;
}
function Mn(e) {
	return Dn() ? e instanceof Element || e instanceof kn(e).Element : !1;
}
function Nn(e) {
	return Dn() ? e instanceof HTMLElement || e instanceof kn(e).HTMLElement : !1;
}
function Pn(e) {
	return !Dn() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof kn(e).ShadowRoot;
}
function Fn(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = Kn(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function In(e) {
	return /^(table|td|th)$/.test(On(e));
}
function Ln(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var Rn = /transform|translate|scale|rotate|perspective|filter/, zn = /paint|layout|strict|content/, Bn = (e) => !!e && e !== "none", Vn;
function Hn(e) {
	let t = Mn(e) ? Kn(e) : e;
	return Bn(t.transform) || Bn(t.translate) || Bn(t.scale) || Bn(t.rotate) || Bn(t.perspective) || !Wn() && (Bn(t.backdropFilter) || Bn(t.filter)) || Rn.test(t.willChange || "") || zn.test(t.contain || "");
}
function Un(e) {
	let t = Jn(e);
	for (; Nn(t) && !Gn(t);) {
		if (Hn(t)) return t;
		if (Ln(t)) return null;
		t = Jn(t);
	}
	return null;
}
function Wn() {
	return Vn ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), Vn;
}
function Gn(e) {
	return /^(html|body|#document)$/.test(On(e));
}
function Kn(e) {
	return kn(e).getComputedStyle(e);
}
function qn(e) {
	return Mn(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function Jn(e) {
	if (On(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || Pn(e) && e.host || An(e);
	return Pn(t) ? t.host : t;
}
function Yn(e) {
	let t = Jn(e);
	return Gn(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Nn(t) && Fn(t) ? t : Yn(t);
}
function Xn(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = Yn(e), i = r === e.ownerDocument?.body, a = kn(r);
	if (i) {
		let e = Zn(a);
		return t.concat(a, a.visualViewport || [], Fn(r) ? r : [], e && n ? Xn(e) : []);
	} else return t.concat(r, Xn(r, [], n));
}
function Zn(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function Qn(e) {
	let t = Kn(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = Nn(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = Bt(n) !== a || Bt(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function $n(e) {
	return Mn(e) ? e : e.contextElement;
}
function er(e) {
	let t = $n(e);
	if (!Nn(t)) return Ht(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = Qn(t), o = (a ? Bt(n.width) : n.width) / r, s = (a ? Bt(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var tr = /*#__PURE__*/ Ht(0);
function nr(e) {
	let t = kn(e);
	return !Wn() || !t.visualViewport ? tr : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function rr(e, t, n) {
	return t === void 0 && (t = !1), !n || t && n !== kn(e) ? !1 : t;
}
function ir(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = $n(e), o = Ht(1);
	t && (r ? Mn(r) && (o = er(r)) : o = er(e));
	let s = rr(a, n, r) ? nr(a) : Ht(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a) {
		let e = kn(a), t = r && Mn(r) ? kn(r) : r, n = e, i = Zn(n);
		for (; i && r && t !== n;) {
			let e = er(i), t = i.getBoundingClientRect(), r = Kn(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = kn(i), i = Zn(n);
		}
	}
	return dn({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function ar(e, t) {
	let n = qn(e).scrollLeft;
	return t ? t.left + n : ir(An(e)).left + n;
}
function or(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - ar(e, n),
		y: n.top + t.scrollTop
	};
}
function sr(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = An(r), s = t ? Ln(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = Ht(1), u = Ht(0), d = Nn(r);
	if ((d || !d && !a) && ((On(r) !== "body" || Fn(o)) && (c = qn(r)), d)) {
		let e = ir(r);
		l = er(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? or(o, c) : Ht(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function cr(e) {
	return Array.from(e.getClientRects());
}
function lr(e) {
	let t = An(e), n = qn(e), r = e.ownerDocument.body, i = zt(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth), a = zt(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight), o = -n.scrollLeft + ar(e), s = -n.scrollTop;
	return Kn(r).direction === "rtl" && (o += zt(t.clientWidth, r.clientWidth) - i), {
		width: i,
		height: a,
		x: o,
		y: s
	};
}
var ur = 25;
function dr(e, t) {
	let n = kn(e), r = An(e), i = n.visualViewport, a = r.clientWidth, o = r.clientHeight, s = 0, c = 0;
	if (i) {
		a = i.width, o = i.height;
		let e = Wn();
		(!e || e && t === "fixed") && (s = i.offsetLeft, c = i.offsetTop);
	}
	let l = ar(r);
	if (l <= 0) {
		let e = r.ownerDocument, t = e.body, n = getComputedStyle(t), i = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, o = Math.abs(r.clientWidth - t.clientWidth - i);
		o <= ur && (a -= o);
	} else l <= ur && (a += l);
	return {
		width: a,
		height: o,
		x: s,
		y: c
	};
}
function fr(e, t) {
	let n = ir(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = Nn(e) ? er(e) : Ht(1);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function pr(e, t, n) {
	let r;
	if (t === "viewport") r = dr(e, n);
	else if (t === "document") r = lr(An(e));
	else if (Mn(t)) r = fr(t, n);
	else {
		let n = nr(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return dn(r);
}
function mr(e, t) {
	let n = Jn(e);
	return n === t || !Mn(n) || Gn(n) ? !1 : Kn(n).position === "fixed" || mr(n, t);
}
function hr(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = Xn(e, [], !1).filter((e) => Mn(e) && On(e) !== "body"), i = null, a = Kn(e).position === "fixed", o = a ? Jn(e) : e;
	for (; Mn(o) && !Gn(o);) {
		let t = Kn(o), n = Hn(o);
		!n && t.position === "fixed" && (i = null), (a ? !n && !i : !n && t.position === "static" && i && (i.position === "absolute" || i.position === "fixed") || Fn(o) && !n && mr(e, o)) ? r = r.filter((e) => e !== o) : i = t, o = Jn(o);
	}
	return t.set(e, r), r;
}
function gr(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? Ln(t) ? [] : hr(t, this._c) : [].concat(n), r], o = pr(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = pr(t, a[e], i);
		s = zt(n.top, s), c = Rt(n.right, c), l = Rt(n.bottom, l), u = zt(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function _r(e) {
	let { width: t, height: n } = Qn(e);
	return {
		width: t,
		height: n
	};
}
function vr(e, t, n) {
	let r = Nn(t), i = An(t), a = n === "fixed", o = ir(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = Ht(0);
	function l() {
		c.x = ar(i);
	}
	if (r || !r && !a) if ((On(t) !== "body" || Fn(i)) && (s = qn(t)), r) {
		let e = ir(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	} else i && l();
	a && !r && i && l();
	let u = i && !r && !a ? or(i, s) : Ht(0);
	return {
		x: o.left + s.scrollLeft - c.x - u.x,
		y: o.top + s.scrollTop - c.y - u.y,
		width: o.width,
		height: o.height
	};
}
function yr(e) {
	return Kn(e).position === "static";
}
function br(e, t) {
	if (!Nn(e) || Kn(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return An(e) === n && (n = n.ownerDocument.body), n;
}
function xr(e, t) {
	let n = kn(e);
	if (Ln(e)) return n;
	if (!Nn(e)) {
		let t = Jn(e);
		for (; t && !Gn(t);) {
			if (Mn(t) && !yr(t)) return t;
			t = Jn(t);
		}
		return n;
	}
	let r = br(e, t);
	for (; r && In(r) && yr(r);) r = br(r, t);
	return r && Gn(r) && yr(r) && !Hn(r) ? n : r || Un(e) || n;
}
var Sr = async function(e) {
	let t = this.getOffsetParent || xr, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: vr(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Cr(e) {
	return Kn(e).direction === "rtl";
}
var wr = {
	convertOffsetParentRelativeRectToViewportRelativeRect: sr,
	getDocumentElement: An,
	getClippingRect: gr,
	getOffsetParent: xr,
	getElementRects: Sr,
	getClientRects: cr,
	getDimensions: _r,
	getScale: er,
	isElement: Mn,
	isRTL: Cr
};
function Tr(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Er(e, t) {
	let n = null, r, i = An(e);
	function a() {
		var e;
		clearTimeout(r), (e = n) == null || e.disconnect(), n = null;
	}
	function o(s, c) {
		s === void 0 && (s = !1), c === void 0 && (c = 1), a();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (s || t(), !f || !p) return;
		let m = Vt(d), h = Vt(i.clientWidth - (u + f)), g = Vt(i.clientHeight - (d + p)), _ = Vt(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: zt(0, Rt(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (n !== c) {
				if (!y) return o();
				n ? o(!1, n) : r = setTimeout(() => {
					o(!1, 1e-7);
				}, 1e3);
			}
			n === 1 && !Tr(l, e.getBoundingClientRect()) && o(), y = !1;
		}
		try {
			n = new IntersectionObserver(b, {
				...v,
				root: i.ownerDocument
			});
		} catch {
			n = new IntersectionObserver(b, v);
		}
		n.observe(e);
	}
	return o(!0), a;
}
function Dr(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = $n(e), u = i || a ? [...l ? Xn(l) : [], ...t ? Xn(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n, { passive: !0 }), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Er(l, n) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? ir(e) : null;
	c && g();
	function g() {
		let t = ir(e);
		h && !Tr(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Or = Cn, kr = wn, Ar = _n, jr = En, Mr = bn, Nr = gn, Pr = Tn, Fr = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = {
		platform: wr,
		...n
	}, a = {
		...i.platform,
		_c: r
	};
	return hn(e, t, {
		...i,
		platform: a
	});
}, Ir = /* @__PURE__ */ a(ae(), 1), Lr = typeof document < "u" ? H.useLayoutEffect : function() {};
function Rr(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!Rr(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !Rr(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function zr(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function Br(e, t) {
	let n = zr(e);
	return Math.round(t * n) / n;
}
function Vr(e) {
	let t = H.useRef(e);
	return Lr(() => {
		t.current = e;
	}), t;
}
function Hr(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: i, elements: { reference: a, floating: o } = {}, transform: s = !0, whileElementsMounted: c, open: l } = e, [u, d] = H.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [f, p] = H.useState(r);
	Rr(f, r) || p(r);
	let [m, h] = H.useState(null), [g, _] = H.useState(null), v = H.useCallback((e) => {
		e !== S.current && (S.current = e, h(e));
	}, []), y = H.useCallback((e) => {
		e !== C.current && (C.current = e, _(e));
	}, []), b = a || m, x = o || g, S = H.useRef(null), C = H.useRef(null), w = H.useRef(u), T = c != null, E = Vr(c), D = Vr(i), O = Vr(l), k = H.useCallback(() => {
		if (!S.current || !C.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: f
		};
		D.current && (e.platform = D.current), Fr(S.current, C.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: O.current !== !1
			};
			A.current && !Rr(w.current, t) && (w.current = t, Ir.flushSync(() => {
				d(t);
			}));
		});
	}, [
		f,
		t,
		n,
		D,
		O
	]);
	Lr(() => {
		l === !1 && w.current.isPositioned && (w.current.isPositioned = !1, d((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [l]);
	let A = H.useRef(!1);
	Lr(() => (A.current = !0, () => {
		A.current = !1;
	}), []), Lr(() => {
		if (b && (S.current = b), x && (C.current = x), b && x) {
			if (E.current) return E.current(b, x, k);
			k();
		}
	}, [
		b,
		x,
		k,
		E,
		T
	]);
	let j = H.useMemo(() => ({
		reference: S,
		floating: C,
		setReference: v,
		setFloating: y
	}), [v, y]), M = H.useMemo(() => ({
		reference: b,
		floating: x
	}), [b, x]), ee = H.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!M.floating) return e;
		let t = Br(M.floating, u.x), r = Br(M.floating, u.y);
		return s ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...zr(M.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		s,
		M.floating,
		u.x,
		u.y
	]);
	return H.useMemo(() => ({
		...u,
		update: k,
		refs: j,
		elements: M,
		floatingStyles: ee
	}), [
		u,
		k,
		j,
		M,
		ee
	]);
}
var Ur = (e) => {
	function t(e) {
		return {}.hasOwnProperty.call(e, "current");
	}
	return {
		name: "arrow",
		options: e,
		fn(n) {
			let { element: r, padding: i } = typeof e == "function" ? e(n) : e;
			return r && t(r) ? r.current == null ? {} : Nr({
				element: r.current,
				padding: i
			}).fn(n) : r ? Nr({
				element: r,
				padding: i
			}).fn(n) : {};
		}
	};
}, Wr = (e, t) => {
	let n = Or(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Gr = (e, t) => {
	let n = kr(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Kr = (e, t) => ({
	fn: Pr(e).fn,
	options: [e, t]
}), qr = (e, t) => {
	let n = Ar(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Jr = (e, t) => {
	let n = jr(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Yr = (e, t) => {
	let n = Mr(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Xr = (e, t) => {
	let n = Ur(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, Zr = "Arrow", Qr = H.forwardRef((e, t) => {
	let { children: n, width: r = 10, height: i = 5, ...a } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.svg, {
		...a,
		ref: t,
		width: r,
		height: i,
		viewBox: "0 0 30 10",
		preserveAspectRatio: "none",
		children: e.asChild ? n : /* @__PURE__ */ (0, U.jsx)("polygon", { points: "0,0 30,0 15,10" })
	});
});
Qr.displayName = Zr;
var $r = Qr, ei = "Popper", [ti, ni] = B(ei), [ri, ii] = ti(ei), ai = (e) => {
	let { __scopePopper: t, children: n } = e, [r, i] = H.useState(null);
	return /* @__PURE__ */ (0, U.jsx)(ri, {
		scope: t,
		anchor: r,
		onAnchorChange: i,
		children: n
	});
};
ai.displayName = ei;
var oi = "PopperAnchor", si = H.forwardRef((e, t) => {
	let { __scopePopper: n, virtualRef: r, ...i } = e, a = ii(oi, n), o = H.useRef(null), s = S(t, o), c = H.useRef(null);
	return H.useEffect(() => {
		let e = c.current;
		c.current = r?.current || o.current, e !== c.current && a.onAnchorChange(c.current);
	}), r ? null : /* @__PURE__ */ (0, U.jsx)(j.div, {
		...i,
		ref: s
	});
});
si.displayName = oi;
var ci = "PopperContent", [li, ui] = ti(ci), di = H.forwardRef((e, t) => {
	let { __scopePopper: n, side: r = "bottom", sideOffset: i = 0, align: a = "center", alignOffset: o = 0, arrowPadding: s = 0, avoidCollisions: c = !0, collisionBoundary: l = [], collisionPadding: u = 0, sticky: d = "partial", hideWhenDetached: f = !1, updatePositionStrategy: p = "optimized", onPlaced: m, ...h } = e, g = ii(ci, n), [_, v] = H.useState(null), y = S(t, (e) => v(e)), [b, x] = H.useState(null), C = It(b), w = C?.width ?? 0, T = C?.height ?? 0, E = r + (a === "center" ? "" : "-" + a), D = typeof u == "number" ? u : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...u
	}, O = Array.isArray(l) ? l : [l], k = O.length > 0, A = {
		padding: D,
		boundary: O.filter(hi),
		altBoundary: k
	}, { refs: M, floatingStyles: ee, placement: N, isPositioned: P, middlewareData: F } = Hr({
		strategy: "fixed",
		placement: E,
		whileElementsMounted: (...e) => Dr(...e, { animationFrame: p === "always" }),
		elements: { reference: g.anchor },
		middleware: [
			Wr({
				mainAxis: i + T,
				alignmentAxis: o
			}),
			c && Gr({
				mainAxis: !0,
				crossAxis: !1,
				limiter: d === "partial" ? Kr() : void 0,
				...A
			}),
			c && qr({ ...A }),
			Jr({
				...A,
				apply: ({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--radix-popper-available-width", `${n}px`), o.setProperty("--radix-popper-available-height", `${r}px`), o.setProperty("--radix-popper-anchor-width", `${i}px`), o.setProperty("--radix-popper-anchor-height", `${a}px`);
				}
			}),
			b && Xr({
				element: b,
				padding: s
			}),
			gi({
				arrowWidth: w,
				arrowHeight: T
			}),
			f && Yr({
				strategy: "referenceHidden",
				...A
			})
		]
	}), [I, te] = _i(N), L = fe(m);
	ce(() => {
		P && L?.();
	}, [P, L]);
	let R = F.arrow?.x, z = F.arrow?.y, B = F.arrow?.centerOffset !== 0, [ne, re] = H.useState();
	return ce(() => {
		_ && re(window.getComputedStyle(_).zIndex);
	}, [_]), /* @__PURE__ */ (0, U.jsx)("div", {
		ref: M.setFloating,
		"data-radix-popper-content-wrapper": "",
		style: {
			...ee,
			transform: P ? ee.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: ne,
			"--radix-popper-transform-origin": [F.transformOrigin?.x, F.transformOrigin?.y].join(" "),
			...F.hide?.referenceHidden && {
				visibility: "hidden",
				pointerEvents: "none"
			}
		},
		dir: e.dir,
		children: /* @__PURE__ */ (0, U.jsx)(li, {
			scope: n,
			placedSide: I,
			onArrowChange: x,
			arrowX: R,
			arrowY: z,
			shouldHideArrow: B,
			children: /* @__PURE__ */ (0, U.jsx)(j.div, {
				"data-side": I,
				"data-align": te,
				...h,
				ref: y,
				style: {
					...h.style,
					animation: P ? void 0 : "none"
				}
			})
		})
	});
});
di.displayName = ci;
var fi = "PopperArrow", pi = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, mi = H.forwardRef(function(e, t) {
	let { __scopePopper: n, ...r } = e, i = ui(fi, n), a = pi[i.placedSide];
	return /* @__PURE__ */ (0, U.jsx)("span", {
		ref: i.onArrowChange,
		style: {
			position: "absolute",
			left: i.arrowX,
			top: i.arrowY,
			[a]: 0,
			transformOrigin: {
				top: "",
				right: "0 0",
				bottom: "center 0",
				left: "100% 0"
			}[i.placedSide],
			transform: {
				top: "translateY(100%)",
				right: "translateY(50%) rotate(90deg) translateX(-50%)",
				bottom: "rotate(180deg)",
				left: "translateY(50%) rotate(-90deg) translateX(50%)"
			}[i.placedSide],
			visibility: i.shouldHideArrow ? "hidden" : void 0
		},
		children: /* @__PURE__ */ (0, U.jsx)($r, {
			...r,
			ref: t,
			style: {
				...r.style,
				display: "block"
			}
		})
	});
});
mi.displayName = fi;
function hi(e) {
	return e !== null;
}
var gi = (e) => ({
	name: "transformOrigin",
	options: e,
	fn(t) {
		let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = _i(n), u = {
			start: "0%",
			center: "50%",
			end: "100%"
		}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
		return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
			x: p,
			y: m
		} };
	}
});
function _i(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
var vi = ai, yi = si, bi = di, xi = mi, Si = "rovingFocusGroup.onEntryFocus", Ci = {
	bubbles: !1,
	cancelable: !0
}, wi = "RovingFocusGroup", [Ti, Ei, Di] = pt(wi), [Oi, ki] = B(wi, [Di]), [W, Ai] = Oi(wi), ji = H.forwardRef((e, t) => /* @__PURE__ */ (0, U.jsx)(Ti.Provider, {
	scope: e.__scopeRovingFocusGroup,
	children: /* @__PURE__ */ (0, U.jsx)(Ti.Slot, {
		scope: e.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ (0, U.jsx)(Mi, {
			...e,
			ref: t
		})
	})
}));
ji.displayName = wi;
var Mi = H.forwardRef((e, t) => {
	let { __scopeRovingFocusGroup: n, orientation: r, loop: i = !1, dir: a, currentTabStopId: o, defaultCurrentTabStopId: s, onCurrentTabStopIdChange: c, onEntryFocus: l, preventScrollOnEntryFocus: u = !1, ...d } = e, f = H.useRef(null), p = S(t, f), m = ht(a), [h, g] = Ee({
		prop: o,
		defaultProp: s ?? null,
		onChange: c,
		caller: wi
	}), [_, v] = H.useState(!1), y = fe(l), b = Ei(n), x = H.useRef(!1), [C, w] = H.useState(0);
	return H.useEffect(() => {
		let e = f.current;
		if (e) return e.addEventListener(Si, y), () => e.removeEventListener(Si, y);
	}, [y]), /* @__PURE__ */ (0, U.jsx)(W, {
		scope: n,
		orientation: r,
		dir: m,
		loop: i,
		currentTabStopId: h,
		onItemFocus: H.useCallback((e) => g(e), [g]),
		onItemShiftTab: H.useCallback(() => v(!0), []),
		onFocusableItemAdd: H.useCallback(() => w((e) => e + 1), []),
		onFocusableItemRemove: H.useCallback(() => w((e) => e - 1), []),
		children: /* @__PURE__ */ (0, U.jsx)(j.div, {
			tabIndex: _ || C === 0 ? -1 : 0,
			"data-orientation": r,
			...d,
			ref: p,
			style: {
				outline: "none",
				...e.style
			},
			onMouseDown: V(e.onMouseDown, () => {
				x.current = !0;
			}),
			onFocus: V(e.onFocus, (e) => {
				let t = !x.current;
				if (e.target === e.currentTarget && t && !_) {
					let t = new CustomEvent(Si, Ci);
					if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
						let e = b().filter((e) => e.focusable);
						Ri([
							e.find((e) => e.active),
							e.find((e) => e.id === h),
							...e
						].filter(Boolean).map((e) => e.ref.current), u);
					}
				}
				x.current = !1;
			}),
			onBlur: V(e.onBlur, () => v(!1))
		})
	});
}), Ni = "RovingFocusGroupItem", Pi = H.forwardRef((e, t) => {
	let { __scopeRovingFocusGroup: n, focusable: r = !0, active: i = !1, tabStopId: a, children: o, ...s } = e, c = oe(), l = a || c, u = Ai(Ni, n), d = u.currentTabStopId === l, f = Ei(n), { onFocusableItemAdd: p, onFocusableItemRemove: m, currentTabStopId: h } = u;
	return H.useEffect(() => {
		if (r) return p(), () => m();
	}, [
		r,
		p,
		m
	]), /* @__PURE__ */ (0, U.jsx)(Ti.ItemSlot, {
		scope: n,
		id: l,
		focusable: r,
		active: i,
		children: /* @__PURE__ */ (0, U.jsx)(j.span, {
			tabIndex: d ? 0 : -1,
			"data-orientation": u.orientation,
			...s,
			ref: t,
			onMouseDown: V(e.onMouseDown, (e) => {
				r ? u.onItemFocus(l) : e.preventDefault();
			}),
			onFocus: V(e.onFocus, () => u.onItemFocus(l)),
			onKeyDown: V(e.onKeyDown, (e) => {
				if (e.key === "Tab" && e.shiftKey) {
					u.onItemShiftTab();
					return;
				}
				if (e.target !== e.currentTarget) return;
				let t = Li(e, u.orientation, u.dir);
				if (t !== void 0) {
					if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
					e.preventDefault();
					let n = f().filter((e) => e.focusable).map((e) => e.ref.current);
					if (t === "last") n.reverse();
					else if (t === "prev" || t === "next") {
						t === "prev" && n.reverse();
						let r = n.indexOf(e.currentTarget);
						n = u.loop ? zi(n, r + 1) : n.slice(r + 1);
					}
					setTimeout(() => Ri(n));
				}
			}),
			children: typeof o == "function" ? o({
				isCurrentTabStop: d,
				hasTabStop: h != null
			}) : o
		})
	});
});
Pi.displayName = Ni;
var Fi = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function Ii(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
function Li(e, t, n) {
	let r = Ii(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return Fi[r];
}
function Ri(e, t = !1) {
	let n = document.activeElement;
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
function zi(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var Bi = ji, Vi = Pi, Hi = ["Enter", " "], Ui = [
	"ArrowDown",
	"PageUp",
	"Home"
], Wi = [
	"ArrowUp",
	"PageDown",
	"End"
], Gi = [...Ui, ...Wi], Ki = {
	ltr: [...Hi, "ArrowRight"],
	rtl: [...Hi, "ArrowLeft"]
}, qi = {
	ltr: ["ArrowLeft"],
	rtl: ["ArrowRight"]
}, Ji = "Menu", [Yi, Xi, Zi] = pt(Ji), [Qi, $i] = B(Ji, [
	Zi,
	ni,
	ki
]), ea = ni(), ta = ki(), [na, ra] = Qi(Ji), [ia, aa] = Qi(Ji), oa = (e) => {
	let { __scopeMenu: t, open: n = !1, children: r, dir: i, onOpenChange: a, modal: o = !0 } = e, s = ea(t), [c, l] = H.useState(null), u = H.useRef(!1), d = fe(a), f = ht(i);
	return H.useEffect(() => {
		let e = () => {
			u.current = !0, document.addEventListener("pointerdown", t, {
				capture: !0,
				once: !0
			}), document.addEventListener("pointermove", t, {
				capture: !0,
				once: !0
			});
		}, t = () => u.current = !1;
		return document.addEventListener("keydown", e, { capture: !0 }), () => {
			document.removeEventListener("keydown", e, { capture: !0 }), document.removeEventListener("pointerdown", t, { capture: !0 }), document.removeEventListener("pointermove", t, { capture: !0 });
		};
	}, []), /* @__PURE__ */ (0, U.jsx)(vi, {
		...s,
		children: /* @__PURE__ */ (0, U.jsx)(na, {
			scope: t,
			open: n,
			onOpenChange: d,
			content: c,
			onContentChange: l,
			children: /* @__PURE__ */ (0, U.jsx)(ia, {
				scope: t,
				onClose: H.useCallback(() => d(!1), [d]),
				isUsingKeyboardRef: u,
				dir: f,
				modal: o,
				children: r
			})
		})
	});
};
oa.displayName = Ji;
var sa = "MenuAnchor", ca = H.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e, i = ea(n);
	return /* @__PURE__ */ (0, U.jsx)(yi, {
		...i,
		...r,
		ref: t
	});
});
ca.displayName = sa;
var la = "MenuPortal", [ua, da] = Qi(la, { forceMount: void 0 }), fa = (e) => {
	let { __scopeMenu: t, forceMount: n, children: r, container: i } = e, a = ra(la, t);
	return /* @__PURE__ */ (0, U.jsx)(ua, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, U.jsx)(we, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, U.jsx)(ye, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
};
fa.displayName = la;
var pa = "MenuContent", [ma, ha] = Qi(pa), ga = H.forwardRef((e, t) => {
	let n = da(pa, e.__scopeMenu), { forceMount: r = n.forceMount, ...i } = e, a = ra(pa, e.__scopeMenu), o = aa(pa, e.__scopeMenu);
	return /* @__PURE__ */ (0, U.jsx)(Yi.Provider, {
		scope: e.__scopeMenu,
		children: /* @__PURE__ */ (0, U.jsx)(we, {
			present: r || a.open,
			children: /* @__PURE__ */ (0, U.jsx)(Yi.Slot, {
				scope: e.__scopeMenu,
				children: o.modal ? /* @__PURE__ */ (0, U.jsx)(_a, {
					...i,
					ref: t
				}) : /* @__PURE__ */ (0, U.jsx)(va, {
					...i,
					ref: t
				})
			})
		})
	});
}), _a = H.forwardRef((e, t) => {
	let n = ra(pa, e.__scopeMenu), r = H.useRef(null), i = S(t, r);
	return H.useEffect(() => {
		let e = r.current;
		if (e) return Ce(e);
	}, []), /* @__PURE__ */ (0, U.jsx)(ba, {
		...e,
		ref: i,
		trapFocus: n.open,
		disableOutsidePointerEvents: n.open,
		disableOutsideScroll: !0,
		onFocusOutside: V(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 }),
		onDismiss: () => n.onOpenChange(!1)
	});
}), va = H.forwardRef((e, t) => {
	let n = ra(pa, e.__scopeMenu);
	return /* @__PURE__ */ (0, U.jsx)(ba, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		disableOutsideScroll: !1,
		onDismiss: () => n.onOpenChange(!1)
	});
}), ya = _("MenuContent.ScrollLock"), ba = H.forwardRef((e, t) => {
	let { __scopeMenu: n, loop: r = !1, trapFocus: i, onOpenAutoFocus: a, onCloseAutoFocus: o, disableOutsidePointerEvents: s, onEntryFocus: c, onEscapeKeyDown: l, onPointerDownOutside: u, onFocusOutside: d, onInteractOutside: f, onDismiss: p, disableOutsideScroll: m, ...h } = e, g = ra(pa, n), _ = aa(pa, n), v = ea(n), y = ta(n), b = Xi(n), [x, C] = H.useState(null), w = H.useRef(null), T = S(t, w, g.onContentChange), E = H.useRef(0), D = H.useRef(""), O = H.useRef(0), k = H.useRef(null), A = H.useRef("right"), j = H.useRef(0), M = m ? ue : H.Fragment, ee = m ? {
		as: ya,
		allowPinchZoom: !0
	} : void 0, N = (e) => {
		let t = D.current + e, n = b().filter((e) => !e.disabled), r = document.activeElement, i = n.find((e) => e.ref.current === r)?.textValue, a = io(n.map((e) => e.textValue), t, i), o = n.find((e) => e.textValue === a)?.ref.current;
		(function e(t) {
			D.current = t, window.clearTimeout(E.current), t !== "" && (E.current = window.setTimeout(() => e(""), 1e3));
		})(t), o && setTimeout(() => o.focus());
	};
	H.useEffect(() => () => window.clearTimeout(E.current), []), de();
	let P = H.useCallback((e) => A.current === k.current?.side && oo(e, k.current?.area), []);
	return /* @__PURE__ */ (0, U.jsx)(ma, {
		scope: n,
		searchRef: D,
		onItemEnter: H.useCallback((e) => {
			P(e) && e.preventDefault();
		}, [P]),
		onItemLeave: H.useCallback((e) => {
			P(e) || (w.current?.focus(), C(null));
		}, [P]),
		onTriggerLeave: H.useCallback((e) => {
			P(e) && e.preventDefault();
		}, [P]),
		pointerGraceTimerRef: O,
		onPointerGraceIntentChange: H.useCallback((e) => {
			k.current = e;
		}, []),
		children: /* @__PURE__ */ (0, U.jsx)(M, {
			...ee,
			children: /* @__PURE__ */ (0, U.jsx)(_e, {
				asChild: !0,
				trapped: i,
				onMountAutoFocus: V(a, (e) => {
					e.preventDefault(), w.current?.focus({ preventScroll: !0 });
				}),
				onUnmountAutoFocus: o,
				children: /* @__PURE__ */ (0, U.jsx)(pe, {
					asChild: !0,
					disableOutsidePointerEvents: s,
					onEscapeKeyDown: l,
					onPointerDownOutside: u,
					onFocusOutside: d,
					onInteractOutside: f,
					onDismiss: p,
					children: /* @__PURE__ */ (0, U.jsx)(Bi, {
						asChild: !0,
						...y,
						dir: _.dir,
						orientation: "vertical",
						loop: r,
						currentTabStopId: x,
						onCurrentTabStopIdChange: C,
						onEntryFocus: V(c, (e) => {
							_.isUsingKeyboardRef.current || e.preventDefault();
						}),
						preventScrollOnEntryFocus: !0,
						children: /* @__PURE__ */ (0, U.jsx)(bi, {
							role: "menu",
							"aria-orientation": "vertical",
							"data-state": $a(g.open),
							"data-radix-menu-content": "",
							dir: _.dir,
							...v,
							...h,
							ref: T,
							style: {
								outline: "none",
								...h.style
							},
							onKeyDown: V(h.onKeyDown, (e) => {
								let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget, n = e.ctrlKey || e.altKey || e.metaKey, r = e.key.length === 1;
								t && (e.key === "Tab" && e.preventDefault(), !n && r && N(e.key));
								let i = w.current;
								if (e.target !== i || !Gi.includes(e.key)) return;
								e.preventDefault();
								let a = b().filter((e) => !e.disabled).map((e) => e.ref.current);
								Wi.includes(e.key) && a.reverse(), no(a);
							}),
							onBlur: V(e.onBlur, (e) => {
								e.currentTarget.contains(e.target) || (window.clearTimeout(E.current), D.current = "");
							}),
							onPointerMove: V(e.onPointerMove, so((e) => {
								let t = e.target, n = j.current !== e.clientX;
								e.currentTarget.contains(t) && n && (A.current = e.clientX > j.current ? "right" : "left", j.current = e.clientX);
							}))
						})
					})
				})
			})
		})
	});
});
ga.displayName = pa;
var xa = "MenuGroup", Sa = H.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.div, {
		role: "group",
		...r,
		ref: t
	});
});
Sa.displayName = xa;
var Ca = "MenuLabel", wa = H.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.div, {
		...r,
		ref: t
	});
});
wa.displayName = Ca;
var Ta = "MenuItem", Ea = "menu.itemSelect", Da = H.forwardRef((e, t) => {
	let { disabled: n = !1, onSelect: r, ...i } = e, a = H.useRef(null), o = aa(Ta, e.__scopeMenu), s = ha(Ta, e.__scopeMenu), c = S(t, a), l = H.useRef(!1), u = () => {
		let e = a.current;
		if (!n && e) {
			let t = new CustomEvent(Ea, {
				bubbles: !0,
				cancelable: !0
			});
			e.addEventListener(Ea, (e) => r?.(e), { once: !0 }), Te(e, t), t.defaultPrevented ? l.current = !1 : o.onClose();
		}
	};
	return /* @__PURE__ */ (0, U.jsx)(Oa, {
		...i,
		ref: c,
		disabled: n,
		onClick: V(e.onClick, u),
		onPointerDown: (t) => {
			e.onPointerDown?.(t), l.current = !0;
		},
		onPointerUp: V(e.onPointerUp, (e) => {
			l.current || e.currentTarget?.click();
		}),
		onKeyDown: V(e.onKeyDown, (e) => {
			let t = s.searchRef.current !== "";
			n || t && e.key === " " || Hi.includes(e.key) && (e.currentTarget.click(), e.preventDefault());
		})
	});
});
Da.displayName = Ta;
var Oa = H.forwardRef((e, t) => {
	let { __scopeMenu: n, disabled: r = !1, textValue: i, ...a } = e, o = ha(Ta, n), s = ta(n), c = H.useRef(null), l = S(t, c), [u, d] = H.useState(!1), [f, p] = H.useState("");
	return H.useEffect(() => {
		let e = c.current;
		e && p((e.textContent ?? "").trim());
	}, [a.children]), /* @__PURE__ */ (0, U.jsx)(Yi.ItemSlot, {
		scope: n,
		disabled: r,
		textValue: i ?? f,
		children: /* @__PURE__ */ (0, U.jsx)(Vi, {
			asChild: !0,
			...s,
			focusable: !r,
			children: /* @__PURE__ */ (0, U.jsx)(j.div, {
				role: "menuitem",
				"data-highlighted": u ? "" : void 0,
				"aria-disabled": r || void 0,
				"data-disabled": r ? "" : void 0,
				...a,
				ref: l,
				onPointerMove: V(e.onPointerMove, so((e) => {
					r ? o.onItemLeave(e) : (o.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
				})),
				onPointerLeave: V(e.onPointerLeave, so((e) => o.onItemLeave(e))),
				onFocus: V(e.onFocus, () => d(!0)),
				onBlur: V(e.onBlur, () => d(!1))
			})
		})
	});
}), ka = "MenuCheckboxItem", Aa = H.forwardRef((e, t) => {
	let { checked: n = !1, onCheckedChange: r, ...i } = e;
	return /* @__PURE__ */ (0, U.jsx)(Ra, {
		scope: e.__scopeMenu,
		checked: n,
		children: /* @__PURE__ */ (0, U.jsx)(Da, {
			role: "menuitemcheckbox",
			"aria-checked": eo(n) ? "mixed" : n,
			...i,
			ref: t,
			"data-state": to(n),
			onSelect: V(i.onSelect, () => r?.(eo(n) ? !0 : !n), { checkForDefaultPrevented: !1 })
		})
	});
});
Aa.displayName = ka;
var ja = "MenuRadioGroup", [Ma, Na] = Qi(ja, {
	value: void 0,
	onValueChange: () => {}
}), Pa = H.forwardRef((e, t) => {
	let { value: n, onValueChange: r, ...i } = e, a = fe(r);
	return /* @__PURE__ */ (0, U.jsx)(Ma, {
		scope: e.__scopeMenu,
		value: n,
		onValueChange: a,
		children: /* @__PURE__ */ (0, U.jsx)(Sa, {
			...i,
			ref: t
		})
	});
});
Pa.displayName = ja;
var Fa = "MenuRadioItem", Ia = H.forwardRef((e, t) => {
	let { value: n, ...r } = e, i = Na(Fa, e.__scopeMenu), a = n === i.value;
	return /* @__PURE__ */ (0, U.jsx)(Ra, {
		scope: e.__scopeMenu,
		checked: a,
		children: /* @__PURE__ */ (0, U.jsx)(Da, {
			role: "menuitemradio",
			"aria-checked": a,
			...r,
			ref: t,
			"data-state": to(a),
			onSelect: V(r.onSelect, () => i.onValueChange?.(n), { checkForDefaultPrevented: !1 })
		})
	});
});
Ia.displayName = Fa;
var La = "MenuItemIndicator", [Ra, za] = Qi(La, { checked: !1 }), Ba = H.forwardRef((e, t) => {
	let { __scopeMenu: n, forceMount: r, ...i } = e, a = za(La, n);
	return /* @__PURE__ */ (0, U.jsx)(we, {
		present: r || eo(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ (0, U.jsx)(j.span, {
			...i,
			ref: t,
			"data-state": to(a.checked)
		})
	});
});
Ba.displayName = La;
var Va = "MenuSeparator", Ha = H.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.div, {
		role: "separator",
		"aria-orientation": "horizontal",
		...r,
		ref: t
	});
});
Ha.displayName = Va;
var Ua = "MenuArrow", Wa = H.forwardRef((e, t) => {
	let { __scopeMenu: n, ...r } = e, i = ea(n);
	return /* @__PURE__ */ (0, U.jsx)(xi, {
		...i,
		...r,
		ref: t
	});
});
Wa.displayName = Ua;
var Ga = "MenuSub", [Ka, qa] = Qi(Ga), Ja = (e) => {
	let { __scopeMenu: t, children: n, open: r = !1, onOpenChange: i } = e, a = ra(Ga, t), o = ea(t), [s, c] = H.useState(null), [l, u] = H.useState(null), d = fe(i);
	return H.useEffect(() => (a.open === !1 && d(!1), () => d(!1)), [a.open, d]), /* @__PURE__ */ (0, U.jsx)(vi, {
		...o,
		children: /* @__PURE__ */ (0, U.jsx)(na, {
			scope: t,
			open: r,
			onOpenChange: d,
			content: l,
			onContentChange: u,
			children: /* @__PURE__ */ (0, U.jsx)(Ka, {
				scope: t,
				contentId: oe(),
				triggerId: oe(),
				trigger: s,
				onTriggerChange: c,
				children: n
			})
		})
	});
};
Ja.displayName = Ga;
var Ya = "MenuSubTrigger", Xa = H.forwardRef((e, t) => {
	let n = ra(Ya, e.__scopeMenu), r = aa(Ya, e.__scopeMenu), i = qa(Ya, e.__scopeMenu), a = ha(Ya, e.__scopeMenu), o = H.useRef(null), { pointerGraceTimerRef: s, onPointerGraceIntentChange: c } = a, l = { __scopeMenu: e.__scopeMenu }, d = H.useCallback(() => {
		o.current && window.clearTimeout(o.current), o.current = null;
	}, []);
	return H.useEffect(() => d, [d]), H.useEffect(() => {
		let e = s.current;
		return () => {
			window.clearTimeout(e), c(null);
		};
	}, [s, c]), /* @__PURE__ */ (0, U.jsx)(ca, {
		asChild: !0,
		...l,
		children: /* @__PURE__ */ (0, U.jsx)(Oa, {
			id: i.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": n.open,
			"aria-controls": i.contentId,
			"data-state": $a(n.open),
			...e,
			ref: u(t, i.onTriggerChange),
			onClick: (t) => {
				e.onClick?.(t), !(e.disabled || t.defaultPrevented) && (t.currentTarget.focus(), n.open || n.onOpenChange(!0));
			},
			onPointerMove: V(e.onPointerMove, so((t) => {
				a.onItemEnter(t), !t.defaultPrevented && !e.disabled && !n.open && !o.current && (a.onPointerGraceIntentChange(null), o.current = window.setTimeout(() => {
					n.onOpenChange(!0), d();
				}, 100));
			})),
			onPointerLeave: V(e.onPointerLeave, so((e) => {
				d();
				let t = n.content?.getBoundingClientRect();
				if (t) {
					let r = n.content?.dataset.side, i = r === "right", o = i ? -5 : 5, c = t[i ? "left" : "right"], l = t[i ? "right" : "left"];
					a.onPointerGraceIntentChange({
						area: [
							{
								x: e.clientX + o,
								y: e.clientY
							},
							{
								x: c,
								y: t.top
							},
							{
								x: l,
								y: t.top
							},
							{
								x: l,
								y: t.bottom
							},
							{
								x: c,
								y: t.bottom
							}
						],
						side: r
					}), window.clearTimeout(s.current), s.current = window.setTimeout(() => a.onPointerGraceIntentChange(null), 300);
				} else {
					if (a.onTriggerLeave(e), e.defaultPrevented) return;
					a.onPointerGraceIntentChange(null);
				}
			})),
			onKeyDown: V(e.onKeyDown, (t) => {
				let i = a.searchRef.current !== "";
				e.disabled || i && t.key === " " || Ki[r.dir].includes(t.key) && (n.onOpenChange(!0), n.content?.focus(), t.preventDefault());
			})
		})
	});
});
Xa.displayName = Ya;
var Za = "MenuSubContent", Qa = H.forwardRef((e, t) => {
	let n = da(pa, e.__scopeMenu), { forceMount: r = n.forceMount, ...i } = e, a = ra(pa, e.__scopeMenu), o = aa(pa, e.__scopeMenu), s = qa(Za, e.__scopeMenu), c = H.useRef(null), l = S(t, c);
	return /* @__PURE__ */ (0, U.jsx)(Yi.Provider, {
		scope: e.__scopeMenu,
		children: /* @__PURE__ */ (0, U.jsx)(we, {
			present: r || a.open,
			children: /* @__PURE__ */ (0, U.jsx)(Yi.Slot, {
				scope: e.__scopeMenu,
				children: /* @__PURE__ */ (0, U.jsx)(ba, {
					id: s.contentId,
					"aria-labelledby": s.triggerId,
					...i,
					ref: l,
					align: "start",
					side: o.dir === "rtl" ? "left" : "right",
					disableOutsidePointerEvents: !1,
					disableOutsideScroll: !1,
					trapFocus: !1,
					onOpenAutoFocus: (e) => {
						o.isUsingKeyboardRef.current && c.current?.focus(), e.preventDefault();
					},
					onCloseAutoFocus: (e) => e.preventDefault(),
					onFocusOutside: V(e.onFocusOutside, (e) => {
						e.target !== s.trigger && a.onOpenChange(!1);
					}),
					onEscapeKeyDown: V(e.onEscapeKeyDown, (e) => {
						o.onClose(), e.preventDefault();
					}),
					onKeyDown: V(e.onKeyDown, (e) => {
						let t = e.currentTarget.contains(e.target), n = qi[o.dir].includes(e.key);
						t && n && (a.onOpenChange(!1), s.trigger?.focus(), e.preventDefault());
					})
				})
			})
		})
	});
});
Qa.displayName = Za;
function $a(e) {
	return e ? "open" : "closed";
}
function eo(e) {
	return e === "indeterminate";
}
function to(e) {
	return eo(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
function no(e) {
	let t = document.activeElement;
	for (let n of e) if (n === t || (n.focus(), document.activeElement !== t)) return;
}
function ro(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
function io(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = ro(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function ao(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
		l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
	}
	return i;
}
function oo(e, t) {
	return t ? ao({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
function so(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
var G = oa, co = ca, lo = fa, uo = ga, fo = Sa, po = wa, mo = Da, ho = Aa, go = Pa, _o = Ia, vo = Ba, yo = Ha, bo = Wa, xo = Xa, So = Qa, Co = "DropdownMenu", [wo, To] = B(Co, [$i]), Eo = $i(), [Do, Oo] = wo(Co), ko = (e) => {
	let { __scopeDropdownMenu: t, children: n, dir: r, open: i, defaultOpen: a, onOpenChange: o, modal: s = !0 } = e, c = Eo(t), l = H.useRef(null), [u, d] = Ee({
		prop: i,
		defaultProp: a ?? !1,
		onChange: o,
		caller: Co
	});
	return /* @__PURE__ */ (0, U.jsx)(Do, {
		scope: t,
		triggerId: oe(),
		triggerRef: l,
		contentId: oe(),
		open: u,
		onOpenChange: d,
		onOpenToggle: H.useCallback(() => d((e) => !e), [d]),
		modal: s,
		children: /* @__PURE__ */ (0, U.jsx)(G, {
			...c,
			open: u,
			onOpenChange: d,
			dir: r,
			modal: s,
			children: n
		})
	});
};
ko.displayName = Co;
var Ao = "DropdownMenuTrigger", jo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e, a = Oo(Ao, n), o = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(co, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, U.jsx)(j.button, {
			type: "button",
			id: a.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": a.open,
			"aria-controls": a.open ? a.contentId : void 0,
			"data-state": a.open ? "open" : "closed",
			"data-disabled": r ? "" : void 0,
			disabled: r,
			...i,
			ref: u(t, a.triggerRef),
			onPointerDown: V(e.onPointerDown, (e) => {
				!r && e.button === 0 && e.ctrlKey === !1 && (a.onOpenToggle(), a.open || e.preventDefault());
			}),
			onKeyDown: V(e.onKeyDown, (e) => {
				r || (["Enter", " "].includes(e.key) && a.onOpenToggle(), e.key === "ArrowDown" && a.onOpenChange(!0), [
					"Enter",
					" ",
					"ArrowDown"
				].includes(e.key) && e.preventDefault());
			})
		})
	});
});
jo.displayName = Ao;
var Mo = "DropdownMenuPortal", No = (e) => {
	let { __scopeDropdownMenu: t, ...n } = e, r = Eo(t);
	return /* @__PURE__ */ (0, U.jsx)(lo, {
		...r,
		...n
	});
};
No.displayName = Mo;
var Po = "DropdownMenuContent", Fo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Oo(Po, n), a = Eo(n), o = H.useRef(!1);
	return /* @__PURE__ */ (0, U.jsx)(uo, {
		id: i.contentId,
		"aria-labelledby": i.triggerId,
		...a,
		...r,
		ref: t,
		onCloseAutoFocus: V(e.onCloseAutoFocus, (e) => {
			o.current || i.triggerRef.current?.focus(), o.current = !1, e.preventDefault();
		}),
		onInteractOutside: V(e.onInteractOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
			(!i.modal || r) && (o.current = !0);
		}),
		style: {
			...e.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
Fo.displayName = Po;
var Io = "DropdownMenuGroup", Lo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(fo, {
		...i,
		...r,
		ref: t
	});
});
Lo.displayName = Io;
var Ro = "DropdownMenuLabel", zo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(po, {
		...i,
		...r,
		ref: t
	});
});
zo.displayName = Ro;
var Bo = "DropdownMenuItem", Vo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(mo, {
		...i,
		...r,
		ref: t
	});
});
Vo.displayName = Bo;
var Ho = "DropdownMenuCheckboxItem", Uo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(ho, {
		...i,
		...r,
		ref: t
	});
});
Uo.displayName = Ho;
var Wo = "DropdownMenuRadioGroup", Go = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(go, {
		...i,
		...r,
		ref: t
	});
});
Go.displayName = Wo;
var Ko = "DropdownMenuRadioItem", qo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(_o, {
		...i,
		...r,
		ref: t
	});
});
qo.displayName = Ko;
var Jo = "DropdownMenuItemIndicator", Yo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(vo, {
		...i,
		...r,
		ref: t
	});
});
Yo.displayName = Jo;
var Xo = "DropdownMenuSeparator", Zo = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(yo, {
		...i,
		...r,
		ref: t
	});
});
Zo.displayName = Xo;
var Qo = "DropdownMenuArrow", $o = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(bo, {
		...i,
		...r,
		ref: t
	});
});
$o.displayName = Qo;
var es = "DropdownMenuSubTrigger", ts = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(xo, {
		...i,
		...r,
		ref: t
	});
});
ts.displayName = es;
var ns = "DropdownMenuSubContent", rs = H.forwardRef((e, t) => {
	let { __scopeDropdownMenu: n, ...r } = e, i = Eo(n);
	return /* @__PURE__ */ (0, U.jsx)(So, {
		...i,
		...r,
		ref: t,
		style: {
			...e.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
rs.displayName = ns;
var is = ko, as = jo, os = No, ss = Fo, cs = Vo;
//#endregion
//#region node_modules/@radix-ui/number/dist/index.mjs
function ls(e, [t, n]) {
	return Math.min(n, Math.max(t, e));
}
//#endregion
//#region node_modules/@radix-ui/react-popover/dist/index.mjs
var us = "Popover", [ds, fs] = B(us, [ni]), ps = ni(), [ms, hs] = ds(us), gs = (e) => {
	let { __scopePopover: t, children: n, open: r, defaultOpen: i, onOpenChange: a, modal: o = !1 } = e, s = ps(t), c = H.useRef(null), [l, u] = H.useState(!1), [d, f] = Ee({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: us
	});
	return /* @__PURE__ */ (0, U.jsx)(vi, {
		...s,
		children: /* @__PURE__ */ (0, U.jsx)(ms, {
			scope: t,
			contentId: oe(),
			triggerRef: c,
			open: d,
			onOpenChange: f,
			onOpenToggle: H.useCallback(() => f((e) => !e), [f]),
			hasCustomAnchor: l,
			onCustomAnchorAdd: H.useCallback(() => u(!0), []),
			onCustomAnchorRemove: H.useCallback(() => u(!1), []),
			modal: o,
			children: n
		})
	});
};
gs.displayName = us;
var _s = "PopoverAnchor", vs = H.forwardRef((e, t) => {
	let { __scopePopover: n, ...r } = e, i = hs(_s, n), a = ps(n), { onCustomAnchorAdd: o, onCustomAnchorRemove: s } = i;
	return H.useEffect(() => (o(), () => s()), [o, s]), /* @__PURE__ */ (0, U.jsx)(yi, {
		...a,
		...r,
		ref: t
	});
});
vs.displayName = _s;
var ys = "PopoverTrigger", bs = H.forwardRef((e, t) => {
	let { __scopePopover: n, ...r } = e, i = hs(ys, n), a = ps(n), o = S(t, i.triggerRef), s = /* @__PURE__ */ (0, U.jsx)(j.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.contentId,
		"data-state": Fs(i.open),
		...r,
		ref: o,
		onClick: V(e.onClick, i.onOpenToggle)
	});
	return i.hasCustomAnchor ? s : /* @__PURE__ */ (0, U.jsx)(yi, {
		asChild: !0,
		...a,
		children: s
	});
});
bs.displayName = ys;
var xs = "PopoverPortal", [Ss, Cs] = ds(xs, { forceMount: void 0 }), ws = (e) => {
	let { __scopePopover: t, forceMount: n, children: r, container: i } = e, a = hs(xs, t);
	return /* @__PURE__ */ (0, U.jsx)(Ss, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, U.jsx)(we, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, U.jsx)(ye, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
};
ws.displayName = xs;
var Ts = "PopoverContent", Es = H.forwardRef((e, t) => {
	let n = Cs(Ts, e.__scopePopover), { forceMount: r = n.forceMount, ...i } = e, a = hs(Ts, e.__scopePopover);
	return /* @__PURE__ */ (0, U.jsx)(we, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, U.jsx)(Os, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, U.jsx)(ks, {
			...i,
			ref: t
		})
	});
});
Es.displayName = Ts;
var Ds = _("PopoverContent.RemoveScroll"), Os = H.forwardRef((e, t) => {
	let n = hs(Ts, e.__scopePopover), r = H.useRef(null), i = S(t, r), a = H.useRef(!1);
	return H.useEffect(() => {
		let e = r.current;
		if (e) return Ce(e);
	}, []), /* @__PURE__ */ (0, U.jsx)(ue, {
		as: Ds,
		allowPinchZoom: !0,
		children: /* @__PURE__ */ (0, U.jsx)(As, {
			...e,
			ref: i,
			trapFocus: n.open,
			disableOutsidePointerEvents: !0,
			onCloseAutoFocus: V(e.onCloseAutoFocus, (e) => {
				e.preventDefault(), a.current || n.triggerRef.current?.focus();
			}),
			onPointerDownOutside: V(e.onPointerDownOutside, (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				a.current = t.button === 2 || n;
			}, { checkForDefaultPrevented: !1 }),
			onFocusOutside: V(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 })
		})
	});
}), ks = H.forwardRef((e, t) => {
	let n = hs(Ts, e.__scopePopover), r = H.useRef(!1), i = H.useRef(!1);
	return /* @__PURE__ */ (0, U.jsx)(As, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, i.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === "pointerdown" && (i.current = !0));
			let a = t.target;
			n.triggerRef.current?.contains(a) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && i.current && t.preventDefault();
		}
	});
}), As = H.forwardRef((e, t) => {
	let { __scopePopover: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, disableOutsidePointerEvents: o, onEscapeKeyDown: s, onPointerDownOutside: c, onFocusOutside: l, onInteractOutside: u, ...d } = e, f = hs(Ts, n), p = ps(n);
	return de(), /* @__PURE__ */ (0, U.jsx)(_e, {
		asChild: !0,
		loop: !0,
		trapped: r,
		onMountAutoFocus: i,
		onUnmountAutoFocus: a,
		children: /* @__PURE__ */ (0, U.jsx)(pe, {
			asChild: !0,
			disableOutsidePointerEvents: o,
			onInteractOutside: u,
			onEscapeKeyDown: s,
			onPointerDownOutside: c,
			onFocusOutside: l,
			onDismiss: () => f.onOpenChange(!1),
			children: /* @__PURE__ */ (0, U.jsx)(bi, {
				"data-state": Fs(f.open),
				role: "dialog",
				id: f.contentId,
				...p,
				...d,
				ref: t,
				style: {
					...d.style,
					"--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
					"--radix-popover-content-available-width": "var(--radix-popper-available-width)",
					"--radix-popover-content-available-height": "var(--radix-popper-available-height)",
					"--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
					"--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
				}
			})
		})
	});
}), js = "PopoverClose", Ms = H.forwardRef((e, t) => {
	let { __scopePopover: n, ...r } = e, i = hs(js, n);
	return /* @__PURE__ */ (0, U.jsx)(j.button, {
		type: "button",
		...r,
		ref: t,
		onClick: V(e.onClick, () => i.onOpenChange(!1))
	});
});
Ms.displayName = js;
var Ns = "PopoverArrow", Ps = H.forwardRef((e, t) => {
	let { __scopePopover: n, ...r } = e, i = ps(n);
	return /* @__PURE__ */ (0, U.jsx)(xi, {
		...i,
		...r,
		ref: t
	});
});
Ps.displayName = Ns;
function Fs(e) {
	return e ? "open" : "closed";
}
var Is = gs, Ls = bs, Rs = ws, zs = Es;
//#endregion
//#region node_modules/@radix-ui/react-scroll-area/dist/index.mjs
function Bs(e, t) {
	return H.useReducer((e, n) => t[e][n] ?? e, e);
}
var Vs = "ScrollArea", [Hs, Us] = B(Vs), [Ws, Gs] = Hs(Vs), Ks = H.forwardRef((e, t) => {
	let { __scopeScrollArea: n, type: r = "hover", dir: i, scrollHideDelay: a = 600, ...o } = e, [s, c] = H.useState(null), [l, u] = H.useState(null), [d, f] = H.useState(null), [p, m] = H.useState(null), [h, g] = H.useState(null), [_, v] = H.useState(0), [y, b] = H.useState(0), [x, C] = H.useState(!1), [w, T] = H.useState(!1), E = S(t, (e) => c(e)), D = ht(i);
	return /* @__PURE__ */ (0, U.jsx)(Ws, {
		scope: n,
		type: r,
		dir: D,
		scrollHideDelay: a,
		scrollArea: s,
		viewport: l,
		onViewportChange: u,
		content: d,
		onContentChange: f,
		scrollbarX: p,
		onScrollbarXChange: m,
		scrollbarXEnabled: x,
		onScrollbarXEnabledChange: C,
		scrollbarY: h,
		onScrollbarYChange: g,
		scrollbarYEnabled: w,
		onScrollbarYEnabledChange: T,
		onCornerWidthChange: v,
		onCornerHeightChange: b,
		children: /* @__PURE__ */ (0, U.jsx)(j.div, {
			dir: D,
			...o,
			ref: E,
			style: {
				position: "relative",
				"--radix-scroll-area-corner-width": _ + "px",
				"--radix-scroll-area-corner-height": y + "px",
				...e.style
			}
		})
	});
});
Ks.displayName = Vs;
var qs = "ScrollAreaViewport", Js = H.forwardRef((e, t) => {
	let { __scopeScrollArea: n, children: r, nonce: i, ...a } = e, o = Gs(qs, n), s = S(t, H.useRef(null), o.onViewportChange);
	return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}" },
		nonce: i
	}), /* @__PURE__ */ (0, U.jsx)(j.div, {
		"data-radix-scroll-area-viewport": "",
		...a,
		ref: s,
		style: {
			overflowX: o.scrollbarXEnabled ? "scroll" : "hidden",
			overflowY: o.scrollbarYEnabled ? "scroll" : "hidden",
			...e.style
		},
		children: /* @__PURE__ */ (0, U.jsx)("div", {
			ref: o.onContentChange,
			style: {
				minWidth: "100%",
				display: "table"
			},
			children: r
		})
	})] });
});
Js.displayName = qs;
var Ys = "ScrollAreaScrollbar", Xs = H.forwardRef((e, t) => {
	let { forceMount: n, ...r } = e, i = Gs(Ys, e.__scopeScrollArea), { onScrollbarXEnabledChange: a, onScrollbarYEnabledChange: o } = i, s = e.orientation === "horizontal";
	return H.useEffect(() => (s ? a(!0) : o(!0), () => {
		s ? a(!1) : o(!1);
	}), [
		s,
		a,
		o
	]), i.type === "hover" ? /* @__PURE__ */ (0, U.jsx)(Zs, {
		...r,
		ref: t,
		forceMount: n
	}) : i.type === "scroll" ? /* @__PURE__ */ (0, U.jsx)(Qs, {
		...r,
		ref: t,
		forceMount: n
	}) : i.type === "auto" ? /* @__PURE__ */ (0, U.jsx)($s, {
		...r,
		ref: t,
		forceMount: n
	}) : i.type === "always" ? /* @__PURE__ */ (0, U.jsx)(ec, {
		...r,
		ref: t
	}) : null;
});
Xs.displayName = Ys;
var Zs = H.forwardRef((e, t) => {
	let { forceMount: n, ...r } = e, i = Gs(Ys, e.__scopeScrollArea), [a, o] = H.useState(!1);
	return H.useEffect(() => {
		let e = i.scrollArea, t = 0;
		if (e) {
			let n = () => {
				window.clearTimeout(t), o(!0);
			}, r = () => {
				t = window.setTimeout(() => o(!1), i.scrollHideDelay);
			};
			return e.addEventListener("pointerenter", n), e.addEventListener("pointerleave", r), () => {
				window.clearTimeout(t), e.removeEventListener("pointerenter", n), e.removeEventListener("pointerleave", r);
			};
		}
	}, [i.scrollArea, i.scrollHideDelay]), /* @__PURE__ */ (0, U.jsx)(we, {
		present: n || a,
		children: /* @__PURE__ */ (0, U.jsx)($s, {
			"data-state": a ? "visible" : "hidden",
			...r,
			ref: t
		})
	});
}), Qs = H.forwardRef((e, t) => {
	let { forceMount: n, ...r } = e, i = Gs(Ys, e.__scopeScrollArea), a = e.orientation === "horizontal", o = bc(() => c("SCROLL_END"), 100), [s, c] = Bs("hidden", {
		hidden: { SCROLL: "scrolling" },
		scrolling: {
			SCROLL_END: "idle",
			POINTER_ENTER: "interacting"
		},
		interacting: {
			SCROLL: "interacting",
			POINTER_LEAVE: "idle"
		},
		idle: {
			HIDE: "hidden",
			SCROLL: "scrolling",
			POINTER_ENTER: "interacting"
		}
	});
	return H.useEffect(() => {
		if (s === "idle") {
			let e = window.setTimeout(() => c("HIDE"), i.scrollHideDelay);
			return () => window.clearTimeout(e);
		}
	}, [
		s,
		i.scrollHideDelay,
		c
	]), H.useEffect(() => {
		let e = i.viewport, t = a ? "scrollLeft" : "scrollTop";
		if (e) {
			let n = e[t], r = () => {
				let r = e[t];
				n !== r && (c("SCROLL"), o()), n = r;
			};
			return e.addEventListener("scroll", r), () => e.removeEventListener("scroll", r);
		}
	}, [
		i.viewport,
		a,
		c,
		o
	]), /* @__PURE__ */ (0, U.jsx)(we, {
		present: n || s !== "hidden",
		children: /* @__PURE__ */ (0, U.jsx)(ec, {
			"data-state": s === "hidden" ? "hidden" : "visible",
			...r,
			ref: t,
			onPointerEnter: V(e.onPointerEnter, () => c("POINTER_ENTER")),
			onPointerLeave: V(e.onPointerLeave, () => c("POINTER_LEAVE"))
		})
	});
}), $s = H.forwardRef((e, t) => {
	let n = Gs(Ys, e.__scopeScrollArea), { forceMount: r, ...i } = e, [a, o] = H.useState(!1), s = e.orientation === "horizontal", c = bc(() => {
		if (n.viewport) {
			let e = n.viewport.offsetWidth < n.viewport.scrollWidth, t = n.viewport.offsetHeight < n.viewport.scrollHeight;
			o(s ? e : t);
		}
	}, 10);
	return xc(n.viewport, c), xc(n.content, c), /* @__PURE__ */ (0, U.jsx)(we, {
		present: r || a,
		children: /* @__PURE__ */ (0, U.jsx)(ec, {
			"data-state": a ? "visible" : "hidden",
			...i,
			ref: t
		})
	});
}), ec = H.forwardRef((e, t) => {
	let { orientation: n = "vertical", ...r } = e, i = Gs(Ys, e.__scopeScrollArea), a = H.useRef(null), o = H.useRef(0), [s, c] = H.useState({
		content: 0,
		viewport: 0,
		scrollbar: {
			size: 0,
			paddingStart: 0,
			paddingEnd: 0
		}
	}), l = pc(s.viewport, s.content), u = {
		...r,
		sizes: s,
		onSizesChange: c,
		hasThumb: l > 0 && l < 1,
		onThumbChange: (e) => a.current = e,
		onThumbPointerUp: () => o.current = 0,
		onThumbPointerDown: (e) => o.current = e
	};
	function d(e, t) {
		return hc(e, o.current, s, t);
	}
	return n === "horizontal" ? /* @__PURE__ */ (0, U.jsx)(tc, {
		...u,
		ref: t,
		onThumbPositionChange: () => {
			if (i.viewport && a.current) {
				let e = i.viewport.scrollLeft, t = gc(e, s, i.dir);
				a.current.style.transform = `translate3d(${t}px, 0, 0)`;
			}
		},
		onWheelScroll: (e) => {
			i.viewport && (i.viewport.scrollLeft = e);
		},
		onDragScroll: (e) => {
			i.viewport && (i.viewport.scrollLeft = d(e, i.dir));
		}
	}) : n === "vertical" ? /* @__PURE__ */ (0, U.jsx)(nc, {
		...u,
		ref: t,
		onThumbPositionChange: () => {
			if (i.viewport && a.current) {
				let e = i.viewport.scrollTop, t = gc(e, s);
				a.current.style.transform = `translate3d(0, ${t}px, 0)`;
			}
		},
		onWheelScroll: (e) => {
			i.viewport && (i.viewport.scrollTop = e);
		},
		onDragScroll: (e) => {
			i.viewport && (i.viewport.scrollTop = d(e));
		}
	}) : null;
}), tc = H.forwardRef((e, t) => {
	let { sizes: n, onSizesChange: r, ...i } = e, a = Gs(Ys, e.__scopeScrollArea), [o, s] = H.useState(), c = H.useRef(null), l = S(t, c, a.onScrollbarXChange);
	return H.useEffect(() => {
		c.current && s(getComputedStyle(c.current));
	}, [c]), /* @__PURE__ */ (0, U.jsx)(ac, {
		"data-orientation": "horizontal",
		...i,
		ref: l,
		sizes: n,
		style: {
			bottom: 0,
			left: a.dir === "rtl" ? "var(--radix-scroll-area-corner-width)" : 0,
			right: a.dir === "ltr" ? "var(--radix-scroll-area-corner-width)" : 0,
			"--radix-scroll-area-thumb-width": mc(n) + "px",
			...e.style
		},
		onThumbPointerDown: (t) => e.onThumbPointerDown(t.x),
		onDragScroll: (t) => e.onDragScroll(t.x),
		onWheelScroll: (t, n) => {
			if (a.viewport) {
				let r = a.viewport.scrollLeft + t.deltaX;
				e.onWheelScroll(r), vc(r, n) && t.preventDefault();
			}
		},
		onResize: () => {
			c.current && a.viewport && o && r({
				content: a.viewport.scrollWidth,
				viewport: a.viewport.offsetWidth,
				scrollbar: {
					size: c.current.clientWidth,
					paddingStart: fc(o.paddingLeft),
					paddingEnd: fc(o.paddingRight)
				}
			});
		}
	});
}), nc = H.forwardRef((e, t) => {
	let { sizes: n, onSizesChange: r, ...i } = e, a = Gs(Ys, e.__scopeScrollArea), [o, s] = H.useState(), c = H.useRef(null), l = S(t, c, a.onScrollbarYChange);
	return H.useEffect(() => {
		c.current && s(getComputedStyle(c.current));
	}, [c]), /* @__PURE__ */ (0, U.jsx)(ac, {
		"data-orientation": "vertical",
		...i,
		ref: l,
		sizes: n,
		style: {
			top: 0,
			right: a.dir === "ltr" ? 0 : void 0,
			left: a.dir === "rtl" ? 0 : void 0,
			bottom: "var(--radix-scroll-area-corner-height)",
			"--radix-scroll-area-thumb-height": mc(n) + "px",
			...e.style
		},
		onThumbPointerDown: (t) => e.onThumbPointerDown(t.y),
		onDragScroll: (t) => e.onDragScroll(t.y),
		onWheelScroll: (t, n) => {
			if (a.viewport) {
				let r = a.viewport.scrollTop + t.deltaY;
				e.onWheelScroll(r), vc(r, n) && t.preventDefault();
			}
		},
		onResize: () => {
			c.current && a.viewport && o && r({
				content: a.viewport.scrollHeight,
				viewport: a.viewport.offsetHeight,
				scrollbar: {
					size: c.current.clientHeight,
					paddingStart: fc(o.paddingTop),
					paddingEnd: fc(o.paddingBottom)
				}
			});
		}
	});
}), [rc, ic] = Hs(Ys), ac = H.forwardRef((e, t) => {
	let { __scopeScrollArea: n, sizes: r, hasThumb: i, onThumbChange: a, onThumbPointerUp: o, onThumbPointerDown: s, onThumbPositionChange: c, onDragScroll: l, onWheelScroll: u, onResize: d, ...f } = e, p = Gs(Ys, n), [m, h] = H.useState(null), g = S(t, (e) => h(e)), _ = H.useRef(null), v = H.useRef(""), y = p.viewport, b = r.content - r.viewport, x = fe(u), C = fe(c), w = bc(d, 10);
	function T(e) {
		_.current && l({
			x: e.clientX - _.current.left,
			y: e.clientY - _.current.top
		});
	}
	return H.useEffect(() => {
		let e = (e) => {
			let t = e.target;
			m?.contains(t) && x(e, b);
		};
		return document.addEventListener("wheel", e, { passive: !1 }), () => document.removeEventListener("wheel", e, { passive: !1 });
	}, [
		y,
		m,
		b,
		x
	]), H.useEffect(C, [r, C]), xc(m, w), xc(p.content, w), /* @__PURE__ */ (0, U.jsx)(rc, {
		scope: n,
		scrollbar: m,
		hasThumb: i,
		onThumbChange: fe(a),
		onThumbPointerUp: fe(o),
		onThumbPositionChange: C,
		onThumbPointerDown: fe(s),
		children: /* @__PURE__ */ (0, U.jsx)(j.div, {
			...f,
			ref: g,
			style: {
				position: "absolute",
				...f.style
			},
			onPointerDown: V(e.onPointerDown, (e) => {
				e.button === 0 && (e.target.setPointerCapture(e.pointerId), _.current = m.getBoundingClientRect(), v.current = document.body.style.webkitUserSelect, document.body.style.webkitUserSelect = "none", p.viewport && (p.viewport.style.scrollBehavior = "auto"), T(e));
			}),
			onPointerMove: V(e.onPointerMove, T),
			onPointerUp: V(e.onPointerUp, (e) => {
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), document.body.style.webkitUserSelect = v.current, p.viewport && (p.viewport.style.scrollBehavior = ""), _.current = null;
			})
		})
	});
}), oc = "ScrollAreaThumb", sc = H.forwardRef((e, t) => {
	let { forceMount: n, ...r } = e, i = ic(oc, e.__scopeScrollArea);
	return /* @__PURE__ */ (0, U.jsx)(we, {
		present: n || i.hasThumb,
		children: /* @__PURE__ */ (0, U.jsx)(cc, {
			ref: t,
			...r
		})
	});
}), cc = H.forwardRef((e, t) => {
	let { __scopeScrollArea: n, style: r, ...i } = e, a = Gs(oc, n), o = ic(oc, n), { onThumbPositionChange: s } = o, c = S(t, (e) => o.onThumbChange(e)), l = H.useRef(void 0), u = bc(() => {
		l.current &&= (l.current(), void 0);
	}, 100);
	return H.useEffect(() => {
		let e = a.viewport;
		if (e) {
			let t = () => {
				u(), l.current || (l.current = yc(e, s), s());
			};
			return s(), e.addEventListener("scroll", t), () => e.removeEventListener("scroll", t);
		}
	}, [
		a.viewport,
		u,
		s
	]), /* @__PURE__ */ (0, U.jsx)(j.div, {
		"data-state": o.hasThumb ? "visible" : "hidden",
		...i,
		ref: c,
		style: {
			width: "var(--radix-scroll-area-thumb-width)",
			height: "var(--radix-scroll-area-thumb-height)",
			...r
		},
		onPointerDownCapture: V(e.onPointerDownCapture, (e) => {
			let t = e.target.getBoundingClientRect(), n = e.clientX - t.left, r = e.clientY - t.top;
			o.onThumbPointerDown({
				x: n,
				y: r
			});
		}),
		onPointerUp: V(e.onPointerUp, o.onThumbPointerUp)
	});
});
sc.displayName = oc;
var lc = "ScrollAreaCorner", uc = H.forwardRef((e, t) => {
	let n = Gs(lc, e.__scopeScrollArea), r = !!(n.scrollbarX && n.scrollbarY);
	return n.type !== "scroll" && r ? /* @__PURE__ */ (0, U.jsx)(dc, {
		...e,
		ref: t
	}) : null;
});
uc.displayName = lc;
var dc = H.forwardRef((e, t) => {
	let { __scopeScrollArea: n, ...r } = e, i = Gs(lc, n), [a, o] = H.useState(0), [s, c] = H.useState(0), l = !!(a && s);
	return xc(i.scrollbarX, () => {
		let e = i.scrollbarX?.offsetHeight || 0;
		i.onCornerHeightChange(e), c(e);
	}), xc(i.scrollbarY, () => {
		let e = i.scrollbarY?.offsetWidth || 0;
		i.onCornerWidthChange(e), o(e);
	}), l ? /* @__PURE__ */ (0, U.jsx)(j.div, {
		...r,
		ref: t,
		style: {
			width: a,
			height: s,
			position: "absolute",
			right: i.dir === "ltr" ? 0 : void 0,
			left: i.dir === "rtl" ? 0 : void 0,
			bottom: 0,
			...e.style
		}
	}) : null;
});
function fc(e) {
	return e ? parseInt(e, 10) : 0;
}
function pc(e, t) {
	let n = e / t;
	return isNaN(n) ? 0 : n;
}
function mc(e) {
	let t = pc(e.viewport, e.content), n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd, r = (e.scrollbar.size - n) * t;
	return Math.max(r, 18);
}
function hc(e, t, n, r = "ltr") {
	let i = mc(n), a = i / 2, o = t || a, s = i - o, c = n.scrollbar.paddingStart + o, l = n.scrollbar.size - n.scrollbar.paddingEnd - s, u = n.content - n.viewport, d = r === "ltr" ? [0, u] : [u * -1, 0];
	return _c([c, l], d)(e);
}
function gc(e, t, n = "ltr") {
	let r = mc(t), i = t.scrollbar.paddingStart + t.scrollbar.paddingEnd, a = t.scrollbar.size - i, o = t.content - t.viewport, s = a - r, c = ls(e, n === "ltr" ? [0, o] : [o * -1, 0]);
	return _c([0, o], [0, s])(c);
}
function _c(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
function vc(e, t) {
	return e > 0 && e < t;
}
var yc = (e, t = () => {}) => {
	let n = {
		left: e.scrollLeft,
		top: e.scrollTop
	}, r = 0;
	return (function i() {
		let a = {
			left: e.scrollLeft,
			top: e.scrollTop
		}, o = n.left !== a.left, s = n.top !== a.top;
		(o || s) && t(), n = a, r = window.requestAnimationFrame(i);
	})(), () => window.cancelAnimationFrame(r);
};
function bc(e, t) {
	let n = fe(e), r = H.useRef(0);
	return H.useEffect(() => () => window.clearTimeout(r.current), []), H.useCallback(() => {
		window.clearTimeout(r.current), r.current = window.setTimeout(n, t);
	}, [n, t]);
}
function xc(e, t) {
	let n = fe(t);
	ce(() => {
		let t = 0;
		if (e) {
			let r = new ResizeObserver(() => {
				cancelAnimationFrame(t), t = window.requestAnimationFrame(n);
			});
			return r.observe(e), () => {
				window.cancelAnimationFrame(t), r.unobserve(e);
			};
		}
	}, [e, n]);
}
var Sc = Ks, Cc = Js, wc = uc, Tc = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], Ec = [" ", "Enter"], Dc = "Select", [Oc, kc, Ac] = pt(Dc), [jc, Mc] = B(Dc, [Ac, ni]), Nc = ni(), [Pc, Fc] = jc(Dc), [Ic, Lc] = jc(Dc), Rc = (e) => {
	let { __scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: o, defaultValue: s, onValueChange: c, dir: l, name: u, autoComplete: d, disabled: f, required: p, form: m } = e, h = Nc(t), [g, _] = H.useState(null), [v, y] = H.useState(null), [b, x] = H.useState(!1), S = ht(l), [C, w] = Ee({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: Dc
	}), [T, E] = Ee({
		prop: o,
		defaultProp: s,
		onChange: c,
		caller: Dc
	}), D = H.useRef(null), O = g ? m || !!g.closest("form") : !0, [k, A] = H.useState(/* @__PURE__ */ new Set()), j = Array.from(k).map((e) => e.props.value).join(";");
	return /* @__PURE__ */ (0, U.jsx)(vi, {
		...h,
		children: /* @__PURE__ */ (0, U.jsxs)(Pc, {
			required: p,
			scope: t,
			trigger: g,
			onTriggerChange: _,
			valueNode: v,
			onValueNodeChange: y,
			valueNodeHasChildren: b,
			onValueNodeHasChildrenChange: x,
			contentId: oe(),
			value: T,
			onValueChange: E,
			open: C,
			onOpenChange: w,
			dir: S,
			triggerPointerDownPosRef: D,
			disabled: f,
			children: [/* @__PURE__ */ (0, U.jsx)(Oc.Provider, {
				scope: t,
				children: /* @__PURE__ */ (0, U.jsx)(Ic, {
					scope: e.__scopeSelect,
					onNativeOptionAdd: H.useCallback((e) => {
						A((t) => new Set(t).add(e));
					}, []),
					onNativeOptionRemove: H.useCallback((e) => {
						A((t) => {
							let n = new Set(t);
							return n.delete(e), n;
						});
					}, []),
					children: n
				})
			}), O ? /* @__PURE__ */ (0, U.jsxs)(Nl, {
				"aria-hidden": !0,
				required: p,
				tabIndex: -1,
				name: u,
				autoComplete: d,
				value: T,
				onChange: (e) => E(e.target.value),
				disabled: f,
				form: m,
				children: [T === void 0 ? /* @__PURE__ */ (0, U.jsx)("option", { value: "" }) : null, Array.from(k)]
			}, j) : null]
		})
	});
};
Rc.displayName = Dc;
var zc = "SelectTrigger", Bc = H.forwardRef((e, t) => {
	let { __scopeSelect: n, disabled: r = !1, ...i } = e, a = Nc(n), o = Fc(zc, n), s = o.disabled || r, c = S(t, o.onTriggerChange), l = kc(n), u = H.useRef("touch"), [d, f, p] = Fl((e) => {
		let t = l().filter((e) => !e.disabled), n = Il(t, e, t.find((e) => e.value === o.value));
		n !== void 0 && o.onValueChange(n.value);
	}), m = (e) => {
		s || (o.onOpenChange(!0), p()), e && (o.triggerPointerDownPosRef.current = {
			x: Math.round(e.pageX),
			y: Math.round(e.pageY)
		});
	};
	return /* @__PURE__ */ (0, U.jsx)(yi, {
		asChild: !0,
		...a,
		children: /* @__PURE__ */ (0, U.jsx)(j.button, {
			type: "button",
			role: "combobox",
			"aria-controls": o.contentId,
			"aria-expanded": o.open,
			"aria-required": o.required,
			"aria-autocomplete": "none",
			dir: o.dir,
			"data-state": o.open ? "open" : "closed",
			disabled: s,
			"data-disabled": s ? "" : void 0,
			"data-placeholder": Pl(o.value) ? "" : void 0,
			...i,
			ref: c,
			onClick: V(i.onClick, (e) => {
				e.currentTarget.focus(), u.current !== "mouse" && m(e);
			}),
			onPointerDown: V(i.onPointerDown, (e) => {
				u.current = e.pointerType;
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === "mouse" && (m(e), e.preventDefault());
			}),
			onKeyDown: V(i.onKeyDown, (e) => {
				let t = d.current !== "";
				!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && f(e.key), !(t && e.key === " ") && Tc.includes(e.key) && (m(), e.preventDefault());
			})
		})
	});
});
Bc.displayName = zc;
var Vc = "SelectValue", Hc = H.forwardRef((e, t) => {
	let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = "", ...s } = e, c = Fc(Vc, n), { onValueNodeHasChildrenChange: l } = c, u = a !== void 0, d = S(t, c.onValueNodeChange);
	return ce(() => {
		l(u);
	}, [l, u]), /* @__PURE__ */ (0, U.jsx)(j.span, {
		...s,
		ref: d,
		style: { pointerEvents: "none" },
		children: Pl(c.value) ? /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: o }) : a
	});
});
Hc.displayName = Vc;
var Uc = "SelectIcon", Wc = H.forwardRef((e, t) => {
	let { __scopeSelect: n, children: r, ...i } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.span, {
		"aria-hidden": !0,
		...i,
		ref: t,
		children: r || "▼"
	});
});
Wc.displayName = Uc;
var Gc = "SelectPortal", Kc = (e) => /* @__PURE__ */ (0, U.jsx)(ye, {
	asChild: !0,
	...e
});
Kc.displayName = Gc;
var qc = "SelectContent", Jc = H.forwardRef((e, t) => {
	let n = Fc(qc, e.__scopeSelect), [r, i] = H.useState();
	if (ce(() => {
		i(new DocumentFragment());
	}, []), !n.open) {
		let t = r;
		return t ? Ir.createPortal(/* @__PURE__ */ (0, U.jsx)(Xc, {
			scope: e.__scopeSelect,
			children: /* @__PURE__ */ (0, U.jsx)(Oc.Slot, {
				scope: e.__scopeSelect,
				children: /* @__PURE__ */ (0, U.jsx)("div", { children: e.children })
			})
		}), t) : null;
	}
	return /* @__PURE__ */ (0, U.jsx)(el, {
		...e,
		ref: t
	});
});
Jc.displayName = qc;
var Yc = 10, [Xc, Zc] = jc(qc), Qc = "SelectContentImpl", $c = _("SelectContent.RemoveScroll"), el = H.forwardRef((e, t) => {
	let { __scopeSelect: n, position: r = "item-aligned", onCloseAutoFocus: i, onEscapeKeyDown: a, onPointerDownOutside: o, side: s, sideOffset: c, align: l, alignOffset: u, arrowPadding: d, collisionBoundary: f, collisionPadding: p, sticky: m, hideWhenDetached: h, avoidCollisions: g, ..._ } = e, v = Fc(qc, n), [y, b] = H.useState(null), [x, C] = H.useState(null), w = S(t, (e) => b(e)), [T, E] = H.useState(null), [D, O] = H.useState(null), k = kc(n), [A, j] = H.useState(!1), M = H.useRef(!1);
	H.useEffect(() => {
		if (y) return Ce(y);
	}, [y]), de();
	let ee = H.useCallback((e) => {
		let [t, ...n] = k().map((e) => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
		for (let n of e) if (n === i || (n?.scrollIntoView({ block: "nearest" }), n === t && x && (x.scrollTop = 0), n === r && x && (x.scrollTop = x.scrollHeight), n?.focus(), document.activeElement !== i)) return;
	}, [k, x]), N = H.useCallback(() => ee([T, y]), [
		ee,
		T,
		y
	]);
	H.useEffect(() => {
		A && N();
	}, [A, N]);
	let { onOpenChange: P, triggerPointerDownPosRef: F } = v;
	H.useEffect(() => {
		if (y) {
			let e = {
				x: 0,
				y: 0
			}, t = (t) => {
				e = {
					x: Math.abs(Math.round(t.pageX) - (F.current?.x ?? 0)),
					y: Math.abs(Math.round(t.pageY) - (F.current?.y ?? 0))
				};
			}, n = (n) => {
				e.x <= 10 && e.y <= 10 ? n.preventDefault() : y.contains(n.target) || P(!1), document.removeEventListener("pointermove", t), F.current = null;
			};
			return F.current !== null && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
				capture: !0,
				once: !0
			})), () => {
				document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, { capture: !0 });
			};
		}
	}, [
		y,
		P,
		F
	]), H.useEffect(() => {
		let e = () => P(!1);
		return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
			window.removeEventListener("blur", e), window.removeEventListener("resize", e);
		};
	}, [P]);
	let [I, te] = Fl((e) => {
		let t = k().filter((e) => !e.disabled), n = Il(t, e, t.find((e) => e.ref.current === document.activeElement));
		n && setTimeout(() => n.ref.current.focus());
	}), L = H.useCallback((e, t, n) => {
		let r = !M.current && !n;
		(v.value !== void 0 && v.value === t || r) && (E(e), r && (M.current = !0));
	}, [v.value]), R = H.useCallback(() => y?.focus(), [y]), z = H.useCallback((e, t, n) => {
		let r = !M.current && !n;
		(v.value !== void 0 && v.value === t || r) && O(e);
	}, [v.value]), B = r === "popper" ? il : nl, ne = B === il ? {
		side: s,
		sideOffset: c,
		align: l,
		alignOffset: u,
		arrowPadding: d,
		collisionBoundary: f,
		collisionPadding: p,
		sticky: m,
		hideWhenDetached: h,
		avoidCollisions: g
	} : {};
	return /* @__PURE__ */ (0, U.jsx)(Xc, {
		scope: n,
		content: y,
		viewport: x,
		onViewportChange: C,
		itemRefCallback: L,
		selectedItem: T,
		onItemLeave: R,
		itemTextRefCallback: z,
		focusSelectedItem: N,
		selectedItemText: D,
		position: r,
		isPositioned: A,
		searchRef: I,
		children: /* @__PURE__ */ (0, U.jsx)(ue, {
			as: $c,
			allowPinchZoom: !0,
			children: /* @__PURE__ */ (0, U.jsx)(_e, {
				asChild: !0,
				trapped: v.open,
				onMountAutoFocus: (e) => {
					e.preventDefault();
				},
				onUnmountAutoFocus: V(i, (e) => {
					v.trigger?.focus({ preventScroll: !0 }), e.preventDefault();
				}),
				children: /* @__PURE__ */ (0, U.jsx)(pe, {
					asChild: !0,
					disableOutsidePointerEvents: !0,
					onEscapeKeyDown: a,
					onPointerDownOutside: o,
					onFocusOutside: (e) => e.preventDefault(),
					onDismiss: () => v.onOpenChange(!1),
					children: /* @__PURE__ */ (0, U.jsx)(B, {
						role: "listbox",
						id: v.contentId,
						"data-state": v.open ? "open" : "closed",
						dir: v.dir,
						onContextMenu: (e) => e.preventDefault(),
						..._,
						...ne,
						onPlaced: () => j(!0),
						ref: w,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none",
							..._.style
						},
						onKeyDown: V(_.onKeyDown, (e) => {
							let t = e.ctrlKey || e.altKey || e.metaKey;
							if (e.key === "Tab" && e.preventDefault(), !t && e.key.length === 1 && te(e.key), [
								"ArrowUp",
								"ArrowDown",
								"Home",
								"End"
							].includes(e.key)) {
								let t = k().filter((e) => !e.disabled).map((e) => e.ref.current);
								if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
									let n = e.target, r = t.indexOf(n);
									t = t.slice(r + 1);
								}
								setTimeout(() => ee(t)), e.preventDefault();
							}
						})
					})
				})
			})
		})
	});
});
el.displayName = Qc;
var tl = "SelectItemAlignedPosition", nl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, onPlaced: r, ...i } = e, a = Fc(qc, n), o = Zc(qc, n), [s, c] = H.useState(null), [l, u] = H.useState(null), d = S(t, (e) => u(e)), f = kc(n), p = H.useRef(!1), m = H.useRef(!0), { viewport: h, selectedItem: g, selectedItemText: _, focusSelectedItem: v } = o, y = H.useCallback(() => {
		if (a.trigger && a.valueNode && s && l && h && g && _) {
			let e = a.trigger.getBoundingClientRect(), t = l.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = _.getBoundingClientRect();
			if (a.dir !== "rtl") {
				let r = i.left - t.left, a = n.left - r, o = e.left - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - Yc, d = ls(a, [Yc, Math.max(Yc, u - l)]);
				s.style.minWidth = c + "px", s.style.left = d + "px";
			} else {
				let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - Yc, d = ls(a, [Yc, Math.max(Yc, u - l)]);
				s.style.minWidth = c + "px", s.style.right = d + "px";
			}
			let o = f(), c = window.innerHeight - Yc * 2, u = h.scrollHeight, d = window.getComputedStyle(l), m = parseInt(d.borderTopWidth, 10), v = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = m + v + u + b + y, S = Math.min(g.offsetHeight * 5, x), C = window.getComputedStyle(h), w = parseInt(C.paddingTop, 10), T = parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - Yc, D = c - E, O = g.offsetHeight / 2, k = g.offsetTop + O, A = m + v + k, j = x - A;
			if (A <= E) {
				let e = o.length > 0 && g === o[o.length - 1].ref.current;
				s.style.bottom = "0px";
				let t = l.clientHeight - h.offsetTop - h.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
				s.style.height = n + "px";
			} else {
				let e = o.length > 0 && g === o[0].ref.current;
				s.style.top = "0px";
				let t = Math.max(E, m + h.offsetTop + (e ? w : 0) + O) + j;
				s.style.height = t + "px", h.scrollTop = A - E + h.offsetTop;
			}
			s.style.margin = `${Yc}px 0`, s.style.minHeight = S + "px", s.style.maxHeight = c + "px", r?.(), requestAnimationFrame(() => p.current = !0);
		}
	}, [
		f,
		a.trigger,
		a.valueNode,
		s,
		l,
		h,
		g,
		_,
		a.dir,
		r
	]);
	ce(() => y(), [y]);
	let [b, x] = H.useState();
	return ce(() => {
		l && x(window.getComputedStyle(l).zIndex);
	}, [l]), /* @__PURE__ */ (0, U.jsx)(al, {
		scope: n,
		contentWrapper: s,
		shouldExpandOnScrollRef: p,
		onScrollButtonChange: H.useCallback((e) => {
			e && m.current === !0 && (y(), v?.(), m.current = !1);
		}, [y, v]),
		children: /* @__PURE__ */ (0, U.jsx)("div", {
			ref: c,
			style: {
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: b
			},
			children: /* @__PURE__ */ (0, U.jsx)(j.div, {
				...i,
				ref: d,
				style: {
					boxSizing: "border-box",
					maxHeight: "100%",
					...i.style
				}
			})
		})
	});
});
nl.displayName = tl;
var rl = "SelectPopperPosition", il = H.forwardRef((e, t) => {
	let { __scopeSelect: n, align: r = "start", collisionPadding: i = Yc, ...a } = e, o = Nc(n);
	return /* @__PURE__ */ (0, U.jsx)(bi, {
		...o,
		...a,
		ref: t,
		align: r,
		collisionPadding: i,
		style: {
			boxSizing: "border-box",
			...a.style,
			"--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-select-content-available-width": "var(--radix-popper-available-width)",
			"--radix-select-content-available-height": "var(--radix-popper-available-height)",
			"--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
});
il.displayName = rl;
var [al, ol] = jc(qc, {}), sl = "SelectViewport", cl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, nonce: r, ...i } = e, a = Zc(sl, n), o = ol(sl, n), s = S(t, a.onViewportChange), c = H.useRef(0);
	return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" },
		nonce: r
	}), /* @__PURE__ */ (0, U.jsx)(Oc.Slot, {
		scope: n,
		children: /* @__PURE__ */ (0, U.jsx)(j.div, {
			"data-radix-select-viewport": "",
			role: "presentation",
			...i,
			ref: s,
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto",
				...i.style
			},
			onScroll: V(i.onScroll, (e) => {
				let t = e.currentTarget, { contentWrapper: n, shouldExpandOnScrollRef: r } = o;
				if (r?.current && n) {
					let e = Math.abs(c.current - t.scrollTop);
					if (e > 0) {
						let r = window.innerHeight - Yc * 2, i = parseFloat(n.style.minHeight), a = parseFloat(n.style.height), o = Math.max(i, a);
						if (o < r) {
							let i = o + e, a = Math.min(r, i), s = i - a;
							n.style.height = a + "px", n.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = "flex-end");
						}
					}
				}
				c.current = t.scrollTop;
			})
		})
	})] });
});
cl.displayName = sl;
var ll = "SelectGroup", [ul, dl] = jc(ll), fl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = oe();
	return /* @__PURE__ */ (0, U.jsx)(ul, {
		scope: n,
		id: i,
		children: /* @__PURE__ */ (0, U.jsx)(j.div, {
			role: "group",
			"aria-labelledby": i,
			...r,
			ref: t
		})
	});
});
fl.displayName = ll;
var pl = "SelectLabel", ml = H.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = dl(pl, n);
	return /* @__PURE__ */ (0, U.jsx)(j.div, {
		id: i.id,
		...r,
		ref: t
	});
});
ml.displayName = pl;
var hl = "SelectItem", [gl, _l] = jc(hl), vl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e, s = Fc(hl, n), c = Zc(hl, n), l = s.value === r, [u, d] = H.useState(a ?? ""), [f, p] = H.useState(!1), m = S(t, (e) => c.itemRefCallback?.(e, r, i)), h = oe(), g = H.useRef("touch"), _ = () => {
		i || (s.onValueChange(r), s.onOpenChange(!1));
	};
	if (r === "") throw Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
	return /* @__PURE__ */ (0, U.jsx)(gl, {
		scope: n,
		value: r,
		disabled: i,
		textId: h,
		isSelected: l,
		onItemTextChange: H.useCallback((e) => {
			d((t) => t || (e?.textContent ?? "").trim());
		}, []),
		children: /* @__PURE__ */ (0, U.jsx)(Oc.ItemSlot, {
			scope: n,
			value: r,
			disabled: i,
			textValue: u,
			children: /* @__PURE__ */ (0, U.jsx)(j.div, {
				role: "option",
				"aria-labelledby": h,
				"data-highlighted": f ? "" : void 0,
				"aria-selected": l && f,
				"data-state": l ? "checked" : "unchecked",
				"aria-disabled": i || void 0,
				"data-disabled": i ? "" : void 0,
				tabIndex: i ? void 0 : -1,
				...o,
				ref: m,
				onFocus: V(o.onFocus, () => p(!0)),
				onBlur: V(o.onBlur, () => p(!1)),
				onClick: V(o.onClick, () => {
					g.current !== "mouse" && _();
				}),
				onPointerUp: V(o.onPointerUp, () => {
					g.current === "mouse" && _();
				}),
				onPointerDown: V(o.onPointerDown, (e) => {
					g.current = e.pointerType;
				}),
				onPointerMove: V(o.onPointerMove, (e) => {
					g.current = e.pointerType, i ? c.onItemLeave?.() : g.current === "mouse" && e.currentTarget.focus({ preventScroll: !0 });
				}),
				onPointerLeave: V(o.onPointerLeave, (e) => {
					e.currentTarget === document.activeElement && c.onItemLeave?.();
				}),
				onKeyDown: V(o.onKeyDown, (e) => {
					c.searchRef?.current !== "" && e.key === " " || (Ec.includes(e.key) && _(), e.key === " " && e.preventDefault());
				})
			})
		})
	});
});
vl.displayName = hl;
var yl = "SelectItemText", bl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, className: r, style: i, ...a } = e, o = Fc(yl, n), s = Zc(yl, n), c = _l(yl, n), l = Lc(yl, n), [u, d] = H.useState(null), f = S(t, (e) => d(e), c.onItemTextChange, (e) => s.itemTextRefCallback?.(e, c.value, c.disabled)), p = u?.textContent, m = H.useMemo(() => /* @__PURE__ */ (0, U.jsx)("option", {
		value: c.value,
		disabled: c.disabled,
		children: p
	}, c.value), [
		c.disabled,
		c.value,
		p
	]), { onNativeOptionAdd: h, onNativeOptionRemove: g } = l;
	return ce(() => (h(m), () => g(m)), [
		h,
		g,
		m
	]), /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(j.span, {
		id: c.textId,
		...a,
		ref: f
	}), c.isSelected && o.valueNode && !o.valueNodeHasChildren ? Ir.createPortal(a.children, o.valueNode) : null] });
});
bl.displayName = yl;
var xl = "SelectItemIndicator", Sl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e;
	return _l(xl, n).isSelected ? /* @__PURE__ */ (0, U.jsx)(j.span, {
		"aria-hidden": !0,
		...r,
		ref: t
	}) : null;
});
Sl.displayName = xl;
var Cl = "SelectScrollUpButton", wl = H.forwardRef((e, t) => {
	let n = Zc(Cl, e.__scopeSelect), r = ol(Cl, e.__scopeSelect), [i, a] = H.useState(!1), o = S(t, r.onScrollButtonChange);
	return ce(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				a(t.scrollTop > 0);
			}, t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, U.jsx)(Dl, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop -= t.offsetHeight);
		}
	}) : null;
});
wl.displayName = Cl;
var Tl = "SelectScrollDownButton", El = H.forwardRef((e, t) => {
	let n = Zc(Tl, e.__scopeSelect), r = ol(Tl, e.__scopeSelect), [i, a] = H.useState(!1), o = S(t, r.onScrollButtonChange);
	return ce(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollHeight - t.clientHeight;
				a(Math.ceil(t.scrollTop) < e);
			}, t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, U.jsx)(Dl, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop += t.offsetHeight);
		}
	}) : null;
});
El.displayName = Tl;
var Dl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, onAutoScroll: r, ...i } = e, a = Zc("SelectScrollButton", n), o = H.useRef(null), s = kc(n), c = H.useCallback(() => {
		o.current !== null && (window.clearInterval(o.current), o.current = null);
	}, []);
	return H.useEffect(() => () => c(), [c]), ce(() => {
		s().find((e) => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
	}, [s]), /* @__PURE__ */ (0, U.jsx)(j.div, {
		"aria-hidden": !0,
		...i,
		ref: t,
		style: {
			flexShrink: 0,
			...i.style
		},
		onPointerDown: V(i.onPointerDown, () => {
			o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerMove: V(i.onPointerMove, () => {
			a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerLeave: V(i.onPointerLeave, () => {
			c();
		})
	});
}), Ol = "SelectSeparator", kl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e;
	return /* @__PURE__ */ (0, U.jsx)(j.div, {
		"aria-hidden": !0,
		...r,
		ref: t
	});
});
kl.displayName = Ol;
var Al = "SelectArrow", jl = H.forwardRef((e, t) => {
	let { __scopeSelect: n, ...r } = e, i = Nc(n), a = Fc(Al, n), o = Zc(Al, n);
	return a.open && o.position === "popper" ? /* @__PURE__ */ (0, U.jsx)(xi, {
		...i,
		...r,
		ref: t
	}) : null;
});
jl.displayName = Al;
var Ml = "SelectBubbleInput", Nl = H.forwardRef(({ __scopeSelect: e, value: t, ...n }, r) => {
	let i = H.useRef(null), a = S(r, i), o = Ft(t);
	return H.useEffect(() => {
		let e = i.current;
		if (!e) return;
		let n = window.HTMLSelectElement.prototype, r = Object.getOwnPropertyDescriptor(n, "value").set;
		if (o !== t && r) {
			let n = new Event("change", { bubbles: !0 });
			r.call(e, t), e.dispatchEvent(n);
		}
	}, [o, t]), /* @__PURE__ */ (0, U.jsx)(j.select, {
		...n,
		style: {
			...ut,
			...n.style
		},
		ref: a,
		defaultValue: t
	});
});
Nl.displayName = Ml;
function Pl(e) {
	return e === "" || e === void 0;
}
function Fl(e) {
	let t = fe(e), n = H.useRef(""), r = H.useRef(0), i = H.useCallback((e) => {
		let i = n.current + e;
		t(i), (function e(t) {
			n.current = t, window.clearTimeout(r.current), t !== "" && (r.current = window.setTimeout(() => e(""), 1e3));
		})(i);
	}, [t]), a = H.useCallback(() => {
		n.current = "", window.clearTimeout(r.current);
	}, []);
	return H.useEffect(() => () => window.clearTimeout(r.current), []), [
		n,
		i,
		a
	];
}
function Il(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = Ll(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
function Ll(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
var Rl = Rc, K = Bc, zl = Hc, q = Wc, J = Kc, Y = Jc, Bl = cl, Vl = vl, Hl = bl, Ul = Sl, Wl = wl, Gl = El;
//#endregion
//#region src/pages/ThankYou.jsx
function Kl() {
	let e = s(), { company: t, letter: n, api_key: r, meetingId: i, role: a, name: o } = O().state || {};
	return /* @__PURE__ */ (0, U.jsx)("div", {
		className: "min-h-screen bg-[#F7F8FA] flex flex-col items-center justify-center p-6",
		children: /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "max-w-md w-full bg-white rounded-2xl shadow-[0_8px_30px_rgba(15,23,42,0.04)] border border-slate-200/80 p-8 text-center space-y-6",
			children: [
				/* @__PURE__ */ (0, U.jsx)("div", {
					className: "w-14 h-14 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center mx-auto text-[#162B66]",
					children: /* @__PURE__ */ (0, U.jsx)(F, { className: "w-7 h-7" })
				}),
				/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, U.jsx)("h1", {
						className: "text-2xl font-semibold text-slate-900 tracking-tight",
						children: "You left the Huddle"
					}), /* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-sm text-slate-500 leading-relaxed",
						children: "The meeting has ended for you. You can rejoin the room or return to your workspace."
					})]
				}),
				/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex flex-col sm:flex-row gap-2.5 w-full pt-2",
					children: [i && /* @__PURE__ */ (0, U.jsxs)(T, {
						variant: "outline",
						onClick: () => {
							e(t && n && r ? `/${t}/${n}/${r}/room/${i}?name=${encodeURIComponent(o || "Guest")}&role=${a || "guest"}` : `/room/${i}?name=${encodeURIComponent(o || "Guest")}&role=${a || "guest"}`);
						},
						className: "flex-1 bg-white hover:bg-slate-50 text-slate-700 border-slate-200 h-11 rounded-xl font-medium transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, U.jsx)(f, { size: 16 }), "Join Again"]
					}), /* @__PURE__ */ (0, U.jsxs)(T, {
						onClick: () => {
							localStorage.getItem("token") ? e("/dashboard") : e("/");
						},
						className: "flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-11 rounded-xl font-medium transition-colors text-sm flex items-center justify-center gap-2 cursor-pointer",
						children: [/* @__PURE__ */ (0, U.jsx)(Ye, { size: 16 }), "Return to Home"]
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/MeetingRoom/index.jsx
var ql = `${window.location.protocol === "https:" ? "wss:" : "ws:"}//${window.location.host}`, Jl = "/api/meetings", Yl = [
	"Rahul",
	"Anika",
	"James",
	"Priya",
	"Michael",
	"Fatima",
	"Kevin",
	"Sofia",
	"John",
	"Emma",
	"David",
	"Sophia",
	"Chris",
	"Olivia",
	"Daniel",
	"Mia",
	"Ethan",
	"Lily",
	"Noah",
	"Ava"
], Xl = () => {
	let [e, n] = (0, H.useState)(!1), [r, i] = (0, H.useState)(!1), [a, o] = (0, H.useState)(!1), [s, c] = (0, H.useState)(!1), [l, u] = (0, H.useState)(!1), [d, f] = (0, H.useState)(!1), [p, m] = (0, H.useState)(!1), [h, g] = (0, H.useState)({}), _ = Object.values(h), [v, x] = (0, H.useState)(0), [S, C] = (0, H.useState)([]), w = (0, H.useRef)({}), T = (0, H.useRef)(null), [E, O] = (0, H.useState)(0), [k, j] = (0, H.useState)(!1), [M, ee] = (0, H.useState)(!0), [N, P] = (0, H.useState)(!0), { meeting_id: F } = t(), I = F || "b40842cc-954a-4bc1-a9da-9036a03e7657", [te] = D(), L = te.get("name") || "Andaya", R = L, [z] = (0, H.useState)(() => typeof crypto < "u" && crypto.randomUUID ? `u-${crypto.randomUUID().slice(0, 8)}` : `u-${Date.now().toString(36)}`), B = (0, H.useRef)(null), ne = (0, H.useRef)(null), ae = (0, H.useRef)(null), [oe, se] = (0, H.useState)([]), [ce, le] = (0, H.useState)({}), [ue, de] = (0, H.useState)({}), [fe, pe] = (0, H.useState)({}), [he, _e] = (0, H.useState)([]), ve = (0, H.useRef)({}), ye = (e) => {
		let t = e.identity, n = ve.current[t];
		n || (n = new MediaStream(), ve.current[t] = n);
		let r = [];
		e.trackPublications.forEach((e) => {
			e.track && e.track.mediaStreamTrack && r.push(e.track.mediaStreamTrack);
		});
		let i = n.getTracks();
		i.forEach((e) => {
			r.includes(e) || n.removeTrack(e);
		}), r.forEach((e) => {
			i.includes(e) || n.addTrack(e);
		}), n.getTracks().length === 0 ? (delete ve.current[t], se((e) => e.filter((e) => e.peerId !== t)), le((e) => {
			let n = { ...e };
			return delete n[t], n;
		})) : (se((e) => e.some((e) => e.peerId === t) ? e.map((e) => e.peerId === t ? {
			peerId: t,
			stream: n
		} : e) : [...e, {
			peerId: t,
			stream: n
		}]), le((n) => {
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
	}, xe = async (e, t, n) => {
		try {
			await y.post("/api/meetings/participant/update/", {
				user_id: z,
				meeting_id: I,
				username: R,
				mic_on: e,
				video_on: t,
				hand_raised: n
			}), console.log("Database State Updated successfully.");
		} catch (e) {
			console.error("Update Error:", e);
		}
	}, Ce = async () => {
		try {
			let e = (await y.get(`${Jl}/participant/${I}/${z}/`)).data.data;
			if (e) return ee(e.mic_on), P(e.video_on), m(!1), xe(e.mic_on, e.video_on, !1), e;
		} catch (e) {
			e.response && e.response.status === 404 ? (console.log("New participant! Initializing local UI with default states."), xe(!0, !0, !1)) : console.error("Failed to fetch participant state:", e);
		}
		return {
			mic_on: !0,
			video_on: !0
		};
	}, we = (0, H.useRef)(Ce);
	(0, H.useEffect)(() => {
		we.current = Ce;
	}), (0, H.useEffect)(() => {
		let e = !0, t = new A({
			adaptiveStream: !0,
			dynacast: !0,
			publishDefaults: {
				videoSimulcastLayers: [
					re.h1080,
					re.h720,
					re.h360
				],
				videoEncoding: {
					maxBitrate: 3e6,
					maxFramerate: 30
				}
			}
		});
		return ae.current = t, (async () => {
			try {
				let n = !0, r = !0;
				try {
					let e = await we.current();
					n = e.mic_on, r = e.video_on;
				} catch (e) {
					console.warn("Failed to fetch initial participant state:", e);
				}
				let i = "", a = "";
				try {
					let e = await y.post("/api/meetings/token/", {
						meeting_id: I,
						user_id: z,
						name: L,
						role: "participant"
					});
					i = e.data.token, a = e.data.url;
				} catch (e) {
					console.warn("Failed to fetch LiveKit token from backend:", e);
				}
				if (!e) return;
				if (a && i) try {
					let e = (e, t) => {
						e.kind === "audio" ? de((n) => ({
							...n,
							[t.identity]: !e.isMuted
						})) : e.kind === "video" && pe((n) => ({
							...n,
							[t.identity]: !e.isMuted
						}));
					};
					t.on(ie.TrackSubscribed, (t, n, r) => {
						ye(r), e(n, r);
					}), t.on(ie.TrackUnsubscribed, (e, t, n) => {
						ye(n);
					}), t.on(ie.TrackMuted, (t, n) => {
						e(t, n);
					}), t.on(ie.TrackUnmuted, (t, n) => {
						e(t, n);
					}), t.on(ie.ParticipantConnected, (e) => {
						ye(e);
					}), t.on(ie.ParticipantDisconnected, (e) => {
						delete ve.current[e.identity], se((t) => t.filter((t) => t.peerId !== e.identity)), le((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						}), de((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						}), pe((t) => {
							let n = { ...t };
							return delete n[e.identity], n;
						});
					}), await t.connect(a, i), console.log("LiveKit Room Connected:", t.name);
					try {
						await t.localParticipant.setMicrophoneEnabled(n);
					} catch (e) {
						console.warn("Could not enable microphone:", e), ee(!1), b.error("Microphone in use by another application.");
					}
					try {
						await t.localParticipant.setCameraEnabled(r);
					} catch (e) {
						console.warn("Could not enable camera:", e), P(!1), b.error("Camera in use by another application.");
					}
					let o = new MediaStream();
					for (let e of t.localParticipant.videoTrackPublications.values()) e.track?.mediaStreamTrack && o.addTrack(e.track.mediaStreamTrack);
					for (let e of t.localParticipant.audioTrackPublications.values()) e.track?.mediaStreamTrack && o.addTrack(e.track.mediaStreamTrack);
					ne.current = o, B.current && (B.current.srcObject = o);
					return;
				} catch (e) {
					console.error("LiveKit connection attempt failed:", e);
				}
			} catch (e) {
				console.error("Critical failure during connectRoom:", e), b.error("Failed to join meeting room.");
			}
		})(), () => {
			e = !1, t.disconnect(), ae.current === t && (ae.current = null);
		};
	}, [
		I,
		z,
		L
	]), (0, H.useEffect)(() => {
		if (!I) return;
		let e = null, t = null, n = 0, r = !1, i = null, a = () => {
			if (r) return;
			let o = `${ql}/ws/participants/${I}/`;
			e = new WebSocket(o), T.current = e, e.onopen = () => {
				if (r) {
					e.close();
					return;
				}
				console.log("[ParticipantWS] Connected:", o), n = 0, i &&= (b.success("Reconnected to meeting!", { id: i }), null), e.send(JSON.stringify({
					type: "participant_join",
					name: L,
					user_id: z
				}));
			}, e.onmessage = (e) => {
				if (!r) try {
					let t = JSON.parse(e.data);
					t.event === "countUpdate" && typeof t.count == "number" && x(t.count), t.type === "participant_list" && (console.log("Live Grid Update:", t.participants), _e(t.participants), le((e) => {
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
				if (!r) if (console.log("[ParticipantWS] closed:", e.code, e.reason), T.current = null, n < 10) {
					n++;
					let e = Math.min(1e3 * 2 ** n, 1e4);
					console.log(`[ParticipantWS] Retrying connection in ${e}ms (Attempt ${n}/10)`), i ||= b.loading("Connection lost. Reconnecting...", { id: "ws-reconnect-part" }), t = setTimeout(a, e);
				} else i ? b.error("Failed to connect to meeting. Please refresh the page.", { id: i }) : b.error("Failed to connect to meeting. Please refresh the page.");
			};
		};
		return a(), () => {
			r = !0, t && clearTimeout(t), e && (e.readyState === WebSocket.OPEN || e.readyState === WebSocket.CONNECTING) && e.close(), T.current = null, i && b.dismiss(i);
		};
	}, [
		I,
		L,
		z
	]);
	let Te = async () => {
		let e = !M;
		if (ee(e), ae.current && ae.current.state === "connected") try {
			await ae.current.localParticipant.setMicrophoneEnabled(e);
		} catch (t) {
			console.warn("Failed to toggle mic:", t), ee(!e), b.error("Microphone in use by another application.");
			return;
		}
		ne.current && ne.current.getAudioTracks().forEach((t) => {
			t.enabled = e;
		}), xe(e, N, p);
	}, V = async () => {
		let e = !N;
		if (P(e), ae.current && ae.current.state === "connected") try {
			await ae.current.localParticipant.setCameraEnabled(e);
		} catch (t) {
			console.warn("Failed to toggle camera:", t), P(!e), b.error("Camera in use by another application.");
			return;
		}
		ne.current && ne.current.getVideoTracks().forEach((t) => {
			t.enabled = e;
		}), xe(M, e, p);
	}, Ee = (e) => `${Math.floor(e / 60)}:${(e % 60).toString().padStart(2, "0")}`, De = (e, t) => {
		let n = `${e}-${Date.now()}`;
		C((r) => [...r.filter((t) => t.uid !== e), {
			id: n,
			uid: e,
			name: t
		}]), w.current[e] && clearTimeout(w.current[e]), w.current[e] = setTimeout(() => {
			C((t) => t.filter((t) => t.uid !== e)), delete w.current[e];
		}, 4e3);
	};
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "h-screen w-screen bg-[#f4f4f5] flex flex-col overflow-hidden font-sans",
		children: [
			/* @__PURE__ */ (0, U.jsx)("div", {
				className: "absolute bottom-24 left-1/2 -translate-x-1/2 z-50 flex flex-col-reverse items-center gap-3 pointer-events-none",
				children: S.map((e) => /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-3 bg-white/95 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.18)] rounded-2xl px-5 py-3",
					style: { animation: "handRaiseIn 0.4s cubic-bezier(0.34,1.56,0.64,1) both" },
					children: [/* @__PURE__ */ (0, U.jsx)("span", {
						className: "text-2xl animate-hand-wave",
						children: "✋"
					}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-sm font-bold text-slate-800 leading-tight",
						children: e.name === "You" ? "You raised your hand" : `${e.name} raised their hand`
					}), /* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-[11px] text-slate-400 mt-0.5",
						children: "Everyone can see this"
					})] })]
				}, e.id))
			}),
			/* @__PURE__ */ (0, U.jsx)(ge, {
				isRecording: d,
				setIsRecording: f,
				recordingStopped: k,
				setRecordingStopped: j,
				recordingTime: E,
				setRecordingTime: O,
				formatTime: Ee
			}),
			/* @__PURE__ */ (0, U.jsxs)("main", {
				className: "flex-1 p-4 flex gap-4 min-h-0 overflow-hidden",
				children: [/* @__PURE__ */ (0, U.jsx)(be, {
					showParticipantsGrid: s,
					setShowParticipantsGrid: c,
					showHandRaise: e,
					showParticipants: r,
					showMenuPage: l,
					setShowParticipants: i,
					setShowHandRaise: n,
					setShowMenuPage: u,
					participantMembers: Yl,
					participantName: L,
					localVideoRef: B,
					isVideoOn: N,
					isMicOn: M,
					remoteMicStates: ue,
					remoteVideoStates: fe,
					remoteStreams: oe,
					roomPeers: ce,
					handRaiseCount: v,
					liveParticipants: he,
					userId: z
				}), /* @__PURE__ */ (0, U.jsx)(Se, {
					showHandRaise: e,
					setShowHandRaise: n,
					showParticipants: r,
					setShowParticipants: i,
					showParticipantsGrid: s,
					setShowParticipantsGrid: c,
					showMenuPage: l,
					setShowMenuPage: u,
					showAddParticipant: a,
					setShowAddParticipant: o,
					handRaiseMembers: _,
					participantMembers: Yl,
					setShowParticipantsGridDirect: c,
					liveParticipants: he,
					userId: z,
					participantName: L,
					meetingId: I
				})]
			}),
			/* @__PURE__ */ (0, U.jsx)(me, {
				isMicOn: M,
				toggleMic: Te,
				isVideoOn: N,
				toggleVideo: V,
				isHandRaised: p,
				toggleHandRaise: () => {
					let e = !p;
					m(e), g((t) => {
						let n = { ...t };
						return e ? (n[z] = R, De(z, "You")) : (delete n[z], C((e) => e.filter((e) => e.uid !== z)), w.current[z] && (clearTimeout(w.current[z]), delete w.current[z])), x(Object.keys(n).length), n;
					}), xe(M, N, e);
				},
				showMenuPage: l,
				setShowMenuPage: u,
				setShowParticipants: i,
				setShowHandRaise: n,
				onAddParticipantsClick: () => {
					o(!0), i(!1), n(!1), u(!1);
				}
			})
		]
	});
};
//#endregion
//#region src/components/huddle/SessionCard.jsx
function Zl({ session: e, isSelected: t, onToggleSelect: n, onOpenTranscript: r, onOpenSummary: i }) {
	let a = s();
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors",
		children: [
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex justify-between items-center mb-2",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2.5",
					children: [n && /* @__PURE__ */ (0, U.jsx)("input", {
						type: "checkbox",
						checked: t || !1,
						onChange: n,
						onClick: (e) => e.stopPropagation(),
						className: "w-4 h-4 rounded border-slate-300 text-[#162B66] focus:ring-[#162B66]/20 cursor-pointer"
					}), /* @__PURE__ */ (0, U.jsx)("span", {
						className: "text-[11px] font-medium text-slate-500 tracking-wide",
						children: e.project
					})]
				}), e.status === "Ongoing" && /* @__PURE__ */ (0, U.jsxs)("span", {
					className: "text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 border border-emerald-200/60",
					children: [/* @__PURE__ */ (0, U.jsx)("span", { className: "w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" }), "Live"]
				})]
			}),
			/* @__PURE__ */ (0, U.jsx)("h2", {
				className: "text-base font-semibold text-slate-900 mb-1",
				children: e.title
			}),
			/* @__PURE__ */ (0, U.jsx)("p", {
				className: "text-sm text-slate-500 leading-relaxed mb-4",
				children: e.description
			}),
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center justify-between text-xs text-slate-500 mb-4",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex -space-x-1.5",
							children: [/* @__PURE__ */ (0, U.jsx)("img", {
								src: "/avatars/avatar1.png",
								alt: "participant",
								className: "w-5 h-5 rounded-full ring-2 ring-white object-cover",
								onError: (e) => {
									e.target.src = "https://i.pravatar.cc/50?u=1";
								}
							}), /* @__PURE__ */ (0, U.jsx)("img", {
								src: "/avatars/avatar2.png",
								alt: "participant",
								className: "w-5 h-5 rounded-full ring-2 ring-white object-cover",
								onError: (e) => {
									e.target.src = "https://i.pravatar.cc/50?u=2";
								}
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("span", {
							className: "bg-slate-100 text-slate-600 text-[11px] font-medium px-2 py-0.5 rounded-full tabular-nums",
							children: ["+", e.participants]
						}),
						/* @__PURE__ */ (0, U.jsx)("span", {
							className: "text-slate-400 tabular-nums",
							children: e.time
						})
					]
				}), (e.status === "Scheduled" || e.status === "Completed") && e.date && /* @__PURE__ */ (0, U.jsx)("span", {
					className: "text-slate-400 font-medium tabular-nums",
					children: e.date
				})]
			}),
			/* @__PURE__ */ (0, U.jsxs)("div", { children: [
				e.status === "Ongoing" && /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex gap-2 items-center w-full",
					children: [/* @__PURE__ */ (0, U.jsx)("button", {
						onClick: () => {
							e.isDatabase && e.link ? a(e.link) : a("/meeting");
						},
						className: "flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-9 rounded-xl text-xs font-medium transition-colors cursor-pointer",
						children: "Join Room"
					}), e.title === "Instant Huddle" && /* @__PURE__ */ (0, U.jsx)("button", {
						onClick: async () => {
							let t = `${window.location.origin}${e.link}`;
							try {
								await navigator.clipboard.writeText(t), g.success("Link copied");
							} catch {
								g.error("Failed to copy link");
							}
							navigator.share && navigator.share({
								title: "Join my Huddle Meeting",
								text: "Click the link to join my huddle meeting",
								url: t
							}).catch(console.warn);
						},
						className: "shrink-0 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-xl transition-colors cursor-pointer flex items-center justify-center h-9 w-9",
						title: "Share meeting link",
						children: /* @__PURE__ */ (0, U.jsx)(rt, { className: "size-4" })
					})]
				}),
				e.status === "Scheduled" && e.date && /* @__PURE__ */ (0, U.jsxs)("p", {
					className: "text-slate-400 text-xs",
					children: ["Scheduled for ", e.date]
				}),
				e.status === "Completed" && /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2 flex-wrap pt-1",
					children: [
						/* @__PURE__ */ (0, U.jsxs)("button", {
							onClick: () => i(e),
							className: "h-8 px-3 rounded-lg bg-indigo-50/70 hover:bg-indigo-100/80 text-[#162B66] text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, U.jsx)(M, { className: "w-3.5 h-3.5" }), "AI Summary"]
						}),
						/* @__PURE__ */ (0, U.jsxs)("button", {
							onClick: () => r(e),
							className: "h-8 px-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, U.jsx)(qe, { className: "w-3.5 h-3.5 text-slate-500" }), "View Transcript"]
						}),
						/* @__PURE__ */ (0, U.jsxs)("button", {
							className: "h-8 px-3 rounded-lg bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer",
							children: [/* @__PURE__ */ (0, U.jsx)(et, { className: "w-3.5 h-3.5 text-slate-500" }), "View Recording"]
						})
					]
				})
			] })
		]
	});
}
//#endregion
//#region src/components/ui/dropdown-menu.jsx
function Ql({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(is, {
		"data-slot": "dropdown-menu",
		...e
	});
}
function $l({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(as, {
		"data-slot": "dropdown-menu-trigger",
		...e
	});
}
function eu({ className: e, align: t = "start", sideOffset: n = 4, ...r }) {
	return /* @__PURE__ */ (0, U.jsx)(os, { children: /* @__PURE__ */ (0, U.jsx)(ss, {
		"data-slot": "dropdown-menu-content",
		sideOffset: n,
		align: t,
		className: w("z-50 max-h-(--radix-dropdown-menu-content-available-height) w-(--radix-dropdown-menu-trigger-width) min-w-32 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:overflow-hidden data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
		...r
	}) });
}
function tu({ className: e, inset: t, variant: n = "default", ...r }) {
	return /* @__PURE__ */ (0, U.jsx)(cs, {
		"data-slot": "dropdown-menu-item",
		"data-inset": t,
		"data-variant": n,
		className: w("group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-inset:pl-7 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 data-[variant=destructive]:*:[svg]:text-destructive", e),
		...r
	});
}
//#endregion
//#region src/components/ui/select.jsx
function nu({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(Rl, {
		"data-slot": "select",
		...e
	});
}
function ru({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(zl, {
		"data-slot": "select-value",
		...e
	});
}
function iu({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, U.jsxs)(K, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: w("flex w-fit items-center justify-between gap-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:border-blue-500 focus-visible:ring-3 focus-visible:ring-blue-500/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-red-500 aria-invalid:ring-3 aria-invalid:ring-red-500/20 data-placeholder:text-slate-500 data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 dark:bg-slate-900/30 dark:hover:bg-slate-900/50 dark:aria-invalid:border-red-500/50 dark:aria-invalid:ring-red-500/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...r,
		children: [n, /* @__PURE__ */ (0, U.jsx)(q, {
			asChild: !0,
			children: /* @__PURE__ */ (0, U.jsx)(z, { className: "pointer-events-none size-4 text-muted-foreground" })
		})]
	});
}
function au({ className: e, children: t, position: n = "item-aligned", align: r = "center", ...i }) {
	return /* @__PURE__ */ (0, U.jsx)(J, { children: /* @__PURE__ */ (0, U.jsxs)(Y, {
		"data-slot": "select-content",
		"data-align-trigger": n === "item-aligned",
		className: w("relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) mt-2 overflow-x-hidden overflow-y-auto rounded-lg bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-50 border border-slate-200 dark:border-slate-800 shadow-md ring-1 ring-foreground/10 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
		position: n,
		align: r,
		...i,
		children: [
			/* @__PURE__ */ (0, U.jsx)(su, {}),
			/* @__PURE__ */ (0, U.jsx)(Bl, {
				"data-position": n,
				className: w("data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)", n === "popper" && ""),
				children: t
			}),
			/* @__PURE__ */ (0, U.jsx)(cu, {})
		]
	}) });
}
function ou({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, U.jsxs)(Vl, {
		"data-slot": "select-item",
		className: w("relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none focus:bg-slate-100 dark:focus:bg-slate-800 focus:text-slate-900 dark:focus:text-slate-50 not-data-[variant=destructive]:focus:**:text-slate-900 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, U.jsx)("span", {
			className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center",
			children: /* @__PURE__ */ (0, U.jsx)(Ul, { children: /* @__PURE__ */ (0, U.jsx)(De, { className: "pointer-events-none" }) })
		}), /* @__PURE__ */ (0, U.jsx)(Hl, { children: t })]
	});
}
function su({ className: e, ...t }) {
	return /* @__PURE__ */ (0, U.jsx)(Wl, {
		"data-slot": "select-scroll-up-button",
		className: w("z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, U.jsx)(Ue, {})
	});
}
function cu({ className: e, ...t }) {
	return /* @__PURE__ */ (0, U.jsx)(Gl, {
		"data-slot": "select-scroll-down-button",
		className: w("z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4", e),
		...t,
		children: /* @__PURE__ */ (0, U.jsx)(z, {})
	});
}
//#endregion
//#region node_modules/date-fns/constants.js
var lu = 365.2425, uu = 6048e5, du = 864e5, fu = 3600 * 24;
fu * 7, fu * lu / 12 * 3;
var pu = Symbol.for("constructDateFrom");
//#endregion
//#region node_modules/date-fns/constructFrom.js
function X(e, t) {
	return typeof e == "function" ? e(t) : e && typeof e == "object" && pu in e ? e[pu](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
}
//#endregion
//#region node_modules/date-fns/toDate.js
function mu(e, t) {
	return X(t || e, e);
}
//#endregion
//#region node_modules/date-fns/addDays.js
function hu(e, t, n) {
	let r = mu(e, n?.in);
	return isNaN(t) ? X(n?.in || e, NaN) : (t && r.setDate(r.getDate() + t), r);
}
//#endregion
//#region node_modules/date-fns/addMonths.js
function gu(e, t, n) {
	let r = mu(e, n?.in);
	if (isNaN(t)) return X(n?.in || e, NaN);
	if (!t) return r;
	let i = r.getDate(), a = X(n?.in || e, r.getTime());
	return a.setMonth(r.getMonth() + t + 1, 0), i >= a.getDate() ? a : (r.setFullYear(a.getFullYear(), a.getMonth(), i), r);
}
//#endregion
//#region node_modules/date-fns/_lib/defaultOptions.js
var _u = {};
function vu() {
	return _u;
}
//#endregion
//#region node_modules/date-fns/startOfWeek.js
function yu(e, t) {
	let n = vu(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = mu(e, t?.in), a = i.getDay(), o = (a < r ? 7 : 0) + a - r;
	return i.setDate(i.getDate() - o), i.setHours(0, 0, 0, 0), i;
}
//#endregion
//#region node_modules/date-fns/startOfISOWeek.js
function bu(e, t) {
	return yu(e, {
		...t,
		weekStartsOn: 1
	});
}
//#endregion
//#region node_modules/date-fns/getISOWeekYear.js
function xu(e, t) {
	let n = mu(e, t?.in), r = n.getFullYear(), i = X(n, 0);
	i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0);
	let a = bu(i), o = X(n, 0);
	o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0);
	let s = bu(o);
	return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
}
//#endregion
//#region node_modules/date-fns/_lib/getTimezoneOffsetInMilliseconds.js
function Su(e) {
	let t = mu(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
	return n.setUTCFullYear(t.getFullYear()), e - +n;
}
//#endregion
//#region node_modules/date-fns/_lib/normalizeDates.js
function Cu(e, ...t) {
	let n = X.bind(null, e || t.find((e) => typeof e == "object"));
	return t.map(n);
}
//#endregion
//#region node_modules/date-fns/startOfDay.js
function wu(e, t) {
	let n = mu(e, t?.in);
	return n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/date-fns/differenceInCalendarDays.js
function Tu(e, t, n) {
	let [r, i] = Cu(n?.in, e, t), a = wu(r), o = wu(i), s = +a - Su(a), c = +o - Su(o);
	return Math.round((s - c) / du);
}
//#endregion
//#region node_modules/date-fns/startOfISOWeekYear.js
function Eu(e, t) {
	let n = xu(e, t), r = X(t?.in || e, 0);
	return r.setFullYear(n, 0, 4), r.setHours(0, 0, 0, 0), bu(r);
}
//#endregion
//#region node_modules/date-fns/addWeeks.js
function Du(e, t, n) {
	return hu(e, t * 7, n);
}
//#endregion
//#region node_modules/date-fns/addYears.js
function Ou(e, t, n) {
	return gu(e, t * 12, n);
}
//#endregion
//#region node_modules/date-fns/max.js
function ku(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = X.bind(null, e));
		let t = mu(e, r);
		(!n || n < t || isNaN(+t)) && (n = t);
	}), X(r, n || NaN);
}
//#endregion
//#region node_modules/date-fns/min.js
function Au(e, t) {
	let n, r = t?.in;
	return e.forEach((e) => {
		!r && typeof e == "object" && (r = X.bind(null, e));
		let t = mu(e, r);
		(!n || n > t || isNaN(+t)) && (n = t);
	}), X(r, n || NaN);
}
//#endregion
//#region node_modules/date-fns/isSameDay.js
function ju(e, t, n) {
	let [r, i] = Cu(n?.in, e, t);
	return +wu(r) == +wu(i);
}
//#endregion
//#region node_modules/date-fns/isDate.js
function Mu(e) {
	return e instanceof Date || typeof e == "object" && Object.prototype.toString.call(e) === "[object Date]";
}
//#endregion
//#region node_modules/date-fns/isValid.js
function Nu(e) {
	return !(!Mu(e) && typeof e != "number" || isNaN(+mu(e)));
}
//#endregion
//#region node_modules/date-fns/differenceInCalendarMonths.js
function Pu(e, t, n) {
	let [r, i] = Cu(n?.in, e, t), a = r.getFullYear() - i.getFullYear(), o = r.getMonth() - i.getMonth();
	return a * 12 + o;
}
//#endregion
//#region node_modules/date-fns/endOfMonth.js
function Fu(e, t) {
	let n = mu(e, t?.in), r = n.getMonth();
	return n.setFullYear(n.getFullYear(), r + 1, 0), n.setHours(23, 59, 59, 999), n;
}
//#endregion
//#region node_modules/date-fns/_lib/normalizeInterval.js
function Iu(e, t) {
	let [n, r] = Cu(e, t.start, t.end);
	return {
		start: n,
		end: r
	};
}
//#endregion
//#region node_modules/date-fns/eachMonthOfInterval.js
function Lu(e, t) {
	let { start: n, end: r } = Iu(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setDate(1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(X(n, o)), o.setMonth(o.getMonth() + s);
	return i ? c.reverse() : c;
}
//#endregion
//#region node_modules/date-fns/startOfMonth.js
function Ru(e, t) {
	let n = mu(e, t?.in);
	return n.setDate(1), n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/date-fns/endOfYear.js
function zu(e, t) {
	let n = mu(e, t?.in), r = n.getFullYear();
	return n.setFullYear(r + 1, 0, 0), n.setHours(23, 59, 59, 999), n;
}
//#endregion
//#region node_modules/date-fns/startOfYear.js
function Bu(e, t) {
	let n = mu(e, t?.in);
	return n.setFullYear(n.getFullYear(), 0, 1), n.setHours(0, 0, 0, 0), n;
}
//#endregion
//#region node_modules/date-fns/eachYearOfInterval.js
function Vu(e, t) {
	let { start: n, end: r } = Iu(t?.in, e), i = +n > +r, a = i ? +n : +r, o = i ? r : n;
	o.setHours(0, 0, 0, 0), o.setMonth(0, 1);
	let s = t?.step ?? 1;
	if (!s) return [];
	s < 0 && (s = -s, i = !i);
	let c = [];
	for (; +o <= a;) c.push(X(n, o)), o.setFullYear(o.getFullYear() + s);
	return i ? c.reverse() : c;
}
//#endregion
//#region node_modules/date-fns/endOfWeek.js
function Hu(e, t) {
	let n = vu(), r = t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn ?? n.weekStartsOn ?? n.locale?.options?.weekStartsOn ?? 0, i = mu(e, t?.in), a = i.getDay(), o = (a < r ? -7 : 0) + 6 - (a - r);
	return i.setDate(i.getDate() + o), i.setHours(23, 59, 59, 999), i;
}
//#endregion
//#region node_modules/date-fns/endOfISOWeek.js
function Uu(e, t) {
	return Hu(e, {
		...t,
		weekStartsOn: 1
	});
}
//#endregion
//#region node_modules/date-fns/locale/en-US/_lib/formatDistance.js
var Wu = {
	lessThanXSeconds: {
		one: "less than a second",
		other: "less than {{count}} seconds"
	},
	xSeconds: {
		one: "1 second",
		other: "{{count}} seconds"
	},
	halfAMinute: "half a minute",
	lessThanXMinutes: {
		one: "less than a minute",
		other: "less than {{count}} minutes"
	},
	xMinutes: {
		one: "1 minute",
		other: "{{count}} minutes"
	},
	aboutXHours: {
		one: "about 1 hour",
		other: "about {{count}} hours"
	},
	xHours: {
		one: "1 hour",
		other: "{{count}} hours"
	},
	xDays: {
		one: "1 day",
		other: "{{count}} days"
	},
	aboutXWeeks: {
		one: "about 1 week",
		other: "about {{count}} weeks"
	},
	xWeeks: {
		one: "1 week",
		other: "{{count}} weeks"
	},
	aboutXMonths: {
		one: "about 1 month",
		other: "about {{count}} months"
	},
	xMonths: {
		one: "1 month",
		other: "{{count}} months"
	},
	aboutXYears: {
		one: "about 1 year",
		other: "about {{count}} years"
	},
	xYears: {
		one: "1 year",
		other: "{{count}} years"
	},
	overXYears: {
		one: "over 1 year",
		other: "over {{count}} years"
	},
	almostXYears: {
		one: "almost 1 year",
		other: "almost {{count}} years"
	}
}, Gu = (e, t, n) => {
	let r, i = Wu[e];
	return r = typeof i == "string" ? i : t === 1 ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix ? n.comparison && n.comparison > 0 ? "in " + r : r + " ago" : r;
};
//#endregion
//#region node_modules/date-fns/locale/_lib/buildFormatLongFn.js
function Ku(e) {
	return (t = {}) => {
		let n = t.width ? String(t.width) : e.defaultWidth;
		return e.formats[n] || e.formats[e.defaultWidth];
	};
}
var qu = {
	date: Ku({
		formats: {
			full: "EEEE, MMMM do, y",
			long: "MMMM do, y",
			medium: "MMM d, y",
			short: "MM/dd/yyyy"
		},
		defaultWidth: "full"
	}),
	time: Ku({
		formats: {
			full: "h:mm:ss a zzzz",
			long: "h:mm:ss a z",
			medium: "h:mm:ss a",
			short: "h:mm a"
		},
		defaultWidth: "full"
	}),
	dateTime: Ku({
		formats: {
			full: "{{date}} 'at' {{time}}",
			long: "{{date}} 'at' {{time}}",
			medium: "{{date}}, {{time}}",
			short: "{{date}}, {{time}}"
		},
		defaultWidth: "full"
	})
}, Ju = {
	lastWeek: "'last' eeee 'at' p",
	yesterday: "'yesterday at' p",
	today: "'today at' p",
	tomorrow: "'tomorrow at' p",
	nextWeek: "eeee 'at' p",
	other: "P"
}, Yu = (e, t, n, r) => Ju[e];
//#endregion
//#region node_modules/date-fns/locale/_lib/buildLocalizeFn.js
function Xu(e) {
	return (t, n) => {
		let r = n?.context ? String(n.context) : "standalone", i;
		if (r === "formatting" && e.formattingValues) {
			let t = e.defaultFormattingWidth || e.defaultWidth, r = n?.width ? String(n.width) : t;
			i = e.formattingValues[r] || e.formattingValues[t];
		} else {
			let t = e.defaultWidth, r = n?.width ? String(n.width) : e.defaultWidth;
			i = e.values[r] || e.values[t];
		}
		let a = e.argumentCallback ? e.argumentCallback(t) : t;
		return i[a];
	};
}
var Zu = {
	ordinalNumber: (e, t) => {
		let n = Number(e), r = n % 100;
		if (r > 20 || r < 10) switch (r % 10) {
			case 1: return n + "st";
			case 2: return n + "nd";
			case 3: return n + "rd";
		}
		return n + "th";
	},
	era: Xu({
		values: {
			narrow: ["B", "A"],
			abbreviated: ["BC", "AD"],
			wide: ["Before Christ", "Anno Domini"]
		},
		defaultWidth: "wide"
	}),
	quarter: Xu({
		values: {
			narrow: [
				"1",
				"2",
				"3",
				"4"
			],
			abbreviated: [
				"Q1",
				"Q2",
				"Q3",
				"Q4"
			],
			wide: [
				"1st quarter",
				"2nd quarter",
				"3rd quarter",
				"4th quarter"
			]
		},
		defaultWidth: "wide",
		argumentCallback: (e) => e - 1
	}),
	month: Xu({
		values: {
			narrow: [
				"J",
				"F",
				"M",
				"A",
				"M",
				"J",
				"J",
				"A",
				"S",
				"O",
				"N",
				"D"
			],
			abbreviated: [
				"Jan",
				"Feb",
				"Mar",
				"Apr",
				"May",
				"Jun",
				"Jul",
				"Aug",
				"Sep",
				"Oct",
				"Nov",
				"Dec"
			],
			wide: [
				"January",
				"February",
				"March",
				"April",
				"May",
				"June",
				"July",
				"August",
				"September",
				"October",
				"November",
				"December"
			]
		},
		defaultWidth: "wide"
	}),
	day: Xu({
		values: {
			narrow: [
				"S",
				"M",
				"T",
				"W",
				"T",
				"F",
				"S"
			],
			short: [
				"Su",
				"Mo",
				"Tu",
				"We",
				"Th",
				"Fr",
				"Sa"
			],
			abbreviated: [
				"Sun",
				"Mon",
				"Tue",
				"Wed",
				"Thu",
				"Fri",
				"Sat"
			],
			wide: [
				"Sunday",
				"Monday",
				"Tuesday",
				"Wednesday",
				"Thursday",
				"Friday",
				"Saturday"
			]
		},
		defaultWidth: "wide"
	}),
	dayPeriod: Xu({
		values: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "morning",
				afternoon: "afternoon",
				evening: "evening",
				night: "night"
			}
		},
		defaultWidth: "wide",
		formattingValues: {
			narrow: {
				am: "a",
				pm: "p",
				midnight: "mi",
				noon: "n",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			abbreviated: {
				am: "AM",
				pm: "PM",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			},
			wide: {
				am: "a.m.",
				pm: "p.m.",
				midnight: "midnight",
				noon: "noon",
				morning: "in the morning",
				afternoon: "in the afternoon",
				evening: "in the evening",
				night: "at night"
			}
		},
		defaultFormattingWidth: "wide"
	})
};
//#endregion
//#region node_modules/date-fns/locale/_lib/buildMatchFn.js
function Qu(e) {
	return (t, n = {}) => {
		let r = n.width, i = r && e.matchPatterns[r] || e.matchPatterns[e.defaultMatchWidth], a = t.match(i);
		if (!a) return null;
		let o = a[0], s = r && e.parsePatterns[r] || e.parsePatterns[e.defaultParseWidth], c = Array.isArray(s) ? ed(s, (e) => e.test(o)) : $u(s, (e) => e.test(o)), l;
		l = e.valueCallback ? e.valueCallback(c) : c, l = n.valueCallback ? n.valueCallback(l) : l;
		let u = t.slice(o.length);
		return {
			value: l,
			rest: u
		};
	};
}
function $u(e, t) {
	for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
}
function ed(e, t) {
	for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
}
//#endregion
//#region node_modules/date-fns/locale/_lib/buildMatchPatternFn.js
function td(e) {
	return (t, n = {}) => {
		let r = t.match(e.matchPattern);
		if (!r) return null;
		let i = r[0], a = t.match(e.parsePattern);
		if (!a) return null;
		let o = e.valueCallback ? e.valueCallback(a[0]) : a[0];
		o = n.valueCallback ? n.valueCallback(o) : o;
		let s = t.slice(i.length);
		return {
			value: o,
			rest: s
		};
	};
}
//#endregion
//#region node_modules/date-fns/locale/en-US.js
var nd = {
	code: "en-US",
	formatDistance: Gu,
	formatLong: qu,
	formatRelative: Yu,
	localize: Zu,
	match: {
		ordinalNumber: td({
			matchPattern: /^(\d+)(th|st|nd|rd)?/i,
			parsePattern: /\d+/i,
			valueCallback: (e) => parseInt(e, 10)
		}),
		era: Qu({
			matchPatterns: {
				narrow: /^(b|a)/i,
				abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
				wide: /^(before christ|before common era|anno domini|common era)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [/^b/i, /^(a|c)/i] },
			defaultParseWidth: "any"
		}),
		quarter: Qu({
			matchPatterns: {
				narrow: /^[1234]/i,
				abbreviated: /^q[1234]/i,
				wide: /^[1234](th|st|nd|rd)? quarter/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: { any: [
				/1/i,
				/2/i,
				/3/i,
				/4/i
			] },
			defaultParseWidth: "any",
			valueCallback: (e) => e + 1
		}),
		month: Qu({
			matchPatterns: {
				narrow: /^[jfmasond]/i,
				abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
				wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^j/i,
					/^f/i,
					/^m/i,
					/^a/i,
					/^m/i,
					/^j/i,
					/^j/i,
					/^a/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				],
				any: [
					/^ja/i,
					/^f/i,
					/^mar/i,
					/^ap/i,
					/^may/i,
					/^jun/i,
					/^jul/i,
					/^au/i,
					/^s/i,
					/^o/i,
					/^n/i,
					/^d/i
				]
			},
			defaultParseWidth: "any"
		}),
		day: Qu({
			matchPatterns: {
				narrow: /^[smtwf]/i,
				short: /^(su|mo|tu|we|th|fr|sa)/i,
				abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
				wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
			},
			defaultMatchWidth: "wide",
			parsePatterns: {
				narrow: [
					/^s/i,
					/^m/i,
					/^t/i,
					/^w/i,
					/^t/i,
					/^f/i,
					/^s/i
				],
				any: [
					/^su/i,
					/^m/i,
					/^tu/i,
					/^w/i,
					/^th/i,
					/^f/i,
					/^sa/i
				]
			},
			defaultParseWidth: "any"
		}),
		dayPeriod: Qu({
			matchPatterns: {
				narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
				any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
			},
			defaultMatchWidth: "any",
			parsePatterns: { any: {
				am: /^a/i,
				pm: /^p/i,
				midnight: /^mi/i,
				noon: /^no/i,
				morning: /morning/i,
				afternoon: /afternoon/i,
				evening: /evening/i,
				night: /night/i
			} },
			defaultParseWidth: "any"
		})
	},
	options: {
		weekStartsOn: 0,
		firstWeekContainsDate: 1
	}
};
//#endregion
//#region node_modules/date-fns/getDayOfYear.js
function rd(e, t) {
	let n = mu(e, t?.in);
	return Tu(n, Bu(n)) + 1;
}
//#endregion
//#region node_modules/date-fns/getISOWeek.js
function id(e, t) {
	let n = mu(e, t?.in), r = bu(n) - +Eu(n);
	return Math.round(r / uu) + 1;
}
//#endregion
//#region node_modules/date-fns/getWeekYear.js
function ad(e, t) {
	let n = mu(e, t?.in), r = n.getFullYear(), i = vu(), a = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? i.firstWeekContainsDate ?? i.locale?.options?.firstWeekContainsDate ?? 1, o = X(t?.in || e, 0);
	o.setFullYear(r + 1, 0, a), o.setHours(0, 0, 0, 0);
	let s = yu(o, t), c = X(t?.in || e, 0);
	c.setFullYear(r, 0, a), c.setHours(0, 0, 0, 0);
	let l = yu(c, t);
	return +n >= +s ? r + 1 : +n >= +l ? r : r - 1;
}
//#endregion
//#region node_modules/date-fns/startOfWeekYear.js
function od(e, t) {
	let n = vu(), r = t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate ?? n.firstWeekContainsDate ?? n.locale?.options?.firstWeekContainsDate ?? 1, i = ad(e, t), a = X(t?.in || e, 0);
	return a.setFullYear(i, 0, r), a.setHours(0, 0, 0, 0), yu(a, t);
}
//#endregion
//#region node_modules/date-fns/getWeek.js
function sd(e, t) {
	let n = mu(e, t?.in), r = yu(n, t) - +od(n, t);
	return Math.round(r / uu) + 1;
}
//#endregion
//#region node_modules/date-fns/_lib/addLeadingZeros.js
function Z(e, t) {
	return (e < 0 ? "-" : "") + Math.abs(e).toString().padStart(t, "0");
}
//#endregion
//#region node_modules/date-fns/_lib/format/lightFormatters.js
var cd = {
	y(e, t) {
		let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
		return Z(t === "yy" ? r % 100 : r, t.length);
	},
	M(e, t) {
		let n = e.getMonth();
		return t === "M" ? String(n + 1) : Z(n + 1, 2);
	},
	d(e, t) {
		return Z(e.getDate(), t.length);
	},
	a(e, t) {
		let n = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.toUpperCase();
			case "aaa": return n;
			case "aaaaa": return n[0];
			default: return n === "am" ? "a.m." : "p.m.";
		}
	},
	h(e, t) {
		return Z(e.getHours() % 12 || 12, t.length);
	},
	H(e, t) {
		return Z(e.getHours(), t.length);
	},
	m(e, t) {
		return Z(e.getMinutes(), t.length);
	},
	s(e, t) {
		return Z(e.getSeconds(), t.length);
	},
	S(e, t) {
		let n = t.length, r = e.getMilliseconds();
		return Z(Math.trunc(r * 10 ** (n - 3)), t.length);
	}
}, ld = {
	am: "am",
	pm: "pm",
	midnight: "midnight",
	noon: "noon",
	morning: "morning",
	afternoon: "afternoon",
	evening: "evening",
	night: "night"
}, ud = {
	G: function(e, t, n) {
		let r = +(e.getFullYear() > 0);
		switch (t) {
			case "G":
			case "GG":
			case "GGG": return n.era(r, { width: "abbreviated" });
			case "GGGGG": return n.era(r, { width: "narrow" });
			default: return n.era(r, { width: "wide" });
		}
	},
	y: function(e, t, n) {
		if (t === "yo") {
			let t = e.getFullYear(), r = t > 0 ? t : 1 - t;
			return n.ordinalNumber(r, { unit: "year" });
		}
		return cd.y(e, t);
	},
	Y: function(e, t, n, r) {
		let i = ad(e, r), a = i > 0 ? i : 1 - i;
		return t === "YY" ? Z(a % 100, 2) : t === "Yo" ? n.ordinalNumber(a, { unit: "year" }) : Z(a, t.length);
	},
	R: function(e, t) {
		return Z(xu(e), t.length);
	},
	u: function(e, t) {
		return Z(e.getFullYear(), t.length);
	},
	Q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "Q": return String(r);
			case "QQ": return Z(r, 2);
			case "Qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "QQQ": return n.quarter(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "QQQQQ": return n.quarter(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	q: function(e, t, n) {
		let r = Math.ceil((e.getMonth() + 1) / 3);
		switch (t) {
			case "q": return String(r);
			case "qq": return Z(r, 2);
			case "qo": return n.ordinalNumber(r, { unit: "quarter" });
			case "qqq": return n.quarter(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "qqqqq": return n.quarter(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.quarter(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	M: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "M":
			case "MM": return cd.M(e, t);
			case "Mo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "MMM": return n.month(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "MMMMM": return n.month(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.month(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	L: function(e, t, n) {
		let r = e.getMonth();
		switch (t) {
			case "L": return String(r + 1);
			case "LL": return Z(r + 1, 2);
			case "Lo": return n.ordinalNumber(r + 1, { unit: "month" });
			case "LLL": return n.month(r, {
				width: "abbreviated",
				context: "standalone"
			});
			case "LLLLL": return n.month(r, {
				width: "narrow",
				context: "standalone"
			});
			default: return n.month(r, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	w: function(e, t, n, r) {
		let i = sd(e, r);
		return t === "wo" ? n.ordinalNumber(i, { unit: "week" }) : Z(i, t.length);
	},
	I: function(e, t, n) {
		let r = id(e);
		return t === "Io" ? n.ordinalNumber(r, { unit: "week" }) : Z(r, t.length);
	},
	d: function(e, t, n) {
		return t === "do" ? n.ordinalNumber(e.getDate(), { unit: "date" }) : cd.d(e, t);
	},
	D: function(e, t, n) {
		let r = rd(e);
		return t === "Do" ? n.ordinalNumber(r, { unit: "dayOfYear" }) : Z(r, t.length);
	},
	E: function(e, t, n) {
		let r = e.getDay();
		switch (t) {
			case "E":
			case "EE":
			case "EEE": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "EEEEE": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "EEEEEE": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	e: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "e": return String(a);
			case "ee": return Z(a, 2);
			case "eo": return n.ordinalNumber(a, { unit: "day" });
			case "eee": return n.day(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "eeeee": return n.day(i, {
				width: "narrow",
				context: "formatting"
			});
			case "eeeeee": return n.day(i, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	c: function(e, t, n, r) {
		let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
		switch (t) {
			case "c": return String(a);
			case "cc": return Z(a, t.length);
			case "co": return n.ordinalNumber(a, { unit: "day" });
			case "ccc": return n.day(i, {
				width: "abbreviated",
				context: "standalone"
			});
			case "ccccc": return n.day(i, {
				width: "narrow",
				context: "standalone"
			});
			case "cccccc": return n.day(i, {
				width: "short",
				context: "standalone"
			});
			default: return n.day(i, {
				width: "wide",
				context: "standalone"
			});
		}
	},
	i: function(e, t, n) {
		let r = e.getDay(), i = r === 0 ? 7 : r;
		switch (t) {
			case "i": return String(i);
			case "ii": return Z(i, t.length);
			case "io": return n.ordinalNumber(i, { unit: "day" });
			case "iii": return n.day(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "iiiii": return n.day(r, {
				width: "narrow",
				context: "formatting"
			});
			case "iiiiii": return n.day(r, {
				width: "short",
				context: "formatting"
			});
			default: return n.day(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	a: function(e, t, n) {
		let r = e.getHours() / 12 >= 1 ? "pm" : "am";
		switch (t) {
			case "a":
			case "aa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			});
			case "aaa": return n.dayPeriod(r, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "aaaaa": return n.dayPeriod(r, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(r, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	b: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r === 12 ? ld.noon : r === 0 ? ld.midnight : r / 12 >= 1 ? "pm" : "am", t) {
			case "b":
			case "bb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "bbb": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			}).toLowerCase();
			case "bbbbb": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	B: function(e, t, n) {
		let r = e.getHours(), i;
		switch (i = r >= 17 ? ld.evening : r >= 12 ? ld.afternoon : r >= 4 ? ld.morning : ld.night, t) {
			case "B":
			case "BB":
			case "BBB": return n.dayPeriod(i, {
				width: "abbreviated",
				context: "formatting"
			});
			case "BBBBB": return n.dayPeriod(i, {
				width: "narrow",
				context: "formatting"
			});
			default: return n.dayPeriod(i, {
				width: "wide",
				context: "formatting"
			});
		}
	},
	h: function(e, t, n) {
		if (t === "ho") {
			let t = e.getHours() % 12;
			return t === 0 && (t = 12), n.ordinalNumber(t, { unit: "hour" });
		}
		return cd.h(e, t);
	},
	H: function(e, t, n) {
		return t === "Ho" ? n.ordinalNumber(e.getHours(), { unit: "hour" }) : cd.H(e, t);
	},
	K: function(e, t, n) {
		let r = e.getHours() % 12;
		return t === "Ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z(r, t.length);
	},
	k: function(e, t, n) {
		let r = e.getHours();
		return r === 0 && (r = 24), t === "ko" ? n.ordinalNumber(r, { unit: "hour" }) : Z(r, t.length);
	},
	m: function(e, t, n) {
		return t === "mo" ? n.ordinalNumber(e.getMinutes(), { unit: "minute" }) : cd.m(e, t);
	},
	s: function(e, t, n) {
		return t === "so" ? n.ordinalNumber(e.getSeconds(), { unit: "second" }) : cd.s(e, t);
	},
	S: function(e, t) {
		return cd.S(e, t);
	},
	X: function(e, t, n) {
		let r = e.getTimezoneOffset();
		if (r === 0) return "Z";
		switch (t) {
			case "X": return fd(r);
			case "XXXX":
			case "XX": return pd(r);
			default: return pd(r, ":");
		}
	},
	x: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "x": return fd(r);
			case "xxxx":
			case "xx": return pd(r);
			default: return pd(r, ":");
		}
	},
	O: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "O":
			case "OO":
			case "OOO": return "GMT" + dd(r, ":");
			default: return "GMT" + pd(r, ":");
		}
	},
	z: function(e, t, n) {
		let r = e.getTimezoneOffset();
		switch (t) {
			case "z":
			case "zz":
			case "zzz": return "GMT" + dd(r, ":");
			default: return "GMT" + pd(r, ":");
		}
	},
	t: function(e, t, n) {
		return Z(Math.trunc(e / 1e3), t.length);
	},
	T: function(e, t, n) {
		return Z(+e, t.length);
	}
};
function dd(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
	return a === 0 ? n + String(i) : n + String(i) + t + Z(a, 2);
}
function fd(e, t) {
	return e % 60 == 0 ? (e > 0 ? "-" : "+") + Z(Math.abs(e) / 60, 2) : pd(e, t);
}
function pd(e, t = "") {
	let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Z(Math.trunc(r / 60), 2), a = Z(r % 60, 2);
	return n + i + t + a;
}
//#endregion
//#region node_modules/date-fns/_lib/format/longFormatters.js
var md = (e, t) => {
	switch (e) {
		case "P": return t.date({ width: "short" });
		case "PP": return t.date({ width: "medium" });
		case "PPP": return t.date({ width: "long" });
		default: return t.date({ width: "full" });
	}
}, hd = (e, t) => {
	switch (e) {
		case "p": return t.time({ width: "short" });
		case "pp": return t.time({ width: "medium" });
		case "ppp": return t.time({ width: "long" });
		default: return t.time({ width: "full" });
	}
}, gd = {
	p: hd,
	P: (e, t) => {
		let n = e.match(/(P+)(p+)?/) || [], r = n[1], i = n[2];
		if (!i) return md(e, t);
		let a;
		switch (r) {
			case "P":
				a = t.dateTime({ width: "short" });
				break;
			case "PP":
				a = t.dateTime({ width: "medium" });
				break;
			case "PPP":
				a = t.dateTime({ width: "long" });
				break;
			default:
				a = t.dateTime({ width: "full" });
				break;
		}
		return a.replace("{{date}}", md(r, t)).replace("{{time}}", hd(i, t));
	}
}, _d = /^D+$/, vd = /^Y+$/, yd = [
	"D",
	"DD",
	"YY",
	"YYYY"
];
function Q(e) {
	return _d.test(e);
}
function bd(e) {
	return vd.test(e);
}
function xd(e, t, n) {
	let r = Sd(e, t, n);
	if (console.warn(r), yd.includes(e)) throw RangeError(r);
}
function Sd(e, t, n) {
	let r = e[0] === "Y" ? "years" : "days of the month";
	return `Use \`${e.toLowerCase()}\` instead of \`${e}\` (in \`${t}\`) for formatting ${r} to the input \`${n}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
//#endregion
//#region node_modules/date-fns/format.js
var Cd = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, wd = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, Td = /^'([^]*?)'?$/, Ed = /''/g, Dd = /[a-zA-Z]/;
function Od(e, t, n) {
	let r = vu(), i = n?.locale ?? r.locale ?? nd, a = n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate ?? r.firstWeekContainsDate ?? r.locale?.options?.firstWeekContainsDate ?? 1, o = n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn ?? r.weekStartsOn ?? r.locale?.options?.weekStartsOn ?? 0, s = mu(e, n?.in);
	if (!Nu(s)) throw RangeError("Invalid time value");
	let c = t.match(wd).map((e) => {
		let t = e[0];
		if (t === "p" || t === "P") {
			let n = gd[t];
			return n(e, i.formatLong);
		}
		return e;
	}).join("").match(Cd).map((e) => {
		if (e === "''") return {
			isToken: !1,
			value: "'"
		};
		let t = e[0];
		if (t === "'") return {
			isToken: !1,
			value: kd(e)
		};
		if (ud[t]) return {
			isToken: !0,
			value: e
		};
		if (t.match(Dd)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
		return {
			isToken: !1,
			value: e
		};
	});
	i.localize.preprocessor && (c = i.localize.preprocessor(s, c));
	let l = {
		firstWeekContainsDate: a,
		weekStartsOn: o,
		locale: i
	};
	return c.map((r) => {
		if (!r.isToken) return r.value;
		let a = r.value;
		(!n?.useAdditionalWeekYearTokens && bd(a) || !n?.useAdditionalDayOfYearTokens && Q(a)) && xd(a, t, String(e));
		let o = ud[a[0]];
		return o(s, a, i.localize, l);
	}).join("");
}
function kd(e) {
	let t = e.match(Td);
	return t ? t[1].replace(Ed, "'") : e;
}
//#endregion
//#region node_modules/date-fns/getDaysInMonth.js
function Ad(e, t) {
	let n = mu(e, t?.in), r = n.getFullYear(), i = n.getMonth(), a = X(n, 0);
	return a.setFullYear(r, i + 1, 0), a.setHours(0, 0, 0, 0), a.getDate();
}
//#endregion
//#region node_modules/date-fns/getMonth.js
function jd(e, t) {
	return mu(e, t?.in).getMonth();
}
//#endregion
//#region node_modules/date-fns/getYear.js
function Md(e, t) {
	return mu(e, t?.in).getFullYear();
}
//#endregion
//#region node_modules/date-fns/isAfter.js
function Nd(e, t) {
	return +mu(e) > +mu(t);
}
//#endregion
//#region node_modules/date-fns/isBefore.js
function Pd(e, t) {
	return +mu(e) < +mu(t);
}
//#endregion
//#region node_modules/date-fns/isSameMonth.js
function Fd(e, t, n) {
	let [r, i] = Cu(n?.in, e, t);
	return r.getFullYear() === i.getFullYear() && r.getMonth() === i.getMonth();
}
//#endregion
//#region node_modules/date-fns/isSameYear.js
function Id(e, t, n) {
	let [r, i] = Cu(n?.in, e, t);
	return r.getFullYear() === i.getFullYear();
}
//#endregion
//#region node_modules/date-fns/setMonth.js
function Ld(e, t, n) {
	let r = mu(e, n?.in), i = r.getFullYear(), a = r.getDate(), o = X(n?.in || e, 0);
	o.setFullYear(i, t, 15), o.setHours(0, 0, 0, 0);
	let s = Ad(o);
	return r.setMonth(t, Math.min(a, s)), r;
}
//#endregion
//#region node_modules/date-fns/setYear.js
function Rd(e, t, n) {
	let r = mu(e, n?.in);
	return isNaN(+r) ? X(n?.in || e, NaN) : (r.setFullYear(t), r);
}
//#endregion
//#region src/components/ui/popover.jsx
function zd({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(Is, {
		"data-slot": "popover",
		...e
	});
}
function Bd({ ...e }) {
	return /* @__PURE__ */ (0, U.jsx)(Ls, {
		"data-slot": "popover-trigger",
		...e
	});
}
function Vd({ className: e, align: t = "center", sideOffset: n = 4, ...r }) {
	return /* @__PURE__ */ (0, U.jsx)(Rs, { children: /* @__PURE__ */ (0, U.jsx)(zs, {
		"data-slot": "popover-content",
		align: t,
		sideOffset: n,
		className: w("z-50 flex w-72 origin-(--radix-popover-content-transform-origin) flex-col gap-2.5 rounded-lg bg-white dark:bg-slate-950 p-2.5 text-sm text-slate-900 dark:text-slate-50 border border-slate-200 dark:border-slate-800 shadow-md ring-1 ring-foreground/10 outline-hidden duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
		...r
	}) });
}
//#endregion
//#region node_modules/@date-fns/tz/tzName/index.js
function Hd(e, t, n = "long") {
	return new Intl.DateTimeFormat("en-US", {
		hour: "numeric",
		timeZone: e,
		timeZoneName: n
	}).format(t).split(/\s/g).slice(2).join(" ");
}
//#endregion
//#region node_modules/@date-fns/tz/tzOffset/index.js
var Ud = {}, Wd = {};
function Gd(e, t) {
	try {
		let n = (Ud[e] ||= new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			timeZoneName: "longOffset"
		}).format)(t).split("GMT")[1];
		return n in Wd ? Wd[n] : qd(n, n.split(":"));
	} catch {
		if (e in Wd) return Wd[e];
		let t = e?.match(Kd);
		return t ? qd(e, t.slice(1)) : NaN;
	}
}
var Kd = /([+-]\d\d):?(\d\d)?/;
function qd(e, t) {
	let n = +(t[0] || 0), r = +(t[1] || 0), i = (t[2] || 0) / 60;
	return Wd[e] = n * 60 + r > 0 ? n * 60 + r + i : n * 60 - r - i;
}
//#endregion
//#region node_modules/@date-fns/tz/date/mini.js
var Jd = class e extends Date {
	constructor(...e) {
		super(), e.length > 1 && typeof e[e.length - 1] == "string" && (this.timeZone = e.pop()), this.internal = /* @__PURE__ */ new Date(), isNaN(Gd(this.timeZone, this)) ? this.setTime(NaN) : e.length ? typeof e[0] == "number" && (e.length === 1 || e.length === 2 && typeof e[1] != "number") ? this.setTime(e[0]) : typeof e[0] == "string" ? this.setTime(+new Date(e[0])) : e[0] instanceof Date ? this.setTime(+e[0]) : (this.setTime(+new Date(...e)), Qd(this, e)) : this.setTime(Date.now());
	}
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	getTimezoneOffset() {
		let e = -Gd(this.timeZone, this);
		return e > 0 ? Math.floor(e) : Math.ceil(e);
	}
	setTime(e) {
		return Date.prototype.setTime.apply(this, arguments), Xd(this), +this;
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, Yd = /^(get|set)(?!UTC)/;
Object.getOwnPropertyNames(Date.prototype).forEach((e) => {
	if (!Yd.test(e)) return;
	let t = e.replace(Yd, "$1UTC");
	Jd.prototype[t] && (e.startsWith("get") ? Jd.prototype[e] = function() {
		return this.internal[t]();
	} : (Jd.prototype[e] = function() {
		return Date.prototype[t].apply(this.internal, arguments), Zd(this), +this;
	}, Jd.prototype[t] = function() {
		return Date.prototype[t].apply(this, arguments), Xd(this), +this;
	}));
});
function Xd(e) {
	e.internal.setTime(+e), e.internal.setUTCSeconds(e.internal.getUTCSeconds() - Math.round(-Gd(e.timeZone, e) * 60));
}
function Zd(e) {
	Date.prototype.setFullYear.call(e, e.internal.getUTCFullYear(), e.internal.getUTCMonth(), e.internal.getUTCDate()), Date.prototype.setHours.call(e, e.internal.getUTCHours(), e.internal.getUTCMinutes(), e.internal.getUTCSeconds(), e.internal.getUTCMilliseconds()), Qd(e);
}
function Qd(e, t) {
	let n = Array.isArray(t) ? $d(t) : +e.internal, r = Gd(e.timeZone, e), i = r > 0 ? Math.floor(r) : Math.ceil(r), a = /* @__PURE__ */ new Date(+e);
	a.setUTCHours(a.getUTCHours() - 1);
	let o = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset(), s = -(/* @__PURE__ */ new Date(+a)).getTimezoneOffset(), c = o - s, l = o;
	if (c && o !== i && Date.prototype.getHours.apply(e) !== (Array.isArray(t) ? t[3] || 0 : e.internal.getUTCHours())) {
		let t = /* @__PURE__ */ new Date(+e), n = o - i;
		n && t.setUTCMinutes(t.getUTCMinutes() + n);
		let r = Gd(e.timeZone, t);
		(r > 0 ? Math.floor(r) : Math.ceil(r)) === i && (l = s);
	}
	let u = l - i;
	u && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + u);
	let d = /* @__PURE__ */ new Date(+e);
	d.setUTCSeconds(0);
	let f = o > 0 ? d.getSeconds() : (d.getSeconds() - 60) % 60, p = Math.round(-(Gd(e.timeZone, e) * 60)) % 60;
	(p || f) && Date.prototype.setUTCSeconds.call(e, Date.prototype.getUTCSeconds.call(e) + p + f);
	let m = Gd(e.timeZone, e), h = m > 0 ? Math.floor(m) : Math.ceil(m), g = -(/* @__PURE__ */ new Date(+e)).getTimezoneOffset() - h, _ = h !== i, v = g - u, y = h - i, b = n - h * 60 * 1e3, x = y > 0 && ef(e) - n === y * 60 * 1e3 && ef(e, b) !== n;
	if (_ && v && !x) {
		Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + v);
		let t = Gd(e.timeZone, e), n = h - (t > 0 ? Math.floor(t) : Math.ceil(t));
		n && v < 0 && Date.prototype.setUTCMinutes.call(e, Date.prototype.getUTCMinutes.call(e) + n);
	}
	Xd(e);
	let S = (t ? n : n + p * 1e3) - +e.internal;
	S && Math.abs(S) < 1800 * 1e3 && (Date.prototype.setTime.call(e, +e + S), Xd(e));
}
function $d(e) {
	return Date.UTC(e[0], e.length > 1 ? e[1] : 0, e.length > 2 ? e[2] : 1, ...e.slice(3));
}
function ef(e, t) {
	let n = new Date(t ?? +e);
	return n.setUTCSeconds(n.getUTCSeconds() - Math.round(-Gd(e.timeZone, n) * 60)), +n;
}
//#endregion
//#region node_modules/@date-fns/tz/date/index.js
var tf = class e extends Jd {
	static tz(t, ...n) {
		return n.length ? new e(...n, t) : new e(Date.now(), t);
	}
	toISOString() {
		let [e, t, n] = this.tzComponents(), r = `${e}${t}:${n}`;
		return this.internal.toISOString().slice(0, -1) + r;
	}
	toString() {
		return `${this.toDateString()} ${this.toTimeString()}`;
	}
	toDateString() {
		let [e, t, n, r] = this.internal.toUTCString().split(" ");
		return `${e?.slice(0, -1)} ${n} ${t} ${r}`;
	}
	toTimeString() {
		let e = this.internal.toUTCString().split(" ")[4], [t, n, r] = this.tzComponents();
		return `${e} GMT${t}${n}${r} (${Hd(this.timeZone, this)})`;
	}
	toLocaleString(e, t) {
		return Date.prototype.toLocaleString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleDateString(e, t) {
		return Date.prototype.toLocaleDateString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	toLocaleTimeString(e, t) {
		return Date.prototype.toLocaleTimeString.call(this, e, {
			...t,
			timeZone: t?.timeZone || this.timeZone
		});
	}
	tzComponents() {
		let e = this.getTimezoneOffset();
		return [
			e > 0 ? "-" : "+",
			String(Math.floor(Math.abs(e) / 60)).padStart(2, "0"),
			String(Math.abs(e) % 60).padStart(2, "0")
		];
	}
	withTimeZone(t) {
		return new e(+this, t);
	}
	[Symbol.for("constructDateFrom")](t) {
		return new e(+new Date(t), this.timeZone);
	}
}, nf = 5, rf = 4;
function af(e, t) {
	let n = t.startOfMonth(e), r = n.getDay() > 0 ? n.getDay() : 7, i = t.addDays(e, -r + 1), a = t.addDays(i, nf * 7 - 1);
	return t.getMonth(e) === t.getMonth(a) ? nf : rf;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/startOfBroadcastWeek.js
function of(e, t) {
	let n = t.startOfMonth(e), r = n.getDay();
	return r === 1 ? n : r === 0 ? t.addDays(n, -6) : t.addDays(n, -1 * (r - 1));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/endOfBroadcastWeek.js
function sf(e, t) {
	let n = of(e, t), r = af(e, t);
	return t.addDays(n, r * 7 - 1);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/locale/en-US.js
var cf = {
	...nd,
	labels: {
		labelDayButton: (e, t, n, r) => {
			let i;
			i = r && typeof r.format == "function" ? r.format.bind(r) : (e, t) => Od(e, t, {
				locale: nd,
				...n
			});
			let a = i(e, "PPPP");
			return t.today && (a = `Today, ${a}`), t.selected && (a = `${a}, selected`), a;
		},
		labelMonthDropdown: "Choose the Month",
		labelNext: "Go to the Next Month",
		labelPrevious: "Go to the Previous Month",
		labelWeekNumber: (e) => `Week ${e}`,
		labelYearDropdown: "Choose the Year",
		labelGrid: (e, t, n) => {
			let r;
			return r = n && typeof n.format == "function" ? n.format.bind(n) : (e, n) => Od(e, n, {
				locale: nd,
				...t
			}), r(e, "LLLL yyyy");
		},
		labelGridcell: (e, t, n, r) => {
			let i;
			i = r && typeof r.format == "function" ? r.format.bind(r) : (e, t) => Od(e, t, {
				locale: nd,
				...n
			});
			let a = i(e, "PPPP");
			return t?.today && (a = `Today, ${a}`), a;
		},
		labelNav: "Navigation bar",
		labelWeekNumberHeader: "Week Number",
		labelWeekday: (e, t, n) => {
			let r;
			return r = n && typeof n.format == "function" ? n.format.bind(n) : (e, n) => Od(e, n, {
				locale: nd,
				...t
			}), r(e, "cccc");
		}
	}
}, lf = class e {
	constructor(e, t) {
		this.today = () => this.overrides?.today ? this.overrides.today() : this.options.timeZone ? tf.tz(this.options.timeZone) : new (this.options.Date ?? Date)(), this.newDate = (e, t, n) => this.overrides?.newDate ? this.overrides.newDate(e, t, n) : this.options.timeZone ? new tf(e, t, n, this.options.timeZone) : new Date(e, t, n), this.addDays = (e, t) => this.overrides?.addDays ? this.overrides.addDays(e, t) : hu(e, t), this.addMonths = (e, t) => this.overrides?.addMonths ? this.overrides.addMonths(e, t) : gu(e, t), this.addWeeks = (e, t) => this.overrides?.addWeeks ? this.overrides.addWeeks(e, t) : Du(e, t), this.addYears = (e, t) => this.overrides?.addYears ? this.overrides.addYears(e, t) : Ou(e, t), this.differenceInCalendarDays = (e, t) => this.overrides?.differenceInCalendarDays ? this.overrides.differenceInCalendarDays(e, t) : Tu(e, t), this.differenceInCalendarMonths = (e, t) => this.overrides?.differenceInCalendarMonths ? this.overrides.differenceInCalendarMonths(e, t) : Pu(e, t), this.eachMonthOfInterval = (e) => this.overrides?.eachMonthOfInterval ? this.overrides.eachMonthOfInterval(e) : Lu(e), this.eachYearOfInterval = (e) => {
			let t = this.overrides?.eachYearOfInterval ? this.overrides.eachYearOfInterval(e) : Vu(e), n = new Set(t.map((e) => this.getYear(e)));
			if (n.size === t.length) return t;
			let r = [];
			return n.forEach((e) => {
				r.push(new Date(e, 0, 1));
			}), r;
		}, this.endOfBroadcastWeek = (e) => this.overrides?.endOfBroadcastWeek ? this.overrides.endOfBroadcastWeek(e) : sf(e, this), this.endOfISOWeek = (e) => this.overrides?.endOfISOWeek ? this.overrides.endOfISOWeek(e) : Uu(e), this.endOfMonth = (e) => this.overrides?.endOfMonth ? this.overrides.endOfMonth(e) : Fu(e), this.endOfWeek = (e, t) => this.overrides?.endOfWeek ? this.overrides.endOfWeek(e, t) : Hu(e, this.options), this.endOfYear = (e) => this.overrides?.endOfYear ? this.overrides.endOfYear(e) : zu(e), this.format = (e, t, n) => {
			let r = this.overrides?.format ? this.overrides.format(e, t, this.options) : Od(e, t, this.options);
			return this.options.numerals && this.options.numerals !== "latn" ? this.replaceDigits(r) : r;
		}, this.getISOWeek = (e) => this.overrides?.getISOWeek ? this.overrides.getISOWeek(e) : id(e), this.getMonth = (e, t) => this.overrides?.getMonth ? this.overrides.getMonth(e, this.options) : jd(e, this.options), this.getYear = (e, t) => this.overrides?.getYear ? this.overrides.getYear(e, this.options) : Md(e, this.options), this.getWeek = (e, t) => this.overrides?.getWeek ? this.overrides.getWeek(e, this.options) : sd(e, this.options), this.isAfter = (e, t) => this.overrides?.isAfter ? this.overrides.isAfter(e, t) : Nd(e, t), this.isBefore = (e, t) => this.overrides?.isBefore ? this.overrides.isBefore(e, t) : Pd(e, t), this.isDate = (e) => this.overrides?.isDate ? this.overrides.isDate(e) : Mu(e), this.isSameDay = (e, t) => this.overrides?.isSameDay ? this.overrides.isSameDay(e, t) : ju(e, t), this.isSameMonth = (e, t) => this.overrides?.isSameMonth ? this.overrides.isSameMonth(e, t) : Fd(e, t), this.isSameYear = (e, t) => this.overrides?.isSameYear ? this.overrides.isSameYear(e, t) : Id(e, t), this.max = (e) => this.overrides?.max ? this.overrides.max(e) : ku(e), this.min = (e) => this.overrides?.min ? this.overrides.min(e) : Au(e), this.setMonth = (e, t) => this.overrides?.setMonth ? this.overrides.setMonth(e, t) : Ld(e, t), this.setYear = (e, t) => this.overrides?.setYear ? this.overrides.setYear(e, t) : Rd(e, t), this.startOfBroadcastWeek = (e, t) => this.overrides?.startOfBroadcastWeek ? this.overrides.startOfBroadcastWeek(e, this) : of(e, this), this.startOfDay = (e) => this.overrides?.startOfDay ? this.overrides.startOfDay(e) : wu(e), this.startOfISOWeek = (e) => this.overrides?.startOfISOWeek ? this.overrides.startOfISOWeek(e) : bu(e), this.startOfMonth = (e) => this.overrides?.startOfMonth ? this.overrides.startOfMonth(e) : Ru(e), this.startOfWeek = (e, t) => this.overrides?.startOfWeek ? this.overrides.startOfWeek(e, this.options) : yu(e, this.options), this.startOfYear = (e) => this.overrides?.startOfYear ? this.overrides.startOfYear(e) : Bu(e), this.options = {
			locale: cf,
			...e
		}, this.overrides = t;
	}
	getDigitMap() {
		let { numerals: e = "latn" } = this.options, t = new Intl.NumberFormat("en-US", { numberingSystem: e }), n = {};
		for (let e = 0; e < 10; e++) n[e.toString()] = t.format(e);
		return n;
	}
	replaceDigits(e) {
		let t = this.getDigitMap();
		return e.replace(/\d/g, (e) => t[e] || e);
	}
	formatNumber(e) {
		return this.replaceDigits(e.toString());
	}
	getMonthYearOrder() {
		let t = this.options.locale?.code;
		return t && e.yearFirstLocales.has(t) ? "year-first" : "month-first";
	}
	formatMonthYear(t) {
		let { locale: n, timeZone: r, numerals: i } = this.options, a = n?.code;
		if (a && e.yearFirstLocales.has(a)) try {
			return new Intl.DateTimeFormat(a, {
				month: "long",
				year: "numeric",
				timeZone: r,
				numberingSystem: i
			}).format(t);
		} catch {}
		let o = this.getMonthYearOrder() === "year-first" ? "y LLLL" : "LLLL y";
		return this.format(t, o);
	}
};
lf.yearFirstLocales = new Set([
	"eu",
	"hu",
	"ja",
	"ja-Hira",
	"ja-JP",
	"ko",
	"ko-KR",
	"lt",
	"lt-LT",
	"lv",
	"lv-LV",
	"mn",
	"mn-MN",
	"zh",
	"zh-CN",
	"zh-HK",
	"zh-TW"
]);
var uf = new lf(), df = class {
	constructor(e, t, n = uf) {
		this.date = e, this.displayMonth = t, this.outside = !!(t && !n.isSameMonth(e, t)), this.dateLib = n, this.isoDate = n.format(e, "yyyy-MM-dd"), this.displayMonthId = n.format(t, "yyyy-MM"), this.dateMonthId = n.format(e, "yyyy-MM");
	}
	isEqualTo(e) {
		return this.dateLib.isSameDay(e.date, this.date) && this.dateLib.isSameMonth(e.displayMonth, this.displayMonth);
	}
}, ff = class {
	constructor(e, t) {
		this.date = e, this.weeks = t;
	}
}, pf = class {
	constructor(e, t) {
		this.days = t, this.weekNumber = e;
	}
};
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/CaptionLabel.js
function mf(e) {
	return H.createElement("span", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Chevron.js
function hf(e) {
	let { size: t = 24, orientation: n = "left", className: r, style: i } = e;
	return H.createElement("svg", {
		className: r,
		style: i,
		width: t,
		height: t,
		viewBox: "0 0 24 24"
	}, n === "up" && H.createElement("polygon", { points: "6.77 17 12.5 11.43 18.24 17 20 15.28 12.5 8 5 15.28" }), n === "down" && H.createElement("polygon", { points: "6.77 8 12.5 13.57 18.24 8 20 9.72 12.5 17 5 9.72" }), n === "left" && H.createElement("polygon", { points: "16 18.112 9.81111111 12 16 5.87733333 14.0888889 4 6 12 14.0888889 20" }), n === "right" && H.createElement("polygon", { points: "8 18.112 14.18888889 12 8 5.87733333 9.91111111 4 18 12 9.91111111 20" }));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Day.js
function gf(e) {
	let { day: t, modifiers: n, ...r } = e;
	return H.createElement("td", { ...r });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/DayButton.js
function _f(e) {
	let { day: t, modifiers: n, ...r } = e, i = H.useRef(null);
	return H.useEffect(() => {
		n.focused && i.current?.focus();
	}, [n.focused]), H.createElement("button", {
		ref: i,
		...r
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/UI.js
var $;
(function(e) {
	e.Root = "root", e.Chevron = "chevron", e.Day = "day", e.DayButton = "day_button", e.CaptionLabel = "caption_label", e.Dropdowns = "dropdowns", e.Dropdown = "dropdown", e.DropdownRoot = "dropdown_root", e.Footer = "footer", e.MonthGrid = "month_grid", e.MonthCaption = "month_caption", e.MonthsDropdown = "months_dropdown", e.Month = "month", e.Months = "months", e.Nav = "nav", e.NextMonthButton = "button_next", e.PreviousMonthButton = "button_previous", e.Week = "week", e.Weeks = "weeks", e.Weekday = "weekday", e.Weekdays = "weekdays", e.WeekNumber = "week_number", e.WeekNumberHeader = "week_number_header", e.YearsDropdown = "years_dropdown";
})($ ||= {});
var vf;
(function(e) {
	e.disabled = "disabled", e.hidden = "hidden", e.outside = "outside", e.focused = "focused", e.today = "today";
})(vf ||= {});
var yf;
(function(e) {
	e.range_end = "range_end", e.range_middle = "range_middle", e.range_start = "range_start", e.selected = "selected";
})(yf ||= {});
var bf;
(function(e) {
	e.weeks_before_enter = "weeks_before_enter", e.weeks_before_exit = "weeks_before_exit", e.weeks_after_enter = "weeks_after_enter", e.weeks_after_exit = "weeks_after_exit", e.caption_after_enter = "caption_after_enter", e.caption_after_exit = "caption_after_exit", e.caption_before_enter = "caption_before_enter", e.caption_before_exit = "caption_before_exit";
})(bf ||= {});
//#endregion
//#region node_modules/react-day-picker/dist/esm/useDayPicker.js
var xf = (0, H.createContext)(void 0);
function Sf() {
	let e = (0, H.useContext)(xf);
	if (e === void 0) throw Error("useDayPicker() must be used within a custom component.");
	return e;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Dropdown.js
function Cf(e) {
	let { options: t, className: n, ...r } = e, { classNames: i, components: a, styles: o } = Sf(), s = [i[$.Dropdown], n].join(" "), c = t?.find(({ value: e }) => e === r.value);
	return H.createElement("span", {
		"data-disabled": r.disabled,
		className: i[$.DropdownRoot],
		style: o?.[$.DropdownRoot]
	}, H.createElement(a.Select, {
		className: s,
		...r
	}, t?.map(({ value: e, label: t, disabled: n }) => H.createElement(a.Option, {
		key: e,
		value: e,
		disabled: n
	}, t))), H.createElement("span", {
		className: i[$.CaptionLabel],
		style: o?.[$.CaptionLabel],
		"aria-hidden": !0
	}, c?.label, H.createElement(a.Chevron, {
		orientation: "down",
		size: 18,
		className: i[$.Chevron],
		style: o?.[$.Chevron]
	})));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/DropdownNav.js
function wf(e) {
	return H.createElement("div", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Footer.js
function Tf(e) {
	return H.createElement("div", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Month.js
function Ef(e) {
	let { calendarMonth: t, displayIndex: n, ...r } = e;
	return H.createElement("div", { ...r }, e.children);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/MonthCaption.js
function Df(e) {
	let { calendarMonth: t, displayIndex: n, ...r } = e;
	return H.createElement("div", { ...r });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/MonthGrid.js
function Of(e) {
	return H.createElement("table", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Months.js
function kf(e) {
	return H.createElement("div", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/MonthsDropdown.js
function Af(e) {
	let { components: t } = Sf();
	return H.createElement(t.Dropdown, { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Nav.js
function jf(e) {
	let { onPreviousClick: t, onNextClick: n, previousMonth: r, nextMonth: i, ...a } = e, { components: o, classNames: s, styles: c, labels: { labelPrevious: l, labelNext: u } } = Sf(), d = (0, H.useCallback)((e) => {
		i && n?.(e);
	}, [i, n]), f = (0, H.useCallback)((e) => {
		r && t?.(e);
	}, [r, t]);
	return H.createElement("nav", { ...a }, H.createElement(o.PreviousMonthButton, {
		type: "button",
		className: s[$.PreviousMonthButton],
		style: c?.[$.PreviousMonthButton],
		tabIndex: r ? void 0 : -1,
		"aria-disabled": r ? void 0 : !0,
		"aria-label": l(r),
		onClick: f
	}, H.createElement(o.Chevron, {
		disabled: r ? void 0 : !0,
		className: s[$.Chevron],
		style: c?.[$.Chevron],
		orientation: "left"
	})), H.createElement(o.NextMonthButton, {
		type: "button",
		className: s[$.NextMonthButton],
		style: c?.[$.NextMonthButton],
		tabIndex: i ? void 0 : -1,
		"aria-disabled": i ? void 0 : !0,
		"aria-label": u(i),
		onClick: d
	}, H.createElement(o.Chevron, {
		disabled: i ? void 0 : !0,
		orientation: "right",
		className: s[$.Chevron],
		style: c?.[$.Chevron]
	})));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/NextMonthButton.js
function Mf(e) {
	return H.createElement("button", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Option.js
function Nf(e) {
	return H.createElement("option", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/PreviousMonthButton.js
function Pf(e) {
	return H.createElement("button", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Root.js
function Ff(e) {
	let { rootRef: t, ...n } = e;
	return H.createElement("div", {
		...n,
		ref: t
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Select.js
function If(e) {
	return H.createElement("select", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Week.js
function Lf(e) {
	let { week: t, ...n } = e;
	return H.createElement("tr", { ...n });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Weekday.js
function Rf(e) {
	return H.createElement("th", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Weekdays.js
function zf(e) {
	return H.createElement("thead", { "aria-hidden": !0 }, H.createElement("tr", { ...e }));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/WeekNumber.js
function Bf(e) {
	let { week: t, ...n } = e;
	return H.createElement("th", { ...n });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/WeekNumberHeader.js
function Vf(e) {
	return H.createElement("th", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/Weeks.js
function Hf(e) {
	return H.createElement("tbody", { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/YearsDropdown.js
function Uf(e) {
	let { components: t } = Sf();
	return H.createElement(t.Dropdown, { ...e });
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/components/custom-components.js
var Wf = /* @__PURE__ */ i({
	CaptionLabel: () => mf,
	Chevron: () => hf,
	Day: () => gf,
	DayButton: () => _f,
	Dropdown: () => Cf,
	DropdownNav: () => wf,
	Footer: () => Tf,
	Month: () => Ef,
	MonthCaption: () => Df,
	MonthGrid: () => Of,
	Months: () => kf,
	MonthsDropdown: () => Af,
	Nav: () => jf,
	NextMonthButton: () => Mf,
	Option: () => Nf,
	PreviousMonthButton: () => Pf,
	Root: () => Ff,
	Select: () => If,
	Week: () => Lf,
	WeekNumber: () => Bf,
	WeekNumberHeader: () => Vf,
	Weekday: () => Rf,
	Weekdays: () => zf,
	Weeks: () => Hf,
	YearsDropdown: () => Uf
});
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/rangeIncludesDate.js
function Gf(e, t, n = !1, r = uf) {
	let { from: i, to: a } = e, { differenceInCalendarDays: o, isSameDay: s } = r;
	return i && a ? (o(a, i) < 0 && ([i, a] = [a, i]), o(t, i) >= +!!n && o(a, t) >= +!!n) : !n && a ? s(a, t) : !n && i ? s(i, t) : !1;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/typeguards.js
function Kf(e) {
	return !!(e && typeof e == "object" && "before" in e && "after" in e);
}
function qf(e) {
	return !!(e && typeof e == "object" && "from" in e);
}
function Jf(e) {
	return !!(e && typeof e == "object" && "after" in e);
}
function Yf(e) {
	return !!(e && typeof e == "object" && "before" in e);
}
function Xf(e) {
	return !!(e && typeof e == "object" && "dayOfWeek" in e);
}
function Zf(e, t) {
	return Array.isArray(e) && e.every(t.isDate);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/dateMatchModifiers.js
function Qf(e, t, n = uf) {
	let r = Array.isArray(t) ? t : [t], { isSameDay: i, differenceInCalendarDays: a, isAfter: o } = n;
	return r.some((t) => {
		if (typeof t == "boolean") return t;
		if (n.isDate(t)) return i(e, t);
		if (Zf(t, n)) return t.some((t) => i(e, t));
		if (qf(t)) return Gf(t, e, !1, n);
		if (Xf(t)) return Array.isArray(t.dayOfWeek) ? t.dayOfWeek.includes(e.getDay()) : t.dayOfWeek === e.getDay();
		if (Kf(t)) {
			let n = a(t.before, e), r = a(t.after, e), i = n > 0, s = r < 0;
			return o(t.before, t.after) ? s && i : i || s;
		}
		return Jf(t) ? a(e, t.after) > 0 : Yf(t) ? a(t.before, e) > 0 : typeof t == "function" ? t(e) : !1;
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/createGetModifiers.js
function $f(e, t, n, r, i) {
	let { disabled: a, hidden: o, modifiers: s, showOutsideDays: c, broadcastCalendar: l, today: u = i.today() } = t, { isSameDay: d, isSameMonth: f, startOfMonth: p, isBefore: m, endOfMonth: h, isAfter: g } = i, _ = n && p(n), v = r && h(r), y = {
		[vf.focused]: [],
		[vf.outside]: [],
		[vf.disabled]: [],
		[vf.hidden]: [],
		[vf.today]: []
	}, b = {};
	for (let t of e) {
		let { date: e, displayMonth: n } = t, r = !!(n && !f(e, n)), p = !!(_ && m(e, _)), h = !!(v && g(e, v)), x = !!(a && Qf(e, a, i)), S = !!(o && Qf(e, o, i)) || p || h || !l && !c && r || l && c === !1 && r, C = d(e, u);
		r && y.outside.push(t), x && y.disabled.push(t), S && y.hidden.push(t), C && y.today.push(t), s && Object.keys(s).forEach((n) => {
			let r = s?.[n];
			r && Qf(e, r, i) && (b[n] ? b[n].push(t) : b[n] = [t]);
		});
	}
	return (e) => {
		let t = {
			[vf.focused]: !1,
			[vf.disabled]: !1,
			[vf.hidden]: !1,
			[vf.outside]: !1,
			[vf.today]: !1
		}, n = {};
		for (let n in y) t[n] = y[n].some((t) => t === e);
		for (let t in b) n[t] = b[t].some((t) => t === e);
		return {
			...t,
			...n
		};
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getClassNamesForModifiers.js
function ep(e, t, n = {}) {
	return Object.entries(e).filter(([, e]) => e === !0).reduce((e, [r]) => (n[r] ? e.push(n[r]) : t[vf[r]] ? e.push(t[vf[r]]) : t[yf[r]] && e.push(t[yf[r]]), e), [t[$.Day]]);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getComponents.js
function tp(e) {
	return {
		...Wf,
		...e
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getDataAttributes.js
function np(e) {
	let t = {
		"data-mode": e.mode ?? void 0,
		"data-required": "required" in e ? e.required : void 0,
		"data-multiple-months": e.numberOfMonths && e.numberOfMonths > 1 || void 0,
		"data-week-numbers": e.showWeekNumber || void 0,
		"data-broadcast-calendar": e.broadcastCalendar || void 0,
		"data-nav-layout": e.navLayout || void 0
	};
	return Object.entries(e).forEach(([e, n]) => {
		e.startsWith("data-") && (t[e] = n);
	}), t;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getDefaultClassNames.js
function rp() {
	let e = {};
	for (let t in $) e[$[t]] = `rdp-${$[t]}`;
	for (let t in vf) e[vf[t]] = `rdp-${vf[t]}`;
	for (let t in yf) e[yf[t]] = `rdp-${yf[t]}`;
	for (let t in bf) e[bf[t]] = `rdp-${bf[t]}`;
	return e;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatCaption.js
function ip(e, t, n) {
	return (n ?? new lf(t)).formatMonthYear(e);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatDay.js
function ap(e, t, n) {
	return (n ?? new lf(t)).format(e, "d");
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatMonthDropdown.js
function op(e, t = uf) {
	return t.format(e, "LLLL");
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatWeekdayName.js
function sp(e, t, n) {
	return (n ?? new lf(t)).format(e, "cccccc");
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatWeekNumber.js
function cp(e, t = uf) {
	return e < 10 ? t.formatNumber(`0${e.toLocaleString()}`) : t.formatNumber(`${e.toLocaleString()}`);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatWeekNumberHeader.js
function lp() {
	return "";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/formatYearDropdown.js
function up(e, t = uf) {
	return t.format(e, "yyyy");
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/formatters/index.js
var dp = /* @__PURE__ */ i({
	formatCaption: () => ip,
	formatDay: () => ap,
	formatMonthDropdown: () => op,
	formatWeekNumber: () => cp,
	formatWeekNumberHeader: () => lp,
	formatWeekdayName: () => sp,
	formatYearDropdown: () => up
});
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getFormatters.js
function fp(e) {
	return {
		...dp,
		...e
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelDayButton.js
function pp(e, t, n, r) {
	let i = (r ?? new lf(n)).format(e, "PPPP");
	return t.today && (i = `Today, ${i}`), t.selected && (i = `${i}, selected`), i;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelGrid.js
function mp(e, t, n) {
	return (n ?? new lf(t)).formatMonthYear(e);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelGridcell.js
function hp(e, t, n, r) {
	let i = (r ?? new lf(n)).format(e, "PPPP");
	return t?.today && (i = `Today, ${i}`), i;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelMonthDropdown.js
function gp(e) {
	return "Choose the Month";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelNav.js
function _p() {
	return "";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelNext.js
var vp = "Go to the Next Month";
function yp(e, t) {
	return vp;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelPrevious.js
function bp(e) {
	return "Go to the Previous Month";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelWeekday.js
function xp(e, t, n) {
	return (n ?? new lf(t)).format(e, "cccc");
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelWeekNumber.js
function Sp(e, t) {
	return `Week ${e}`;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelWeekNumberHeader.js
function Cp(e) {
	return "Week Number";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/labelYearDropdown.js
function wp(e) {
	return "Choose the Year";
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/labels/index.js
var Tp = /* @__PURE__ */ i({
	labelDayButton: () => pp,
	labelGrid: () => mp,
	labelGridcell: () => hp,
	labelMonthDropdown: () => gp,
	labelNav: () => _p,
	labelNext: () => yp,
	labelPrevious: () => bp,
	labelWeekNumber: () => Sp,
	labelWeekNumberHeader: () => Cp,
	labelWeekday: () => xp,
	labelYearDropdown: () => wp
}), Ep = (e, t, n) => t || (n ? typeof n == "function" ? n : (...e) => n : e);
function Dp(e, t) {
	let n = t.locale?.labels ?? {};
	return {
		...Tp,
		...e ?? {},
		labelDayButton: Ep(pp, e?.labelDayButton, n.labelDayButton),
		labelMonthDropdown: Ep(gp, e?.labelMonthDropdown, n.labelMonthDropdown),
		labelNext: Ep(yp, e?.labelNext, n.labelNext),
		labelPrevious: Ep(bp, e?.labelPrevious, n.labelPrevious),
		labelWeekNumber: Ep(Sp, e?.labelWeekNumber, n.labelWeekNumber),
		labelYearDropdown: Ep(wp, e?.labelYearDropdown, n.labelYearDropdown),
		labelGrid: Ep(mp, e?.labelGrid, n.labelGrid),
		labelGridcell: Ep(hp, e?.labelGridcell, n.labelGridcell),
		labelNav: Ep(_p, e?.labelNav, n.labelNav),
		labelWeekNumberHeader: Ep(Cp, e?.labelWeekNumberHeader, n.labelWeekNumberHeader),
		labelWeekday: Ep(xp, e?.labelWeekday, n.labelWeekday)
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getMonthOptions.js
function Op(e, t, n, r, i) {
	let { startOfMonth: a, startOfYear: o, endOfYear: s, eachMonthOfInterval: c, getMonth: l } = i;
	return c({
		start: o(e),
		end: s(e)
	}).map((e) => {
		let o = r.formatMonthDropdown(e, i);
		return {
			value: l(e),
			label: o,
			disabled: t && e < a(t) || n && e > a(n) || !1
		};
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getStyleForModifiers.js
function kp(e, t = {}, n = {}) {
	let r = { ...t?.[$.Day] };
	return Object.entries(e).filter(([, e]) => e === !0).forEach(([e]) => {
		r = {
			...r,
			...n?.[e]
		};
	}), r;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getWeekdays.js
function Ap(e, t, n, r) {
	let i = r ?? e.today(), a = n ? e.startOfBroadcastWeek(i, e) : t ? e.startOfISOWeek(i) : e.startOfWeek(i), o = [];
	for (let t = 0; t < 7; t++) {
		let n = e.addDays(a, t);
		o.push(n);
	}
	return o;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getYearOptions.js
function jp(e, t, n, r, i = !1) {
	if (!e || !t) return;
	let { startOfYear: a, endOfYear: o, eachYearOfInterval: s, getYear: c } = r, l = s({
		start: a(e),
		end: o(t)
	});
	return i && l.reverse(), l.map((e) => {
		let t = n.formatYearDropdown(e, r);
		return {
			value: c(e),
			label: t,
			disabled: !1
		};
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/noonDateLib.js
function Mp(e, t = {}) {
	let { weekStartsOn: n, locale: r } = t, i = n ?? r?.options?.weekStartsOn ?? 0, a = (t) => {
		let n = typeof t == "number" || typeof t == "string" ? new Date(t) : t;
		return new tf(n.getFullYear(), n.getMonth(), n.getDate(), 12, 0, 0, e);
	}, o = (e) => {
		let t = a(e);
		return new Date(t.getFullYear(), t.getMonth(), t.getDate(), 0, 0, 0, 0);
	};
	return {
		today: () => a(tf.tz(e)),
		newDate: (t, n, r) => new tf(t, n, r, 12, 0, 0, e),
		startOfDay: (e) => a(e),
		startOfWeek: (e, t) => {
			let n = a(e), r = t?.weekStartsOn ?? i, o = (n.getDay() - r + 7) % 7;
			return n.setDate(n.getDate() - o), n;
		},
		startOfISOWeek: (e) => {
			let t = a(e), n = (t.getDay() - 1 + 7) % 7;
			return t.setDate(t.getDate() - n), t;
		},
		startOfMonth: (e) => {
			let t = a(e);
			return t.setDate(1), t;
		},
		startOfYear: (e) => {
			let t = a(e);
			return t.setMonth(0, 1), t;
		},
		endOfWeek: (e, t) => {
			let n = a(e), r = (((t?.weekStartsOn ?? i) + 6) % 7 - n.getDay() + 7) % 7;
			return n.setDate(n.getDate() + r), n;
		},
		endOfISOWeek: (e) => {
			let t = a(e), n = (7 - t.getDay()) % 7;
			return t.setDate(t.getDate() + n), t;
		},
		endOfMonth: (e) => {
			let t = a(e);
			return t.setMonth(t.getMonth() + 1, 0), t;
		},
		endOfYear: (e) => {
			let t = a(e);
			return t.setMonth(11, 31), t;
		},
		eachMonthOfInterval: (t) => {
			let n = a(t.start), r = a(t.end), i = [], o = new tf(n.getFullYear(), n.getMonth(), 1, 12, 0, 0, e), s = r.getFullYear() * 12 + r.getMonth();
			for (; o.getFullYear() * 12 + o.getMonth() <= s;) i.push(new tf(o, e)), o.setMonth(o.getMonth() + 1, 1);
			return i;
		},
		addDays: (e, t) => {
			let n = a(e);
			return n.setDate(n.getDate() + t), n;
		},
		addWeeks: (e, t) => {
			let n = a(e);
			return n.setDate(n.getDate() + t * 7), n;
		},
		addMonths: (e, t) => {
			let n = a(e);
			return n.setMonth(n.getMonth() + t), n;
		},
		addYears: (e, t) => {
			let n = a(e);
			return n.setFullYear(n.getFullYear() + t), n;
		},
		eachYearOfInterval: (t) => {
			let n = a(t.start), r = a(t.end), i = [], o = new tf(n.getFullYear(), 0, 1, 12, 0, 0, e);
			for (; o.getFullYear() <= r.getFullYear();) i.push(new tf(o, e)), o.setFullYear(o.getFullYear() + 1, 0, 1);
			return i;
		},
		getWeek: (e, t) => sd(o(e), {
			weekStartsOn: t?.weekStartsOn ?? i,
			firstWeekContainsDate: t?.firstWeekContainsDate ?? r?.options?.firstWeekContainsDate ?? 1
		}),
		getISOWeek: (e) => id(o(e)),
		differenceInCalendarDays: (e, t) => Tu(o(e), o(t)),
		differenceInCalendarMonths: (e, t) => Pu(o(e), o(t))
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/useAnimation.js
var Np = (e) => e instanceof HTMLElement ? e : null, Pp = (e) => [...e.querySelectorAll("[data-animated-month]") ?? []], Fp = (e) => Np(e.querySelector("[data-animated-month]")), Ip = (e) => Np(e.querySelector("[data-animated-caption]")), Lp = (e) => Np(e.querySelector("[data-animated-weeks]")), Rp = (e) => Np(e.querySelector("[data-animated-nav]")), zp = (e) => Np(e.querySelector("[data-animated-weekdays]"));
function Bp(e, t, { classNames: n, months: r, focused: i, dateLib: a }) {
	let o = (0, H.useRef)(null), s = (0, H.useRef)(r), c = (0, H.useRef)(!1);
	(0, H.useLayoutEffect)(() => {
		let l = s.current;
		if (s.current = r, !t || !e.current || !(e.current instanceof HTMLElement) || r.length === 0 || l.length === 0 || r.length !== l.length) return;
		let u = a.isSameMonth(r[0].date, l[0].date), d = a.isAfter(r[0].date, l[0].date), f = d ? n[bf.caption_after_enter] : n[bf.caption_before_enter], p = d ? n[bf.weeks_after_enter] : n[bf.weeks_before_enter], m = o.current, h = e.current.cloneNode(!0);
		if (h instanceof HTMLElement ? (Pp(h).forEach((e) => {
			if (!(e instanceof HTMLElement)) return;
			let t = Fp(e);
			t && e.contains(t) && e.removeChild(t);
			let n = Ip(e);
			n && n.classList.remove(f);
			let r = Lp(e);
			r && r.classList.remove(p);
		}), o.current = h) : o.current = null, c.current || u || i) return;
		let g = m instanceof HTMLElement ? Pp(m) : [], _ = Pp(e.current);
		if (_?.every((e) => e instanceof HTMLElement) && g?.every((e) => e instanceof HTMLElement)) {
			c.current = !0;
			let t = [];
			e.current.style.isolation = "isolate";
			let r = Rp(e.current);
			r && (r.style.zIndex = "1"), _.forEach((i, a) => {
				let o = g[a];
				if (!o) return;
				i.style.position = "relative", i.style.overflow = "hidden";
				let s = Ip(i);
				s && s.classList.add(f);
				let l = Lp(i);
				l && l.classList.add(p);
				let u = () => {
					c.current = !1, e.current && (e.current.style.isolation = ""), r && (r.style.zIndex = ""), s && s.classList.remove(f), l && l.classList.remove(p), i.style.position = "", i.style.overflow = "", i.contains(o) && i.removeChild(o);
				};
				t.push(u), o.style.pointerEvents = "none", o.style.position = "absolute", o.style.overflow = "hidden", o.setAttribute("aria-hidden", "true");
				let m = zp(o);
				m && (m.style.opacity = "0");
				let h = Ip(o);
				h && (h.classList.add(d ? n[bf.caption_before_exit] : n[bf.caption_after_exit]), h.addEventListener("animationend", u));
				let _ = Lp(o);
				_ && _.classList.add(d ? n[bf.weeks_before_exit] : n[bf.weeks_after_exit]), i.insertBefore(o, i.firstChild);
			});
		}
	});
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getDates.js
function Vp(e, t, n, r) {
	let i = e[0], a = e[e.length - 1], { ISOWeek: o, fixedWeeks: s, broadcastCalendar: c } = n ?? {}, { addDays: l, differenceInCalendarDays: u, differenceInCalendarMonths: d, endOfBroadcastWeek: f, endOfISOWeek: p, endOfMonth: m, endOfWeek: h, isAfter: g, startOfBroadcastWeek: _, startOfISOWeek: v, startOfWeek: y } = r, b = c ? _(i, r) : o ? v(i) : y(i), x = c ? f(a) : o ? p(m(a)) : h(m(a)), S = t && (c ? f(t) : o ? p(t) : h(t)), C = u(S && g(x, S) ? S : x, b), w = d(a, i) + 1, T = [];
	for (let e = 0; e <= C; e++) {
		let t = l(b, e);
		T.push(t);
	}
	let E = (c ? 35 : 42) * w;
	if (s && T.length < E) {
		let e = E - T.length;
		for (let t = 0; t < e; t++) {
			let e = l(T[T.length - 1], 1);
			T.push(e);
		}
	}
	return T;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getDays.js
function Hp(e) {
	let t = [];
	return e.reduce((e, n) => {
		let r = n.weeks.reduce((e, t) => e.concat(t.days.slice()), t.slice());
		return e.concat(r.slice());
	}, t.slice());
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getDisplayMonths.js
function Up(e, t, n, r) {
	let { numberOfMonths: i = 1 } = n, a = [];
	for (let n = 0; n < i; n++) {
		let i = r.addMonths(e, n);
		if (t && i > t) break;
		a.push(i);
	}
	return a;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getInitialMonth.js
function Wp(e, t, n, r) {
	let { month: i, defaultMonth: a, today: o = r.today(), numberOfMonths: s = 1 } = e, c = i || a || o, { differenceInCalendarMonths: l, addMonths: u, startOfMonth: d } = r;
	return n && l(n, c) < s - 1 && (c = u(n, -1 * (s - 1))), t && l(c, t) < 0 && (c = t), d(c);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getMonths.js
function Gp(e, t, n, r) {
	let { addDays: i, endOfBroadcastWeek: a, endOfISOWeek: o, endOfMonth: s, endOfWeek: c, getISOWeek: l, getWeek: u, startOfBroadcastWeek: d, startOfISOWeek: f, startOfWeek: p } = r, m = e.reduce((e, m) => {
		let h = n.broadcastCalendar ? d(m, r) : n.ISOWeek ? f(m) : p(m), g = n.broadcastCalendar ? a(m) : n.ISOWeek ? o(s(m)) : c(s(m)), _ = t.filter((e) => e >= h && e <= g), v = n.broadcastCalendar ? 35 : 42;
		if (n.fixedWeeks && _.length < v) {
			let e = t.filter((e) => {
				let t = v - _.length;
				return e > g && e <= i(g, t);
			});
			_.push(...e);
		}
		let y = new ff(m, _.reduce((e, t) => {
			let i = n.ISOWeek ? l(t) : u(t), a = e.find((e) => e.weekNumber === i), o = new df(t, m, r);
			return a ? a.days.push(o) : e.push(new pf(i, [o])), e;
		}, []));
		return e.push(y), e;
	}, []);
	return n.reverseMonths ? m.reverse() : m;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getNavMonth.js
function Kp(e, t) {
	let { startMonth: n, endMonth: r } = e, { startOfYear: i, startOfDay: a, startOfMonth: o, endOfMonth: s, addYears: c, endOfYear: l, today: u } = t, d = e.captionLayout === "dropdown" || e.captionLayout === "dropdown-years";
	return n ? n = o(n) : !n && d && (n = i(c(e.today ?? u(), -100))), r ? r = s(r) : !r && d && (r = l(e.today ?? u())), [n && a(n), r && a(r)];
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getNextMonth.js
function qp(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a = 1 } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a : 1, u = o(e);
	if (!t || !(c(t, e) < a)) return s(u, l);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getPreviousMonth.js
function Jp(e, t, n, r) {
	if (n.disableNavigation) return;
	let { pagedNavigation: i, numberOfMonths: a } = n, { startOfMonth: o, addMonths: s, differenceInCalendarMonths: c } = r, l = i ? a ?? 1 : 1, u = o(e);
	if (!t || !(c(u, t) <= 0)) return s(u, -l);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getWeeks.js
function Yp(e) {
	return e.reduce((e, t) => e.concat(t.weeks.slice()), [].slice());
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/useControlledValue.js
function Xp(e, t) {
	let [n, r] = (0, H.useState)(e);
	return [t === void 0 ? n : t, r];
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/useCalendar.js
function Zp(e, t) {
	let [n, r] = Kp(e, t), { startOfMonth: i, endOfMonth: a } = t, o = Wp(e, n, r, t), [s, c] = Xp(o, e.month ? o : void 0);
	(0, H.useEffect)(() => {
		c(Wp(e, n, r, t));
	}, [e.timeZone]);
	let { months: l, weeks: u, days: d, previousMonth: f, nextMonth: p } = (0, H.useMemo)(() => {
		let i = Up(s, r, { numberOfMonths: e.numberOfMonths }, t), o = Gp(i, Vp(i, e.endMonth ? a(e.endMonth) : void 0, {
			ISOWeek: e.ISOWeek,
			fixedWeeks: e.fixedWeeks,
			broadcastCalendar: e.broadcastCalendar
		}, t), {
			broadcastCalendar: e.broadcastCalendar,
			fixedWeeks: e.fixedWeeks,
			ISOWeek: e.ISOWeek,
			reverseMonths: e.reverseMonths
		}, t);
		return {
			months: o,
			weeks: Yp(o),
			days: Hp(o),
			previousMonth: Jp(s, n, e, t),
			nextMonth: qp(s, r, e, t)
		};
	}, [
		t,
		s.getTime(),
		r?.getTime(),
		n?.getTime(),
		e.disableNavigation,
		e.broadcastCalendar,
		e.endMonth?.getTime(),
		e.fixedWeeks,
		e.ISOWeek,
		e.numberOfMonths,
		e.pagedNavigation,
		e.reverseMonths
	]), { disableNavigation: m, onMonthChange: h } = e, g = (e) => u.some((t) => t.days.some((t) => t.isEqualTo(e))), _ = (e) => {
		if (m) return;
		let t = i(e);
		n && t < i(n) && (t = i(n)), r && t > i(r) && (t = i(r)), c(t), h?.(t);
	};
	return {
		months: l,
		weeks: u,
		days: d,
		navStart: n,
		navEnd: r,
		previousMonth: f,
		nextMonth: p,
		goToMonth: _,
		goToDay: (e) => {
			g(e) || _(e.date);
		}
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/calculateFocusTarget.js
var Qp;
(function(e) {
	e[e.Today = 0] = "Today", e[e.Selected = 1] = "Selected", e[e.LastFocused = 2] = "LastFocused", e[e.FocusedModifier = 3] = "FocusedModifier";
})(Qp ||= {});
function $p(e) {
	return !e[vf.disabled] && !e[vf.hidden] && !e[vf.outside];
}
function em(e, t, n, r) {
	let i, a = -1;
	for (let o of e) {
		let e = t(o);
		$p(e) && (e[vf.focused] && a < Qp.FocusedModifier ? (i = o, a = Qp.FocusedModifier) : r?.isEqualTo(o) && a < Qp.LastFocused ? (i = o, a = Qp.LastFocused) : n(o.date) && a < Qp.Selected ? (i = o, a = Qp.Selected) : e[vf.today] && a < Qp.Today && (i = o, a = Qp.Today));
	}
	return i ||= e.find((e) => $p(t(e))), i;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getFocusableDate.js
function tm(e, t, n, r, i, a, o) {
	let { ISOWeek: s, broadcastCalendar: c } = a, { addDays: l, addMonths: u, addWeeks: d, addYears: f, endOfBroadcastWeek: p, endOfISOWeek: m, endOfWeek: h, max: g, min: _, startOfBroadcastWeek: v, startOfISOWeek: y, startOfWeek: b } = o, x = {
		day: l,
		week: d,
		month: u,
		year: f,
		startOfWeek: (e) => c ? v(e, o) : s ? y(e) : b(e),
		endOfWeek: (e) => c ? p(e) : s ? m(e) : h(e)
	}[e](n, t === "after" ? 1 : -1);
	return t === "before" && r ? x = g([r, x]) : t === "after" && i && (x = _([i, x])), x;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/helpers/getNextFocus.js
function nm(e, t, n, r, i, a, o, s = 0) {
	if (s > 365) return;
	let c = tm(e, t, n.date, r, i, a, o), l = !!(a.disabled && Qf(c, a.disabled, o)), u = !!(a.hidden && Qf(c, a.hidden, o)), d = new df(c, c, o);
	return !l && !u ? d : nm(e, t, d, r, i, a, o, s + 1);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/useFocus.js
function rm(e, t, n, r, i) {
	let { autoFocus: a } = e, [o, s] = (0, H.useState)(), c = em(t.days, n, r || (() => !1), o), [l, u] = (0, H.useState)(a ? c : void 0);
	return {
		isFocusTarget: (e) => !!c?.isEqualTo(e),
		setFocused: u,
		focused: l,
		blur: () => {
			s(l), u(void 0);
		},
		moveFocus: (n, r) => {
			if (!l) return;
			let a = nm(n, r, l, t.navStart, t.navEnd, e, i);
			a && (e.disableNavigation && !t.days.some((e) => e.isEqualTo(a)) || (t.goToDay(a), u(a)));
		}
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/selection/useMulti.js
function im(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = Xp(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t, l = (e) => s?.some((t) => c(t, e)) ?? !1, { min: u, max: d } = e;
	return {
		selected: s,
		select: (e, t, n) => {
			let a = [...s ?? []];
			if (l(e)) {
				if (s?.length === u || r && s?.length === 1) return;
				a = s?.filter((t) => !c(t, e));
			} else a = s?.length === d ? [e] : [...a, e];
			return i || o(a), i?.(a, e, t, n), a;
		},
		isSelected: l
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/addToRange.js
function am(e, t, n = 0, r = 0, i = !1, a = uf) {
	let { from: o, to: s } = t || {}, { isSameDay: c, isAfter: l, isBefore: u } = a, d;
	if (!o && !s) d = {
		from: e,
		to: n > 0 ? void 0 : e
	};
	else if (o && !s) d = c(o, e) ? n === 0 ? {
		from: o,
		to: e
	} : i ? {
		from: o,
		to: void 0
	} : void 0 : u(e, o) ? {
		from: e,
		to: o
	} : {
		from: o,
		to: e
	};
	else if (o && s) if (c(o, e) && c(s, e)) d = i ? {
		from: o,
		to: s
	} : void 0;
	else if (c(o, e)) d = {
		from: o,
		to: n > 0 ? void 0 : e
	};
	else if (c(s, e)) d = {
		from: e,
		to: n > 0 ? void 0 : e
	};
	else if (u(e, o)) d = {
		from: e,
		to: s
	};
	else if (l(e, o)) d = {
		from: o,
		to: e
	};
	else if (l(e, s)) d = {
		from: o,
		to: e
	};
	else throw Error("Invalid range");
	if (d?.from && d?.to) {
		let t = a.differenceInCalendarDays(d.to, d.from);
		(r > 0 && t > r || n > 1 && t < n) && (d = {
			from: e,
			to: void 0
		});
	}
	return d;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/rangeContainsDayOfWeek.js
function om(e, t, n = uf) {
	let r = Array.isArray(t) ? t : [t], i = e.from, a = n.differenceInCalendarDays(e.to, e.from), o = Math.min(a, 6);
	for (let e = 0; e <= o; e++) {
		if (r.includes(i.getDay())) return !0;
		i = n.addDays(i, 1);
	}
	return !1;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/rangeOverlaps.js
function sm(e, t, n = uf) {
	return Gf(e, t.from, !1, n) || Gf(e, t.to, !1, n) || Gf(t, e.from, !1, n) || Gf(t, e.to, !1, n);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/rangeContainsModifiers.js
function cm(e, t, n = uf) {
	let r = Array.isArray(t) ? t : [t];
	if (r.filter((e) => typeof e != "function").some((t) => typeof t == "boolean" ? t : n.isDate(t) ? Gf(e, t, !1, n) : Zf(t, n) ? t.some((t) => Gf(e, t, !1, n)) : qf(t) ? t.from && t.to ? sm(e, {
		from: t.from,
		to: t.to
	}, n) : !1 : Xf(t) ? om(e, t.dayOfWeek, n) : Kf(t) ? n.isAfter(t.before, t.after) ? sm(e, {
		from: n.addDays(t.after, 1),
		to: n.addDays(t.before, -1)
	}, n) : Qf(e.from, t, n) || Qf(e.to, t, n) : Jf(t) || Yf(t) ? Qf(e.from, t, n) || Qf(e.to, t, n) : !1)) return !0;
	let i = r.filter((e) => typeof e == "function");
	if (i.length) {
		let t = e.from, r = n.differenceInCalendarDays(e.to, e.from);
		for (let e = 0; e <= r; e++) {
			if (i.some((e) => e(t))) return !0;
			t = n.addDays(t, 1);
		}
	}
	return !1;
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/selection/useRange.js
function lm(e, t) {
	let { disabled: n, excludeDisabled: r, resetOnSelect: i, selected: a, required: o, onSelect: s } = e, [c, l] = Xp(a, s ? a : void 0), u = s ? a : c;
	return {
		selected: u,
		select: (a, c, d) => {
			let { min: f, max: p } = e, m;
			if (a) {
				let e = u?.from, n = u?.to, r = !!e && !!n, s = !!e && !!n && t.isSameDay(e, n) && t.isSameDay(a, e);
				m = i && (r || !u?.from) ? !o && s ? void 0 : {
					from: a,
					to: void 0
				} : am(a, u, f, p, o, t);
			}
			return r && n && m?.from && m.to && cm({
				from: m.from,
				to: m.to
			}, n, t) && (m.from = a, m.to = void 0), s || l(m), s?.(m, a, c, d), m;
		},
		isSelected: (e) => u && Gf(u, e, !1, t)
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/selection/useSingle.js
function um(e, t) {
	let { selected: n, required: r, onSelect: i } = e, [a, o] = Xp(n, i ? n : void 0), s = i ? n : a, { isSameDay: c } = t;
	return {
		selected: s,
		select: (e, t, n) => {
			let a = e;
			return !r && s && s && c(e, s) && (a = void 0), i || o(a), i?.(a, e, t, n), a;
		},
		isSelected: (e) => s ? c(s, e) : !1
	};
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/useSelection.js
function dm(e, t) {
	let n = um(e, t), r = im(e, t), i = lm(e, t);
	switch (e.mode) {
		case "single": return n;
		case "multiple": return r;
		case "range": return i;
		default: return;
	}
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/toTimeZone.js
function fm(e, t) {
	return e instanceof tf && e.timeZone === t ? e : new tf(e, t);
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/utils/convertMatchersToTimeZone.js
function pm(e, t, n) {
	if (!n) return fm(e, t);
	let r = fm(e, t), i = new tf(r.getFullYear(), r.getMonth(), r.getDate(), 12, 0, 0, t);
	return new Date(i.getTime());
}
function mm(e, t, n) {
	return typeof e == "boolean" || typeof e == "function" ? e : e instanceof Date ? pm(e, t, n) : Array.isArray(e) ? e.map((e) => e instanceof Date ? pm(e, t, n) : e) : qf(e) ? {
		...e,
		from: e.from ? fm(e.from, t) : e.from,
		to: e.to ? fm(e.to, t) : e.to
	} : Kf(e) ? {
		before: pm(e.before, t, n),
		after: pm(e.after, t, n)
	} : Jf(e) ? { after: pm(e.after, t, n) } : Yf(e) ? { before: pm(e.before, t, n) } : e;
}
function hm(e, t, n) {
	return e && (Array.isArray(e) ? e.map((e) => mm(e, t, n)) : mm(e, t, n));
}
//#endregion
//#region node_modules/react-day-picker/dist/esm/DayPicker.js
function gm(e) {
	let t = e, n = t.timeZone;
	if (n && (t = {
		...e,
		timeZone: n
	}, t.today &&= fm(t.today, n), t.month &&= fm(t.month, n), t.defaultMonth &&= fm(t.defaultMonth, n), t.startMonth &&= fm(t.startMonth, n), t.endMonth &&= fm(t.endMonth, n), t.mode === "single" && t.selected ? t.selected = fm(t.selected, n) : t.mode === "multiple" && t.selected ? t.selected = t.selected?.map((e) => fm(e, n)) : t.mode === "range" && t.selected && (t.selected = {
		from: t.selected.from ? fm(t.selected.from, n) : t.selected.from,
		to: t.selected.to ? fm(t.selected.to, n) : t.selected.to
	}), t.disabled !== void 0 && (t.disabled = hm(t.disabled, n)), t.hidden !== void 0 && (t.hidden = hm(t.hidden, n)), t.modifiers)) {
		let e = {};
		Object.keys(t.modifiers).forEach((r) => {
			e[r] = hm(t.modifiers?.[r], n);
		}), t.modifiers = e;
	}
	let { components: r, formatters: i, labels: a, dateLib: o, locale: s, classNames: c } = (0, H.useMemo)(() => {
		let e = {
			...cf,
			...t.locale
		}, n = t.broadcastCalendar ? 1 : t.weekStartsOn, r = t.noonSafe && t.timeZone ? Mp(t.timeZone, {
			weekStartsOn: n,
			locale: e
		}) : void 0, i = t.dateLib && r ? {
			...r,
			...t.dateLib
		} : t.dateLib ?? r, a = new lf({
			locale: e,
			weekStartsOn: n,
			firstWeekContainsDate: t.firstWeekContainsDate,
			useAdditionalWeekYearTokens: t.useAdditionalWeekYearTokens,
			useAdditionalDayOfYearTokens: t.useAdditionalDayOfYearTokens,
			timeZone: t.timeZone,
			numerals: t.numerals
		}, i);
		return {
			dateLib: a,
			components: tp(t.components),
			formatters: fp(t.formatters),
			labels: Dp(t.labels, a.options),
			locale: e,
			classNames: {
				...rp(),
				...t.classNames
			}
		};
	}, [
		t.locale,
		t.broadcastCalendar,
		t.weekStartsOn,
		t.firstWeekContainsDate,
		t.useAdditionalWeekYearTokens,
		t.useAdditionalDayOfYearTokens,
		t.timeZone,
		t.numerals,
		t.dateLib,
		t.noonSafe,
		t.components,
		t.formatters,
		t.labels,
		t.classNames
	]);
	t.today || (t = {
		...t,
		today: o.today()
	});
	let { captionLayout: l, mode: u, navLayout: d, numberOfMonths: f = 1, onDayBlur: p, onDayClick: m, onDayFocus: h, onDayKeyDown: g, onDayMouseEnter: _, onDayMouseLeave: v, onNextClick: y, onPrevClick: b, showWeekNumber: x, styles: S } = t, { formatCaption: C, formatDay: w, formatMonthDropdown: T, formatWeekNumber: E, formatWeekNumberHeader: D, formatWeekdayName: O, formatYearDropdown: k } = i, A = Zp(t, o), { days: j, months: M, navStart: ee, navEnd: N, previousMonth: P, nextMonth: F, goToMonth: I } = A, te = $f(j, t, ee, N, o), { isSelected: L, select: R, selected: z } = dm(t, o) ?? {}, { blur: B, focused: ne, isFocusTarget: re, moveFocus: ie, setFocused: ae } = rm(t, A, te, L ?? (() => !1), o), { labelDayButton: oe, labelGridcell: se, labelGrid: ce, labelMonthDropdown: le, labelNav: ue, labelPrevious: de, labelNext: fe, labelWeekday: pe, labelWeekNumber: me, labelWeekNumberHeader: he, labelYearDropdown: ge } = a, _e = (0, H.useMemo)(() => Ap(o, t.ISOWeek, t.broadcastCalendar, t.today), [
		o,
		t.ISOWeek,
		t.broadcastCalendar,
		t.today
	]), ve = u !== void 0 || m !== void 0, ye = (0, H.useCallback)(() => {
		P && (I(P), b?.(P));
	}, [
		P,
		I,
		b
	]), be = (0, H.useCallback)(() => {
		F && (I(F), y?.(F));
	}, [
		I,
		F,
		y
	]), xe = (0, H.useCallback)((e, t) => (n) => {
		n.preventDefault(), n.stopPropagation(), ae(e), !t.disabled && (R?.(e.date, t, n), m?.(e.date, t, n));
	}, [
		R,
		m,
		ae
	]), Se = (0, H.useCallback)((e, t) => (n) => {
		ae(e), h?.(e.date, t, n);
	}, [h, ae]), Ce = (0, H.useCallback)((e, t) => (n) => {
		B(), p?.(e.date, t, n);
	}, [B, p]), we = (0, H.useCallback)((e, n) => (r) => {
		let i = {
			ArrowLeft: [r.shiftKey ? "month" : "day", t.dir === "rtl" ? "after" : "before"],
			ArrowRight: [r.shiftKey ? "month" : "day", t.dir === "rtl" ? "before" : "after"],
			ArrowDown: [r.shiftKey ? "year" : "week", "after"],
			ArrowUp: [r.shiftKey ? "year" : "week", "before"],
			PageUp: [r.shiftKey ? "year" : "month", "before"],
			PageDown: [r.shiftKey ? "year" : "month", "after"],
			Home: ["startOfWeek", "before"],
			End: ["endOfWeek", "after"]
		};
		if (i[r.key]) {
			r.preventDefault(), r.stopPropagation();
			let [e, t] = i[r.key];
			ie(e, t);
		}
		g?.(e.date, n, r);
	}, [
		ie,
		g,
		t.dir
	]), Te = (0, H.useCallback)((e, t) => (n) => {
		_?.(e.date, t, n);
	}, [_]), V = (0, H.useCallback)((e, t) => (n) => {
		v?.(e.date, t, n);
	}, [v]), Ee = (0, H.useCallback)((e, t) => (n) => {
		let r = Number(n.target.value), i = o.setMonth(o.startOfMonth(e), r);
		I(o.addMonths(i, -t));
	}, [o, I]), De = (0, H.useCallback)((e, t) => (n) => {
		let r = Number(n.target.value), i = o.setYear(o.startOfMonth(e), r);
		I(o.addMonths(i, -t));
	}, [o, I]), { className: Oe, style: ke } = (0, H.useMemo)(() => ({
		className: [c[$.Root], t.className].filter(Boolean).join(" "),
		style: {
			...S?.[$.Root],
			...t.style
		}
	}), [
		c,
		t.className,
		t.style,
		S
	]), Ae = np(t), je = (e) => {
		let t = S?.[$.Dropdown], n = S?.[e];
		if (!(!t && !n)) return {
			...t,
			...n
		};
	}, Me = (0, H.useRef)(null);
	Bp(Me, !!t.animate, {
		classNames: c,
		months: M,
		focused: ne,
		dateLib: o
	});
	let Ne = {
		dayPickerProps: t,
		selected: z,
		select: R,
		isSelected: L,
		months: M,
		nextMonth: F,
		previousMonth: P,
		goToMonth: I,
		getModifiers: te,
		components: r,
		classNames: c,
		styles: S,
		labels: a,
		formatters: i
	};
	return H.createElement(xf.Provider, { value: Ne }, H.createElement(r.Root, {
		rootRef: t.animate ? Me : void 0,
		className: Oe,
		style: ke,
		dir: t.dir,
		id: t.id,
		lang: t.lang ?? s.code,
		nonce: t.nonce,
		title: t.title,
		role: t.role,
		"aria-label": t["aria-label"],
		"aria-labelledby": t["aria-labelledby"],
		...Ae
	}, H.createElement(r.Months, {
		className: c[$.Months],
		style: S?.[$.Months]
	}, !t.hideNavigation && !d && H.createElement(r.Nav, {
		"data-animated-nav": t.animate ? "true" : void 0,
		className: c[$.Nav],
		style: S?.[$.Nav],
		"aria-label": ue(),
		onPreviousClick: ye,
		onNextClick: be,
		previousMonth: P,
		nextMonth: F
	}), M.map((e, n) => {
		let a = t.reverseMonths ? M.length - 1 - n : n;
		return H.createElement(r.Month, {
			"data-animated-month": t.animate ? "true" : void 0,
			className: c[$.Month],
			style: S?.[$.Month],
			key: n,
			displayIndex: n,
			calendarMonth: e
		}, d === "around" && !t.hideNavigation && n === 0 && H.createElement(r.PreviousMonthButton, {
			type: "button",
			className: c[$.PreviousMonthButton],
			style: S?.[$.PreviousMonthButton],
			tabIndex: P ? void 0 : -1,
			"aria-disabled": P ? void 0 : !0,
			"aria-label": de(P),
			onClick: ye,
			"data-animated-button": t.animate ? "true" : void 0
		}, H.createElement(r.Chevron, {
			disabled: P ? void 0 : !0,
			className: c[$.Chevron],
			style: S?.[$.Chevron],
			orientation: t.dir === "rtl" ? "right" : "left"
		})), H.createElement(r.MonthCaption, {
			"data-animated-caption": t.animate ? "true" : void 0,
			className: c[$.MonthCaption],
			style: S?.[$.MonthCaption],
			calendarMonth: e,
			displayIndex: n
		}, l?.startsWith("dropdown") ? H.createElement(r.DropdownNav, {
			className: c[$.Dropdowns],
			style: S?.[$.Dropdowns]
		}, (() => {
			let n = l === "dropdown" || l === "dropdown-months" ? H.createElement(r.MonthsDropdown, {
				key: "month",
				className: c[$.MonthsDropdown],
				"aria-label": le(),
				disabled: !!t.disableNavigation,
				onChange: Ee(e.date, a),
				options: Op(e.date, ee, N, i, o),
				style: je($.MonthsDropdown),
				value: o.getMonth(e.date)
			}) : H.createElement("span", { key: "month" }, T(e.date, o)), s = l === "dropdown" || l === "dropdown-years" ? H.createElement(r.YearsDropdown, {
				key: "year",
				className: c[$.YearsDropdown],
				"aria-label": ge(o.options),
				disabled: !!t.disableNavigation,
				onChange: De(e.date, a),
				options: jp(ee, N, i, o, !!t.reverseYears),
				style: je($.YearsDropdown),
				value: o.getYear(e.date)
			}) : H.createElement("span", { key: "year" }, k(e.date, o));
			return o.getMonthYearOrder() === "year-first" ? [s, n] : [n, s];
		})(), H.createElement("span", {
			role: "status",
			"aria-live": "polite",
			style: {
				border: 0,
				clip: "rect(0 0 0 0)",
				height: "1px",
				margin: "-1px",
				overflow: "hidden",
				padding: 0,
				position: "absolute",
				width: "1px",
				whiteSpace: "nowrap",
				wordWrap: "normal"
			}
		}, C(e.date, o.options, o))) : H.createElement(r.CaptionLabel, {
			className: c[$.CaptionLabel],
			style: S?.[$.CaptionLabel],
			role: "status",
			"aria-live": "polite"
		}, C(e.date, o.options, o))), d === "around" && !t.hideNavigation && n === f - 1 && H.createElement(r.NextMonthButton, {
			type: "button",
			className: c[$.NextMonthButton],
			style: S?.[$.NextMonthButton],
			tabIndex: F ? void 0 : -1,
			"aria-disabled": F ? void 0 : !0,
			"aria-label": fe(F),
			onClick: be,
			"data-animated-button": t.animate ? "true" : void 0
		}, H.createElement(r.Chevron, {
			disabled: F ? void 0 : !0,
			className: c[$.Chevron],
			style: S?.[$.Chevron],
			orientation: t.dir === "rtl" ? "left" : "right"
		})), n === f - 1 && d === "after" && !t.hideNavigation && H.createElement(r.Nav, {
			"data-animated-nav": t.animate ? "true" : void 0,
			className: c[$.Nav],
			style: S?.[$.Nav],
			"aria-label": ue(),
			onPreviousClick: ye,
			onNextClick: be,
			previousMonth: P,
			nextMonth: F
		}), H.createElement(r.MonthGrid, {
			role: "grid",
			"aria-multiselectable": u === "multiple" || u === "range",
			"aria-label": ce(e.date, o.options, o) || void 0,
			className: c[$.MonthGrid],
			style: S?.[$.MonthGrid]
		}, !t.hideWeekdays && H.createElement(r.Weekdays, {
			"data-animated-weekdays": t.animate ? "true" : void 0,
			className: c[$.Weekdays],
			style: S?.[$.Weekdays]
		}, x && H.createElement(r.WeekNumberHeader, {
			"aria-label": he(o.options),
			className: c[$.WeekNumberHeader],
			style: S?.[$.WeekNumberHeader],
			scope: "col"
		}, D()), _e.map((e) => H.createElement(r.Weekday, {
			"aria-label": pe(e, o.options, o),
			className: c[$.Weekday],
			key: String(e),
			style: S?.[$.Weekday],
			scope: "col"
		}, O(e, o.options, o)))), H.createElement(r.Weeks, {
			"data-animated-weeks": t.animate ? "true" : void 0,
			className: c[$.Weeks],
			style: S?.[$.Weeks]
		}, e.weeks.map((e) => H.createElement(r.Week, {
			className: c[$.Week],
			key: e.weekNumber,
			style: S?.[$.Week],
			week: e
		}, x && H.createElement(r.WeekNumber, {
			week: e,
			style: S?.[$.WeekNumber],
			"aria-label": me(e.weekNumber, { locale: s }),
			className: c[$.WeekNumber],
			scope: "row",
			role: "rowheader"
		}, E(e.weekNumber, o)), e.days.map((e) => {
			let { date: n } = e, i = te(e);
			if (i[vf.focused] = !i.hidden && !!ne?.isEqualTo(e), i[yf.selected] = L?.(n) || i.selected, qf(z)) {
				let { from: e, to: t } = z;
				i[yf.range_start] = !!(e && t && o.isSameDay(n, e)), i[yf.range_end] = !!(e && t && o.isSameDay(n, t)), i[yf.range_middle] = Gf(z, n, !0, o);
			}
			let a = kp(i, S, t.modifiersStyles), s = ep(i, c, t.modifiersClassNames), l = !ve && !i.hidden ? se(n, i, o.options, o) : void 0;
			return H.createElement(r.Day, {
				key: `${e.isoDate}_${e.displayMonthId}`,
				day: e,
				modifiers: i,
				className: s.join(" "),
				style: a,
				role: "gridcell",
				"aria-selected": i.selected || void 0,
				"aria-label": l,
				"data-day": e.isoDate,
				"data-month": e.outside ? e.dateMonthId : void 0,
				"data-selected": i.selected || void 0,
				"data-disabled": i.disabled || void 0,
				"data-hidden": i.hidden || void 0,
				"data-outside": e.outside || void 0,
				"data-focused": i.focused || void 0,
				"data-today": i.today || void 0
			}, !i.hidden && ve ? H.createElement(r.DayButton, {
				className: c[$.DayButton],
				style: S?.[$.DayButton],
				type: "button",
				day: e,
				modifiers: i,
				disabled: !i.focused && i.disabled || void 0,
				"aria-disabled": i.focused && i.disabled || void 0,
				tabIndex: re(e) ? 0 : -1,
				"aria-label": oe(n, i, o.options, o),
				onClick: xe(e, i),
				onBlur: Ce(e, i),
				onFocus: Se(e, i),
				onKeyDown: we(e, i),
				onMouseEnter: Te(e, i),
				onMouseLeave: V(e, i)
			}, w(n, o.options, o)) : !i.hidden && w(e.date, o.options, o));
		}))))));
	})), t.footer && H.createElement(r.Footer, {
		className: c[$.Footer],
		style: S?.[$.Footer],
		role: "status",
		"aria-live": "polite"
	}, t.footer)));
}
//#endregion
//#region src/components/ui/calendar.jsx
function _m({ className: e, classNames: t, showOutsideDays: n = !0, captionLayout: r = "label", buttonVariant: i = "ghost", locale: a, formatters: o, components: s, ...c }) {
	let l = rp();
	return /* @__PURE__ */ (0, U.jsx)(gm, {
		showOutsideDays: n,
		className: w("group/calendar bg-background p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, e),
		captionLayout: r,
		locale: a,
		formatters: {
			formatMonthDropdown: (e) => e.toLocaleString(a?.code, { month: "short" }),
			...o
		},
		classNames: {
			root: w("w-fit", l.root),
			months: w("relative flex flex-col gap-4 md:flex-row", l.months),
			month: w("flex w-full flex-col gap-4", l.month),
			nav: w("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", l.nav),
			button_previous: w(x({ variant: i }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", l.button_previous),
			button_next: w(x({ variant: i }), "size-(--cell-size) p-0 select-none aria-disabled:opacity-50", l.button_next),
			month_caption: w("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", l.month_caption),
			dropdowns: w("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", l.dropdowns),
			dropdown_root: w("relative rounded-(--cell-radius)", l.dropdown_root),
			dropdown: w("absolute inset-0 bg-popover opacity-0", l.dropdown),
			caption_label: w("font-medium select-none", r === "label" ? "text-sm" : "flex items-center gap-1 rounded-(--cell-radius) text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground", l.caption_label),
			table: "w-full border-collapse",
			weekdays: w("flex", l.weekdays),
			weekday: w("flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none", l.weekday),
			week: w("mt-2 flex w-full", l.week),
			week_number_header: w("w-(--cell-size) select-none", l.week_number_header),
			week_number: w("text-[0.8rem] text-muted-foreground select-none", l.week_number),
			day: w("group/day relative aspect-square h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:last-child[data-selected=true]_button]:rounded-r-(--cell-radius)", c.showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-(--cell-radius)" : "[&:first-child[data-selected=true]_button]:rounded-l-(--cell-radius)", l.day),
			range_start: w("relative isolate z-0 rounded-l-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:right-0 after:w-4 after:bg-muted", l.range_start),
			range_middle: w("rounded-none", l.range_middle),
			range_end: w("relative isolate z-0 rounded-r-(--cell-radius) bg-muted after:absolute after:inset-y-0 after:left-0 after:w-4 after:bg-muted", l.range_end),
			today: w("rounded-(--cell-radius) bg-muted text-foreground data-[selected=true]:rounded-none", l.today),
			outside: w("text-muted-foreground aria-selected:text-muted-foreground", l.outside),
			disabled: w("text-muted-foreground opacity-50", l.disabled),
			hidden: w("invisible", l.hidden),
			...t
		},
		components: {
			Root: ({ className: e, rootRef: t, ...n }) => /* @__PURE__ */ (0, U.jsx)("div", {
				"data-slot": "calendar",
				ref: t,
				className: w(e),
				...n
			}),
			Chevron: ({ className: e, orientation: t, ...n }) => t === "left" ? /* @__PURE__ */ (0, U.jsx)(p, {
				className: w("size-4", e),
				...n
			}) : t === "right" ? /* @__PURE__ */ (0, U.jsx)(I, {
				className: w("size-4", e),
				...n
			}) : /* @__PURE__ */ (0, U.jsx)(z, {
				className: w("size-4", e),
				...n
			}),
			DayButton: ({ ...e }) => /* @__PURE__ */ (0, U.jsx)(vm, {
				locale: a,
				...e
			}),
			WeekNumber: ({ children: e, ...t }) => /* @__PURE__ */ (0, U.jsx)("td", {
				...t,
				children: /* @__PURE__ */ (0, U.jsx)("div", {
					className: "flex size-(--cell-size) items-center justify-center text-center",
					children: e
				})
			}),
			...s
		},
		...c
	});
}
function vm({ className: e, day: t, modifiers: n, locale: r, ...i }) {
	let a = rp(), o = H.useRef(null);
	return H.useEffect(() => {
		n.focused && o.current?.focus();
	}, [n.focused]), /* @__PURE__ */ (0, U.jsx)(T, {
		ref: o,
		variant: "ghost",
		size: "icon",
		"data-day": t.date.toLocaleDateString(r?.code),
		"data-selected-single": n.selected && !n.range_start && !n.range_end && !n.range_middle,
		"data-range-start": n.range_start,
		"data-range-end": n.range_end,
		"data-range-middle": n.range_middle,
		className: w("relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 leading-none font-normal group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/50 data-[range-end=true]:rounded-(--cell-radius) data-[range-end=true]:rounded-r-(--cell-radius) data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-muted data-[range-middle=true]:text-foreground data-[range-start=true]:rounded-(--cell-radius) data-[range-start=true]:rounded-l-(--cell-radius) data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground dark:hover:text-foreground [&>span]:text-xs [&>span]:opacity-70", a.day, e),
		...i
	});
}
//#endregion
//#region src/components/schedule/AdvanceSchedule.jsx
var ym = [
	"M",
	"T",
	"W",
	"T",
	"F",
	"S",
	"Su"
];
function bm({ open: e, setOpen: t, onAddSession: n, onCancelSession: i }) {
	let [a, o] = (0, H.useState)(""), [s, c] = (0, H.useState)(""), [l, u] = (0, H.useState)(null), [d, f] = (0, H.useState)("09:00"), [p, m] = (0, H.useState)("10:00"), [h, _] = (0, H.useState)(""), [v, b] = (0, H.useState)(!1), [x, S] = (0, H.useState)(!1), [C, E] = (0, H.useState)(!0), [D, O] = (0, H.useState)([
		0,
		1,
		2,
		3,
		4
	]), [k, A] = (0, H.useState)("Never"), [j, M] = (0, H.useState)([]), [ee, N] = (0, H.useState)([]), [P, F] = (0, H.useState)(""), [I, te] = (0, H.useState)(""), [L, R] = (0, H.useState)({}), z = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5), B = () => {
		if (!l) return !1;
		let e = /* @__PURE__ */ new Date(), t = new Date(l);
		return e.getFullYear() === t.getFullYear() && e.getMonth() === t.getMonth() && e.getDate() === t.getDate();
	};
	(0, H.useEffect)(() => {
		(async () => {
			try {
				let e = await r.get("/api/auth/users/");
				e.data && N(e.data);
			} catch (e) {
				console.error("Failed to fetch users", e);
			}
		})();
	}, []);
	let ne = () => {
		te("");
		let e = P.trim();
		if (!e) return;
		let t = e.split(",").map((e) => e.trim()).filter(Boolean);
		if (t.length === 0) return;
		let n = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, r = t.filter((e) => !n.test(e));
		if (r.length > 0) {
			te(`Invalid email(s): ${r.join(", ")}`);
			return;
		}
		let i = t.filter((e) => !j.some((t) => t.email.toLowerCase() === e.toLowerCase()));
		if (i.length === 0) {
			te("All entered email(s) are already added/invited");
			return;
		}
		let a = i.map((e) => {
			let t = ee.find((t) => t.email.toLowerCase() === e.toLowerCase()), n = t ? t.name || t.username : e.split("@")[0];
			return {
				name: n.charAt(0).toUpperCase() + n.slice(1),
				email: e
			};
		});
		M((e) => [...e, ...a]), F("");
	}, re = (e) => {
		M((t) => t.filter((t) => t.email !== e));
	}, ie = (e) => {
		O((t) => t.includes(e) ? t.filter((t) => t !== e) : [...t, e]);
	};
	return /* @__PURE__ */ (0, U.jsx)(se, {
		open: e,
		onOpenChange: t,
		children: /* @__PURE__ */ (0, U.jsxs)(ve, {
			className: "\r\n   \r\n    w-[981px]\r\n    max-w-[95vw]\r\n\r\n    h-[953.19px]\r\n    max-h-[90vh]\r\n\r\n    rounded-[20px]\r\n\r\n    border\r\n    border-gray-200\r\n    \r\n\r\n    pt-[32px]\r\n    pr-[32px]\r\n    pb-[48px]\r\n    pl-[32px]\r\n\r\n    gap-[32px]\r\n\r\n    bg-[#f7f7f7]\r\n\r\n    opacity-100\r\n\r\n    overflow-hidden\r\n\r\n    shadow-2xl\r\n\r\n    flex\r\n    flex-col\r\n\r\n    [&>button]:top-6\r\n    [&>button]:right-6\r\n    [&>button]:w-[24px]\r\n    [&>button]:h-[24px]\r\n    [&>button]:rounded-5px]\r\n    [&>button]:border\r\n    [&>button]:border-gray-400\r\n    [&>button]:text-gray-700\r\n  ",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "\r\n    w-[915px]\r\n    h-[44px]\r\n\r\n    flex\r\n    items-center\r\n    justify-space-between\r\n\r\n    opacity-100\r\n    rotate-0\r\n\r\n    mx-auto\r\n  ",
				children: [/* @__PURE__ */ (0, U.jsx)("div", {
					className: "\r\n              bg-blue-100\r\n              p-3\r\n              rounded-2xl\r\n              shrink-0\r\n            ",
					children: /* @__PURE__ */ (0, U.jsx)(He, { className: "\r\n                w-[24px]\r\n                h-[24px]\r\n\r\n                text-[#0b2a7a]\r\n              " })
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "\r\n    w-fit\r\n    h-[44px]\r\n\r\n    opacity-100\r\n    rotate-0\r\n  ",
					children: [/* @__PURE__ */ (0, U.jsx)("h1", {
						className: "\r\n      text-[20px]\r\n      w-[272.7px]\r\n      h-[28px]\r\n\r\n      font-bold\r\n\r\n      text-[#0f172a]\r\n\r\n      whitespace-nowrap\r\n\r\n      leading-[44px]\r\n      pl-2\r\n      -mt-2\r\n    ",
						children: "Schedule Advanced Session"
					}), /* @__PURE__ */ (0, U.jsx)("p", {
						className: "\r\n      text-[12px]\r\n      w-[272.7px]\r\n      h-[16px]\r\n\r\n      text-gray-500\r\n\r\n      mt-1\r\n      pl-3\r\n      \r\n    ",
						children: "Set up complex recurring meetings"
					})]
				})]
			}), /* @__PURE__ */ (0, U.jsx)("div", {
				className: "\r\n    w-[915px]\r\nmax-w-full\r\n\r\nh-[795.19px]\r\n\r\n    gap-[24px]\r\n\r\n    opacity-100\r\n    rotate-0\r\n\r\n    overflow-y-auto\r\n\r\n    mx-auto\r\n\r\n    flex\r\n    flex-col\r\n\r\n    px-5\r\n    md:px-3\r\n    pt-0\r\n    pb-0  \r\n    \r\n  ",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "\r\n              grid\r\n\r\n              grid-cols-1\r\n              lg:grid-cols-2\r\n\r\n              gap-8\r\n            ",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "space-y-5",
						children: [
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-2 ",
								children: [
									/* @__PURE__ */ (0, U.jsx)("label", {
										className: "\r\n                    text-[12px]\r\n                    md:text-sm\r\n\r\n                    tracking-[2px]\r\n\r\n                    font-semibold\r\n\r\n                    text-gray-500\r\n\r\n                    uppercase\r\n                    mb-2\r\n                    block\r\n                    \r\n                    \r\n                    \r\n                  ",
										children: "Meeting Title"
									}),
									/* @__PURE__ */ (0, U.jsx)(je, {
										value: a,
										onChange: (e) => o(e.target.value),
										placeholder: "e.g. Design Sync",
										className: "\r\n                    h-12\r\n\r\n                    rounded-xl\r\n\r\n                    bg-[#eef2f7]\r\n\r\n                    border\r\n                    border-gray-200\r\n\r\n                    text-base\r\n\r\n                    px-4\r\n                    \r\n                    \r\n                    \r\n                  "
									}),
									L.title && /* @__PURE__ */ (0, U.jsx)("p", {
										className: "text-xs text-red-500 mt-1 font-semibold",
										children: L.title
									})
								]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, U.jsx)("label", {
									className: "\r\n                    text-xs\r\n                    md:text-sm\r\n\r\n                    tracking-[2px]\r\n\r\n                    font-semibold\r\n\r\n                    text-gray-500\r\n\r\n                    uppercase\r\n                    mb-2\r\n                    block\r\n                  ",
									children: "Description"
								}), /* @__PURE__ */ (0, U.jsx)("textarea", {
									value: s,
									onChange: (e) => c(e.target.value),
									placeholder: "Enter meeting description",
									className: "\r\n                    w-full\r\n\r\n                    rounded-xl\r\n\r\n                    bg-[#eef2f7]\r\n\r\n                    border\r\n                    border-gray-200\r\n\r\n                    px-4\r\n                    py-3\r\n\r\n                    text-base\r\n\r\n                    resize-none\r\n\r\n                    h-[120px]\r\n                  "
								})]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-2",
								children: [
									/* @__PURE__ */ (0, U.jsx)("label", {
										className: "\r\n      text-xs\r\n      md:text-sm\r\n      tracking-[2px]\r\n      font-semibold\r\n      text-gray-500\r\n      uppercase\r\n      mb-2\r\n      block\r\n    ",
										children: "Start Date"
									}),
									/* @__PURE__ */ (0, U.jsxs)(zd, { children: [/* @__PURE__ */ (0, U.jsx)(Bd, {
										asChild: !0,
										children: /* @__PURE__ */ (0, U.jsxs)(T, {
											variant: "outline",
											className: w("w-full h-12 rounded-xl bg-[#eef2f7] hover:bg-[#eef2f7] border border-gray-200 text-base px-4 justify-start text-left font-normal hover:text-[#0f172a] text-[#0f172a]", !l && "text-gray-500"),
											children: [/* @__PURE__ */ (0, U.jsx)(He, { className: "mr-2 h-4 w-4 text-[#0b2a7a]" }), l ? Od(l, "PPP") : /* @__PURE__ */ (0, U.jsx)("span", { children: "Pick a date" })]
										})
									}), /* @__PURE__ */ (0, U.jsx)(Vd, {
										className: "w-auto p-0 z-[100]",
										align: "start",
										children: /* @__PURE__ */ (0, U.jsx)(_m, {
											mode: "single",
											selected: l,
											onSelect: u,
											initialFocus: !0,
											disabled: (e) => {
												let t = /* @__PURE__ */ new Date();
												return t.setHours(0, 0, 0, 0), e < t;
											}
										})
									})] }),
									L.startDate && /* @__PURE__ */ (0, U.jsx)("p", {
										className: "text-xs text-red-500 mt-1 font-semibold",
										children: L.startDate
									})
								]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "\r\n                  flex\r\n\r\n                  flex-col\r\n                  sm:flex-row\r\n\r\n                  gap-4\r\n                ",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex-1 space-y-2",
									children: [
										/* @__PURE__ */ (0, U.jsx)("label", {
											className: "\r\n                      text-xs\r\n                      md:text-sm\r\n\r\n                      tracking-[2px]\r\n\r\n                      font-semibold\r\n\r\n                      text-gray-500\r\n\r\n                      uppercase\r\n                      mb-2\r\n                    block\r\n                    ",
											children: "Start Time"
										}),
										/* @__PURE__ */ (0, U.jsx)(je, {
											type: "time",
											value: d,
											onChange: (e) => f(e.target.value),
											disabled: x,
											min: B() ? z : void 0,
											className: "\r\n                      h-12\r\n\r\n                      rounded-xl\r\n\r\n                      bg-[#eef2f7]\r\n\r\n                      border\r\n                      border-gray-200\r\n\r\n                      text-base\r\n\r\n                      px-4\r\n                    "
										}),
										L.startTime && /* @__PURE__ */ (0, U.jsx)("p", {
											className: "text-xs text-red-500 mt-1 font-semibold",
											children: L.startTime
										})
									]
								}), !x && /* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex-1 space-y-2",
									children: [
										/* @__PURE__ */ (0, U.jsx)("label", {
											className: "\r\n                        text-xs\r\n                        md:text-sm\r\n\r\n                        tracking-[2px]\r\n\r\n                        font-semibold\r\n\r\n                        text-gray-500\r\n\r\n                        uppercase\r\n                        mb-2\r\n                      block\r\n                      ",
											children: "End Time"
										}),
										/* @__PURE__ */ (0, U.jsx)(je, {
											type: "time",
											value: p,
											onChange: (e) => m(e.target.value),
											min: B() ? d > z ? d : z : void 0,
											className: "\r\n                        h-12\r\n\r\n                        rounded-xl\r\n\r\n                        bg-[#eef2f7]\r\n\r\n                        border\r\n                        border-gray-200\r\n\r\n                        text-base\r\n\r\n                        px-4\r\n                      "
										}),
										L.endTime && /* @__PURE__ */ (0, U.jsx)("p", {
											className: "text-xs text-red-500 mt-1 font-semibold",
											children: L.endTime
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex items-center gap-2 -mt-3",
								children: [/* @__PURE__ */ (0, U.jsx)("input", {
									type: "checkbox",
									checked: x,
									onChange: () => S(!x),
									className: "\r\n                   \r\n                    w-4\r\n                    h-4\r\n\r\n                    accent-[#0b2a7a]\r\n                  "
								}), /* @__PURE__ */ (0, U.jsx)("label", {
									className: "text-sm text-gray-700",
									children: "All Day"
								})]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, U.jsx)("label", {
									className: "\r\n                    text-xs\r\n                    md:text-sm\r\n\r\n                    tracking-[2px]\r\n\r\n                    font-semibold\r\n\r\n                    text-gray-500\r\n\r\n                    uppercase\r\n                    mb-2\r\n                    block\r\n                  ",
									children: "Recurrence"
								}), /* @__PURE__ */ (0, U.jsxs)(nu, {
									value: k,
									onValueChange: A,
									children: [/* @__PURE__ */ (0, U.jsx)(iu, {
										className: "h-12 w-full rounded-xl bg-[#eef2f7] border border-gray-200 px-4 text-base outline-none text-[#0f172a] focus:ring-2 focus:ring-blue-100",
										children: /* @__PURE__ */ (0, U.jsx)(ru, { placeholder: "Select Recurrence" })
									}), /* @__PURE__ */ (0, U.jsxs)(au, { children: [
										/* @__PURE__ */ (0, U.jsx)(ou, {
											value: "Never",
											children: "Never"
										}),
										/* @__PURE__ */ (0, U.jsx)(ou, {
											value: "Every Day",
											children: "Every Day"
										}),
										/* @__PURE__ */ (0, U.jsx)(ou, {
											value: "Every Weekday (Mon-Fri)",
											children: "Every Weekday (Mon-Fri)"
										}),
										/* @__PURE__ */ (0, U.jsx)(ou, {
											value: "Every Week",
											children: "Every Week"
										}),
										/* @__PURE__ */ (0, U.jsx)(ou, {
											value: "Every Month",
											children: "Every Month"
										})
									] })]
								})]
							}),
							k !== "Never" && /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-3",
								children: [/* @__PURE__ */ (0, U.jsx)("label", {
									className: "\r\n                        text-xs\r\n                        md:text-sm\r\n\r\n                        tracking-[2px]\r\n\r\n                        font-semibold\r\n\r\n                        text-gray-500\r\n\r\n                        uppercase\r\n                        mb-2\r\n                        block\r\n                      ",
									children: "Repeat On Days"
								}), /* @__PURE__ */ (0, U.jsx)("div", {
									className: "\r\n                        flex\r\n                        gap-2\r\n                        flex-wrap\r\n                      ",
									children: ym.map((e, t) => /* @__PURE__ */ (0, U.jsx)("button", {
										onClick: () => ie(t),
										className: `
                            w-10
                            h-10

                            rounded-xl

                            text-sm
                            font-semibold

                            transition-all

                            ${D.includes(t) ? "bg-[#0b2a7a] text-white" : "bg-white border border-gray-300 text-gray-500"}
                          `,
										children: e
									}, t))
								})]
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "mt-8",
								children: [
									/* @__PURE__ */ (0, U.jsx)("label", {
										className: "\r\n                        block\r\n                        text-[14px]\r\n                        font-semibold\r\n                        tracking-[2px]\r\n                        uppercase\r\n                        text-[#64748b]\r\n                        mb-2\r\n                      ",
										children: "End Recurrence After"
									}),
									/* @__PURE__ */ (0, U.jsxs)("div", {
										className: "flex items-center gap-3",
										children: [
											/* @__PURE__ */ (0, U.jsx)("input", {
												type: "number",
												defaultValue: 10,
												className: "\r\n                          w-[96px]\r\n                          h-[42px]\r\n                          rounded-[12px]\r\n                          border\r\n                          border-[#d9e0ea]\r\n                          bg-[#eef2f6]\r\n                          px-4\r\n                          text-[16px]\r\n                          text-[#0f172a]\r\n                          outline-none\r\n                        "
											}),
											/* @__PURE__ */ (0, U.jsxs)(nu, {
												defaultValue: "Weeks",
												children: [/* @__PURE__ */ (0, U.jsx)(iu, {
													className: "w-[110px] h-[42px] rounded-[12px] border border-[#d9e0ea] bg-[#eef2f6] px-3 text-[16px] text-[#0f172a] outline-none",
													children: /* @__PURE__ */ (0, U.jsx)(ru, { placeholder: "Weeks" })
												}), /* @__PURE__ */ (0, U.jsxs)(au, { children: [
													/* @__PURE__ */ (0, U.jsx)(ou, {
														value: "Weeks",
														children: "Weeks"
													}),
													/* @__PURE__ */ (0, U.jsx)(ou, {
														value: "Days",
														children: "Days"
													}),
													/* @__PURE__ */ (0, U.jsx)(ou, {
														value: "Months",
														children: "Months"
													})
												] })]
											}),
											/* @__PURE__ */ (0, U.jsx)("span", {
												className: "text-[16px] text-[#64748b]",
												children: "occurrences"
											})
										]
									}),
									/* @__PURE__ */ (0, U.jsxs)("div", {
										className: "flex items-center gap-2 mt-3",
										children: [/* @__PURE__ */ (0, U.jsx)("input", {
											type: "checkbox",
											checked: C,
											onChange: () => E(!C),
											className: "w-5 h-5 rounded border-[#cbd5e1]"
										}), /* @__PURE__ */ (0, U.jsx)("span", {
											className: "text-[16px] text-[#64748b]",
											children: "Never"
										})]
									})
								]
							})] }),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "\r\n                  flex\r\n\r\n                  flex-col\r\n                  sm:flex-row\r\n\r\n                  gap-4\r\n\r\n                  pt-4\r\n                ",
								children: [/* @__PURE__ */ (0, U.jsx)(T, {
									variant: "outline",
									onClick: () => {
										t(!1), i();
									},
									className: "\r\n                    h-12\r\n\r\n                    w-full\r\n                    sm:w-[150px]\r\n\r\n                    rounded-xl\r\n\r\n                    text-base\r\n\r\n                    bg-white\r\n                  ",
									children: "Cancel"
								}), /* @__PURE__ */ (0, U.jsx)(T, {
									onClick: async () => {
										let e = {};
										a.trim() || (e.title = "Meeting title is required");
										let r = /* @__PURE__ */ new Date();
										r.setHours(0, 0, 0, 0);
										let i = l ? new Date(l) : null;
										if (!i) e.startDate = "Start date is required";
										else {
											i.setHours(0, 0, 0, 0), i < r && (e.startDate = "Past dates are not allowed");
											let t = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 5), [n, a] = d.split(":").map(Number), [o, s] = p.split(":").map(Number), [c, l] = t.split(":").map(Number), u = n * 60 + a, f = o * 60 + s, m = c * 60 + l;
											i.getTime() === r.getTime() && (u < m && (e.startTime = "Start time cannot be in the past", g.error("Start time is in the past")), f < m && (e.endTime = "End time cannot be in the past")), u >= f && (e.endTime = "End time must be greater than start time");
										}
										if (d || (e.startTime = "Start time is required"), p || (e.endTime = "End time is required"), Object.keys(e).length > 0) {
											R(e), g.error("Please fix the highlighted errors before scheduling");
											return;
										}
										if (j.length === 0) {
											g.error("Please add at least one participant");
											return;
										}
										R({});
										try {
											b(!0);
											let e = localStorage.getItem("token"), r = localStorage.getItem("email") || "host@example.com", i = localStorage.getItem("name") || "Host User";
											if (e) try {
												let t = e.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), n = decodeURIComponent(atob(t).split("").map(function(e) {
													return "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2);
												}).join("")), a = JSON.parse(n);
												a.email && (r = a.email), a.name && (i = a.name);
											} catch (e) {
												console.warn("Could not decode token", e);
											}
											let h = j.map((e) => e.email), v = l ? Od(l, "yyyy-MM-dd") : "", x = `${v}T${d}`, S = `${v}T${p}`, C, w;
											try {
												C = await y.post("/api/meeting/schedule/", {
													email: r,
													name: i,
													title: a,
													description: s,
													datetime: x,
													end_datetime: S,
													participant_emails: h
												}), w = C.data;
											} catch (e) {
												console.error("[AdvanceSchedule] API Error:", e), g.error(e.response?.data?.error || "Server returned an unexpected response.");
												return;
											}
											if (C.status === 201) {
												let e = w.meeting_link || (w.meeting_path ? `${window.location.origin}${w.meeting_path}` : `${window.location.origin}/${w.meeting_code}/${w.meeting_id}`);
												_(e), g.success("Meeting scheduled! Link copied to clipboard.");
												try {
													await navigator.clipboard.writeText(e);
												} catch {}
												n({
													title: a,
													description: s,
													startDate: l,
													startTime: d,
													endTime: p,
													participants: j.length,
													link: e,
													meeting_id: w.meeting_id
												}), t(!1), o(""), c(""), u(null), f("09:00"), m("10:00");
											} else console.error("[AdvanceSchedule] API error response:", w), g.error(w.error || w.detail || "Failed to schedule meeting.");
										} catch (e) {
											console.error("[AdvanceSchedule] Network/fetch error:", e), g.error("Scheduling failed. Network error.");
										} finally {
											b(!1);
										}
									},
									disabled: v,
									className: "\r\n                    bg-[#002266]\r\n                    hover:bg-[#09205e]\r\n\r\n                    text-white\r\n\r\n                    h-12\r\n\r\n                    w-full\r\n                    sm:w-[190px]\r\n\r\n                    rounded-xl\r\n\r\n                    text-base\r\n                  ",
									children: v ? "Scheduling..." : "Schedule Now"
								})]
							}),
							h && /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "\r\n                      mt-6\r\n\r\n                      bg-green-50\r\n\r\n                      border\r\n                      border-green-200\r\n\r\n                      rounded-2xl\r\n\r\n                      p-4\r\n                    ",
								children: [/* @__PURE__ */ (0, U.jsx)("p", {
									className: "\r\n                        text-sm\r\n                        text-gray-500\r\n                      ",
									children: "Meeting Link"
								}), /* @__PURE__ */ (0, U.jsx)("a", {
									href: h,
									target: "_blank",
									rel: "noreferrer",
									className: "\r\n                        text-[#0b2a7a]\r\n                        font-semibold\r\n                        break-all\r\n                      ",
									children: h
								})]
							})
						]
					}), /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "space-y-5",
						children: [/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "space-y-2",
							children: [
								/* @__PURE__ */ (0, U.jsx)("label", {
									className: "text-xs md:text-sm tracking-[2px] font-bold text-gray-505 text-gray-500 uppercase mb-2 block",
									children: "Add People To Invite"
								}),
								/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, U.jsxs)("div", {
										className: "flex-1",
										children: [/* @__PURE__ */ (0, U.jsx)("input", {
											type: "text",
											value: P,
											onChange: (e) => F(e.target.value),
											list: "available-users-list",
											placeholder: "Invite emails (separated by commas)...",
											className: "w-full h-12 rounded-xl bg-[#eef2f7] border border-gray-200 text-base px-4 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none transition-all duration-200 text-[#0f172a]"
										}), /* @__PURE__ */ (0, U.jsx)("datalist", {
											id: "available-users-list",
											children: ee.map((e, t) => /* @__PURE__ */ (0, U.jsxs)("option", {
												value: e.email,
												children: [
													e.name || e.username,
													" (",
													e.email,
													")"
												]
											}, t))
										})]
									}), /* @__PURE__ */ (0, U.jsx)(T, {
										type: "button",
										onClick: ne,
										className: "h-12 bg-[#0b2a7a] hover:bg-[#081e59] text-white px-5 rounded-xl font-semibold cursor-pointer transition-all active:scale-95 shadow-sm",
										children: "Add"
									})]
								}),
								I && /* @__PURE__ */ (0, U.jsx)("p", {
									className: "text-xs text-red-500 mt-1 font-medium",
									children: I
								})
							]
						}), /* @__PURE__ */ (0, U.jsx)("div", {
							className: "border border-gray-100 rounded-2xl overflow-y-auto max-h-[300px] bg-white divide-y divide-gray-100 shadow-inner",
							children: j.map((e, t) => /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, U.jsx)("img", {
										src: `https://i.pravatar.cc/100?u=${e.email}`,
										alt: "",
										className: "w-10 h-10 rounded-full border border-gray-250 border-gray-200 object-cover"
									}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("h3", {
										className: "text-sm font-semibold text-gray-800",
										children: e.name
									}), /* @__PURE__ */ (0, U.jsx)("p", {
										className: "text-gray-400 text-xs",
										children: e.email
									})] })]
								}), /* @__PURE__ */ (0, U.jsx)("button", {
									type: "button",
									onClick: () => re(e.email),
									className: "text-gray-400 hover:text-red-500 p-1.5 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",
									title: "Remove attendee",
									children: /* @__PURE__ */ (0, U.jsx)("svg", {
										className: "w-4 h-4",
										fill: "none",
										viewBox: "0 0 24 24",
										stroke: "currentColor",
										children: /* @__PURE__ */ (0, U.jsx)("path", {
											strokeLinecap: "round",
											strokeLinejoin: "round",
											strokeWidth: 2,
											d: "M6 18L18 6M6 6l12 12"
										})
									})
								})]
							}, t))
						})]
					})]
				})
			})]
		})
	});
}
//#endregion
//#region src/components/huddle/CreateHuddle.jsx
function xm({ onAddSession: e, onCancelSession: t }) {
	let [n, r] = (0, H.useState)(!1), [i, a] = (0, H.useState)(!1), [o, c] = (0, H.useState)(!1), [l, u] = (0, H.useState)("Instant Huddle"), [d, p] = (0, H.useState)("Quick instant meeting created with one click"), [m, h] = (0, H.useState)(""), [_, v] = (0, H.useState)(""), [b, x] = (0, H.useState)(!1), [S, C] = (0, H.useState)(""), [w, E] = (0, H.useState)(!1), [D, O] = (0, H.useState)(!1), k = s(), A = async () => {
		try {
			E(!0);
			let e = localStorage.getItem("token"), t = sessionStorage.getItem("api_key") || localStorage.getItem("api_key") || "", n = localStorage.getItem("email") || "host@example.com", r = localStorage.getItem("name") || "Host User";
			if (e) try {
				let t = e.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), i = decodeURIComponent(atob(t).split("").map((e) => "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)).join("")), a = JSON.parse(i);
				a.email && (n = a.email), a.name && (r = a.name);
			} catch (e) {
				console.warn("Could not decode token", e);
			}
			let i = await y.post("/api/meeting/schedule/", {
				email: n,
				name: r,
				title: l,
				description: d,
				datetime: (/* @__PURE__ */ new Date()).toISOString(),
				participant_emails: []
			});
			if (i.status === 201) {
				let e = i.data, n = t || "", r = e.meeting_id, o = e.meeting_path || `/huddle/a/${n}/${r}`;
				h(`${window.location.origin}${o}`), v(r), c(!1), a(!0), g.success("Instant meeting created");
			} else g.error("Failed to create instant meeting");
		} catch (e) {
			console.error("Error creating instant meeting:", e), g.error("Failed to create instant meeting");
		} finally {
			E(!1);
		}
	};
	return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [
		/* @__PURE__ */ (0, U.jsxs)("div", {
			className: "bg-[#162B66] rounded-2xl p-5 text-white border border-white/10 shadow-[0_8px_24px_rgba(22,43,102,0.14)]",
			children: [
				/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2.5 mb-2",
					children: [/* @__PURE__ */ (0, U.jsx)("div", {
						className: "w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center",
						children: /* @__PURE__ */ (0, U.jsx)(f, { className: "w-4 h-4 text-blue-200" })
					}), /* @__PURE__ */ (0, U.jsx)("h2", {
						className: "font-semibold text-base tracking-tight",
						children: "Create a Huddle"
					})]
				}),
				/* @__PURE__ */ (0, U.jsx)("p", {
					className: "text-blue-100/80 text-xs leading-relaxed mb-4",
					children: "Start an instant room or schedule a session with your team."
				}),
				/* @__PURE__ */ (0, U.jsxs)(Ql, { children: [/* @__PURE__ */ (0, U.jsx)($l, {
					asChild: !0,
					children: /* @__PURE__ */ (0, U.jsxs)(T, {
						variant: "outline",
						className: "w-full bg-white text-slate-900 border-white hover:bg-slate-50 rounded-xl font-medium text-sm flex items-center justify-center gap-2 h-10 transition-colors cursor-pointer shadow-xs",
						children: [/* @__PURE__ */ (0, U.jsx)(tt, { className: "w-4 h-4" }), "New Huddle"]
					})
				}), /* @__PURE__ */ (0, U.jsxs)(eu, {
					align: "center",
					sideOffset: 8,
					className: "w-[var(--radix-dropdown-menu-trigger-width)] rounded-2xl border border-slate-200 bg-white shadow-xl p-2 z-50",
					children: [
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "px-3 py-2 border-b border-slate-100 mb-1.5",
							children: [/* @__PURE__ */ (0, U.jsx)("p", {
								className: "font-semibold text-slate-900 text-xs",
								children: "Start a meeting"
							}), /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-[11px] text-slate-500",
								children: "Choose how you want to meet"
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)(tu, {
							onClick: () => {
								u("Instant Huddle"), p("Quick instant meeting created with one click"), c(!0);
							},
							className: "rounded-xl p-3 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 mb-1 outline-none",
							children: [/* @__PURE__ */ (0, U.jsx)("div", {
								className: "p-2 bg-indigo-50 rounded-lg text-[#162B66]",
								children: /* @__PURE__ */ (0, U.jsx)(ot, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("p", {
								className: "font-medium text-sm text-slate-900",
								children: "Instant Meeting"
							}), /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Start right now with a shareable link"
							})] })]
						}),
						/* @__PURE__ */ (0, U.jsxs)(tu, {
							onClick: () => r(!0),
							className: "rounded-xl p-3 cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-3 outline-none",
							children: [/* @__PURE__ */ (0, U.jsx)("div", {
								className: "p-2 bg-indigo-50 rounded-lg text-[#162B66]",
								children: /* @__PURE__ */ (0, U.jsx)(He, { className: "w-4 h-4" })
							}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("p", {
								className: "font-medium text-sm text-slate-900",
								children: "Scheduled Meeting"
							}), /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-xs text-slate-500",
								children: "Pick a date, time, and invite attendees"
							})] })]
						})
					]
				})] })
			]
		}),
		/* @__PURE__ */ (0, U.jsx)(bm, {
			open: n,
			setOpen: r,
			onAddSession: e,
			onCancelSession: t
		}),
		/* @__PURE__ */ (0, U.jsx)(se, {
			open: o,
			onOpenChange: c,
			children: /* @__PURE__ */ (0, U.jsx)(ve, {
				className: "w-[460px] max-w-[92vw] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl text-slate-800",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex flex-col space-y-4",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-3 pb-3 border-b border-slate-100",
						children: [/* @__PURE__ */ (0, U.jsx)("div", {
							className: "p-2 bg-indigo-50 rounded-xl text-[#162B66]",
							children: /* @__PURE__ */ (0, U.jsx)(ot, { className: "w-4 h-4" })
						}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("h2", {
							className: "text-base font-semibold text-slate-900",
							children: "Instant Meeting Details"
						}), /* @__PURE__ */ (0, U.jsx)("p", {
							className: "text-xs text-slate-500",
							children: "Set a title and optional description for your room."
						})] })]
					}), /* @__PURE__ */ (0, U.jsxs)("form", {
						onSubmit: (e) => {
							e.preventDefault(), A();
						},
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, U.jsx)("label", {
									className: "text-xs font-medium text-slate-700 block",
									children: "Meeting title"
								}), /* @__PURE__ */ (0, U.jsx)("input", {
									type: "text",
									required: !0,
									value: l,
									onChange: (e) => u(e.target.value),
									className: "w-full px-3.5 h-10 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-sm outline-none transition-all bg-white",
									placeholder: "e.g. Quick Standup"
								})]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, U.jsx)("label", {
									className: "text-xs font-medium text-slate-700 block",
									children: "Description"
								}), /* @__PURE__ */ (0, U.jsx)("textarea", {
									value: d,
									onChange: (e) => p(e.target.value),
									rows: 3,
									className: "w-full p-3.5 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-sm outline-none transition-all bg-white resize-none",
									placeholder: "Optional meeting notes..."
								})]
							}),
							/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex gap-2.5 pt-2",
								children: [/* @__PURE__ */ (0, U.jsx)(T, {
									type: "button",
									variant: "outline",
									className: "flex-1 h-10 rounded-xl font-medium border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer text-sm",
									onClick: () => c(!1),
									children: "Cancel"
								}), /* @__PURE__ */ (0, U.jsx)(T, {
									type: "submit",
									disabled: w,
									className: "flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-10 rounded-xl font-medium cursor-pointer text-sm disabled:opacity-50",
									children: w ? "Creating..." : "Create Meeting"
								})]
							})
						]
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, U.jsx)(se, {
			open: i,
			onOpenChange: a,
			children: /* @__PURE__ */ (0, U.jsx)(ve, {
				className: "w-[460px] max-w-[92vw] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl text-slate-800",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex flex-col items-center text-center space-y-4",
					children: [
						/* @__PURE__ */ (0, U.jsx)("div", {
							className: "w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#162B66] border border-indigo-100",
							children: /* @__PURE__ */ (0, U.jsx)(f, { className: "w-6 h-6" })
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, U.jsx)("h2", {
								className: "text-lg font-semibold text-slate-900",
								children: "Your meeting is ready"
							}), /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-xs text-slate-500 max-w-sm",
								children: "Share this link with participants or invite them directly by email."
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "w-full flex items-center gap-2 p-2 bg-[#F7F8FA] rounded-xl border border-slate-200/80",
							children: [/* @__PURE__ */ (0, U.jsx)("input", {
								type: "text",
								readOnly: !0,
								value: m,
								className: "flex-1 min-w-0 bg-transparent text-xs font-mono text-slate-600 select-all outline-none pl-1.5"
							}), /* @__PURE__ */ (0, U.jsx)(T, {
								size: "sm",
								variant: "outline",
								className: "shrink-0 text-xs px-3 h-8 rounded-lg border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-medium cursor-pointer flex items-center gap-1.5",
								onClick: async () => {
									try {
										await navigator.clipboard.writeText(m), x(!0), g.success("Meeting link copied"), setTimeout(() => x(!1), 2e3);
									} catch (e) {
										console.error(e), g.error("Failed to copy link");
									}
								},
								children: b ? /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(De, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ (0, U.jsx)("span", {
									className: "text-emerald-600",
									children: "Copied"
								})] }) : /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(N, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, U.jsx)("span", { children: "Copy" })] })
							})]
						}),
						/* @__PURE__ */ (0, U.jsx)("div", { className: "h-px bg-slate-100 w-full" }),
						/* @__PURE__ */ (0, U.jsxs)("form", {
							onSubmit: async (e) => {
								e.preventDefault();
								let t = S.trim();
								if (!t) return;
								let n = t.split(",").map((e) => e.trim()).filter(Boolean);
								if (n.length === 0) return;
								let r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, i = n.filter((e) => !r.test(e));
								if (i.length > 0) {
									g.error(`Invalid email format: ${i.join(", ")}`);
									return;
								}
								try {
									O(!0);
									let e = n.map((e) => y.post("/api/meeting/invite/", {
										meeting_id: _,
										email: e
									}));
									await Promise.all(e), g.success(`Invited ${n.length} participant(s)`), C("");
								} catch (e) {
									console.error(e), g.error("Error sending invitation(s)");
								} finally {
									O(!1);
								}
							},
							className: "w-full space-y-2",
							children: [/* @__PURE__ */ (0, U.jsx)("label", {
								className: "text-xs font-medium text-slate-600 text-left block",
								children: "Invite by email"
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "relative flex-1",
									children: [/* @__PURE__ */ (0, U.jsx)(te, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" }), /* @__PURE__ */ (0, U.jsx)("input", {
										type: "text",
										required: !0,
										placeholder: "Emails separated by commas...",
										value: S,
										onChange: (e) => C(e.target.value),
										className: "w-full pl-9 pr-3 h-9 border border-slate-200 focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl text-xs outline-none transition-all bg-white"
									})]
								}), /* @__PURE__ */ (0, U.jsx)(T, {
									type: "submit",
									disabled: D,
									className: "bg-[#162B66] hover:bg-[#1E3A8A] text-white rounded-xl px-4 h-9 text-xs font-medium transition-colors cursor-pointer shrink-0 disabled:opacity-50",
									children: D ? "Sending..." : "Invite"
								})]
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex gap-2.5 w-full pt-1",
							children: [/* @__PURE__ */ (0, U.jsxs)(T, {
								variant: "outline",
								className: "flex-1 h-10 rounded-xl font-medium border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer text-sm",
								onClick: () => {
									navigator.share ? navigator.share({
										title: "Join my Huddle Meeting",
										text: "Click the link to join my huddle meeting",
										url: m
									}).catch(console.error) : g("Native sharing unavailable. Copy the link or invite by email.");
								},
								children: [/* @__PURE__ */ (0, U.jsx)(rt, { className: "w-4 h-4 mr-1.5" }), "Share"]
							}), /* @__PURE__ */ (0, U.jsxs)(T, {
								className: "flex-1 bg-[#162B66] hover:bg-[#1E3A8A] text-white h-10 rounded-xl font-medium cursor-pointer text-sm",
								onClick: () => {
									try {
										k(new URL(m).pathname);
									} catch {
										k(`/lobby/${_}`);
									}
								},
								children: [/* @__PURE__ */ (0, U.jsx)(We, { className: "w-4 h-4 mr-1.5" }), "Join Meeting"]
							})]
						})
					]
				})
			})
		})
	] });
}
//#endregion
//#region src/components/huddle/ScheduledMeetings.jsx
var Sm = /* @__PURE__ */ a((/* @__PURE__ */ v(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs = r();
	})(e, (function() {
		var e = 1e3, t = 6e4, n = 36e5, r = "millisecond", i = "second", a = "minute", o = "hour", s = "day", c = "week", l = "month", u = "quarter", d = "year", f = "date", p = "Invalid Date", m = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/, h = /\[([^\]]+)]|YYYY|YY|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g, g = {
			name: "en",
			weekdays: "Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday".split("_"),
			months: "January_February_March_April_May_June_July_August_September_October_November_December".split("_"),
			ordinal: function(e) {
				var t = [
					"th",
					"st",
					"nd",
					"rd"
				], n = e % 100;
				return "[" + e + (t[(n - 20) % 10] || t[n] || t[0]) + "]";
			}
		}, _ = function(e, t, n) {
			var r = String(e);
			return !r || r.length >= t ? e : "" + Array(t + 1 - r.length).join(n) + e;
		}, v = {
			s: _,
			z: function(e) {
				var t = -e.utcOffset(), n = Math.abs(t), r = Math.floor(n / 60), i = n % 60;
				return (t <= 0 ? "+" : "-") + _(r, 2, "0") + ":" + _(i, 2, "0");
			},
			m: function e(t, n) {
				if (t.date() < n.date()) return -e(n, t);
				var r = 12 * (n.year() - t.year()) + (n.month() - t.month()), i = t.clone().add(r, l), a = n - i < 0, o = t.clone().add(r + (a ? -1 : 1), l);
				return +(-(r + (n - i) / (a ? i - o : o - i)) || 0);
			},
			a: function(e) {
				return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
			},
			p: function(e) {
				return {
					M: l,
					y: d,
					w: c,
					d: s,
					D: f,
					h: o,
					m: a,
					s: i,
					ms: r,
					Q: u
				}[e] || String(e || "").toLowerCase().replace(/s$/, "");
			},
			u: function(e) {
				return e === void 0;
			}
		}, y = "en", b = {};
		b[y] = g;
		var x = "$isDayjsObject", S = function(e) {
			return e instanceof E || !(!e || !e[x]);
		}, C = function e(t, n, r) {
			var i;
			if (!t) return y;
			if (typeof t == "string") {
				var a = t.toLowerCase();
				b[a] && (i = a), n && (b[a] = n, i = a);
				var o = t.split("-");
				if (!i && o.length > 1) return e(o[0]);
			} else {
				var s = t.name;
				b[s] = t, i = s;
			}
			return !r && i && (y = i), i || !r && y;
		}, w = function(e, t) {
			if (S(e)) return e.clone();
			var n = typeof t == "object" ? t : {};
			return n.date = e, n.args = arguments, new E(n);
		}, T = v;
		T.l = C, T.i = S, T.w = function(e, t) {
			return w(e, {
				locale: t.$L,
				utc: t.$u,
				x: t.$x,
				$offset: t.$offset
			});
		};
		var E = function() {
			function g(e) {
				this.$L = C(e.locale, null, !0), this.parse(e), this.$x = this.$x || e.x || {}, this[x] = !0;
			}
			var _ = g.prototype;
			return _.parse = function(e) {
				this.$d = function(e) {
					var t = e.date, n = e.utc;
					if (t === null) return /* @__PURE__ */ new Date(NaN);
					if (T.u(t)) return /* @__PURE__ */ new Date();
					if (t instanceof Date) return new Date(t);
					if (typeof t == "string" && !/Z$/i.test(t)) {
						var r = t.match(m);
						if (r) {
							var i = r[2] - 1 || 0, a = (r[7] || "0").substring(0, 3);
							return n ? new Date(Date.UTC(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a)) : new Date(r[1], i, r[3] || 1, r[4] || 0, r[5] || 0, r[6] || 0, a);
						}
					}
					return new Date(t);
				}(e), this.init();
			}, _.init = function() {
				var e = this.$d;
				this.$y = e.getFullYear(), this.$M = e.getMonth(), this.$D = e.getDate(), this.$W = e.getDay(), this.$H = e.getHours(), this.$m = e.getMinutes(), this.$s = e.getSeconds(), this.$ms = e.getMilliseconds();
			}, _.$utils = function() {
				return T;
			}, _.isValid = function() {
				return this.$d.toString() !== p;
			}, _.isSame = function(e, t) {
				var n = w(e);
				return this.startOf(t) <= n && n <= this.endOf(t);
			}, _.isAfter = function(e, t) {
				return w(e) < this.startOf(t);
			}, _.isBefore = function(e, t) {
				return this.endOf(t) < w(e);
			}, _.$g = function(e, t, n) {
				return T.u(e) ? this[t] : this.set(n, e);
			}, _.unix = function() {
				return Math.floor(this.valueOf() / 1e3);
			}, _.valueOf = function() {
				return this.$d.getTime();
			}, _.startOf = function(e, t) {
				var n = this, r = !!T.u(t) || t, u = T.p(e), p = function(e, t) {
					var i = T.w(n.$u ? Date.UTC(n.$y, t, e) : new Date(n.$y, t, e), n);
					return r ? i : i.endOf(s);
				}, m = function(e, t) {
					return T.w(n.toDate()[e].apply(n.toDate("s"), (r ? [
						0,
						0,
						0,
						0
					] : [
						23,
						59,
						59,
						999
					]).slice(t)), n);
				}, h = this.$W, g = this.$M, _ = this.$D, v = "set" + (this.$u ? "UTC" : "");
				switch (u) {
					case d: return r ? p(1, 0) : p(31, 11);
					case l: return r ? p(1, g) : p(0, g + 1);
					case c:
						var y = this.$locale().weekStart || 0, b = (h < y ? h + 7 : h) - y;
						return p(r ? _ - b : _ + (6 - b), g);
					case s:
					case f: return m(v + "Hours", 0);
					case o: return m(v + "Minutes", 1);
					case a: return m(v + "Seconds", 2);
					case i: return m(v + "Milliseconds", 3);
					default: return this.clone();
				}
			}, _.endOf = function(e) {
				return this.startOf(e, !1);
			}, _.$set = function(e, t) {
				var n, c = T.p(e), u = "set" + (this.$u ? "UTC" : ""), p = (n = {}, n[s] = u + "Date", n[f] = u + "Date", n[l] = u + "Month", n[d] = u + "FullYear", n[o] = u + "Hours", n[a] = u + "Minutes", n[i] = u + "Seconds", n[r] = u + "Milliseconds", n)[c], m = c === s ? this.$D + (t - this.$W) : t;
				if (c === l || c === d) {
					var h = this.clone().set(f, 1);
					h.$d[p](m), h.init(), this.$d = h.set(f, Math.min(this.$D, h.daysInMonth())).$d;
				} else p && this.$d[p](m);
				return this.init(), this;
			}, _.set = function(e, t) {
				return this.clone().$set(e, t);
			}, _.get = function(e) {
				return this[T.p(e)]();
			}, _.add = function(r, u) {
				var f, p = this;
				r = Number(r);
				var m = T.p(u), h = function(e) {
					var t = w(p);
					return T.w(t.date(t.date() + Math.round(e * r)), p);
				};
				if (m === l) return this.set(l, this.$M + r);
				if (m === d) return this.set(d, this.$y + r);
				if (m === s) return h(1);
				if (m === c) return h(7);
				var g = (f = {}, f[a] = t, f[o] = n, f[i] = e, f)[m] || 1, _ = this.$d.getTime() + r * g;
				return T.w(_, this);
			}, _.subtract = function(e, t) {
				return this.add(-1 * e, t);
			}, _.format = function(e) {
				var t = this, n = this.$locale();
				if (!this.isValid()) return n.invalidDate || p;
				var r = e || "YYYY-MM-DDTHH:mm:ssZ", i = T.z(this), a = this.$H, o = this.$m, s = this.$M, c = n.weekdays, l = n.months, u = n.meridiem, d = function(e, n, i, a) {
					return e && (e[n] || e(t, r)) || i[n].slice(0, a);
				}, f = function(e) {
					return T.s(a % 12 || 12, e, "0");
				}, m = u || function(e, t, n) {
					var r = e < 12 ? "AM" : "PM";
					return n ? r.toLowerCase() : r;
				};
				return r.replace(h, (function(e, r) {
					return r || function(e) {
						switch (e) {
							case "YY": return String(t.$y).slice(-2);
							case "YYYY": return T.s(t.$y, 4, "0");
							case "M": return s + 1;
							case "MM": return T.s(s + 1, 2, "0");
							case "MMM": return d(n.monthsShort, s, l, 3);
							case "MMMM": return d(l, s);
							case "D": return t.$D;
							case "DD": return T.s(t.$D, 2, "0");
							case "d": return String(t.$W);
							case "dd": return d(n.weekdaysMin, t.$W, c, 2);
							case "ddd": return d(n.weekdaysShort, t.$W, c, 3);
							case "dddd": return c[t.$W];
							case "H": return String(a);
							case "HH": return T.s(a, 2, "0");
							case "h": return f(1);
							case "hh": return f(2);
							case "a": return m(a, o, !0);
							case "A": return m(a, o, !1);
							case "m": return String(o);
							case "mm": return T.s(o, 2, "0");
							case "s": return String(t.$s);
							case "ss": return T.s(t.$s, 2, "0");
							case "SSS": return T.s(t.$ms, 3, "0");
							case "Z": return i;
						}
						return null;
					}(e) || i.replace(":", "");
				}));
			}, _.utcOffset = function() {
				return 15 * -Math.round(this.$d.getTimezoneOffset() / 15);
			}, _.diff = function(r, f, p) {
				var m, h = this, g = T.p(f), _ = w(r), v = (_.utcOffset() - this.utcOffset()) * t, y = this - _, b = function() {
					return T.m(h, _);
				};
				switch (g) {
					case d:
						m = b() / 12;
						break;
					case l:
						m = b();
						break;
					case u:
						m = b() / 3;
						break;
					case c:
						m = (y - v) / 6048e5;
						break;
					case s:
						m = (y - v) / 864e5;
						break;
					case o:
						m = y / n;
						break;
					case a:
						m = y / t;
						break;
					case i:
						m = y / e;
						break;
					default: m = y;
				}
				return p ? m : T.a(m);
			}, _.daysInMonth = function() {
				return this.endOf(l).$D;
			}, _.$locale = function() {
				return b[this.$L];
			}, _.locale = function(e, t) {
				if (!e) return this.$L;
				var n = this.clone(), r = C(e, t, !0);
				return r && (n.$L = r), n;
			}, _.clone = function() {
				return T.w(this.$d, this);
			}, _.toDate = function() {
				return new Date(this.valueOf());
			}, _.toJSON = function() {
				return this.isValid() ? this.toISOString() : null;
			}, _.toISOString = function() {
				return this.$d.toISOString();
			}, _.toString = function() {
				return this.$d.toUTCString();
			}, g;
		}(), D = E.prototype;
		return w.prototype = D, [
			["$ms", r],
			["$s", i],
			["$m", a],
			["$H", o],
			["$W", s],
			["$M", l],
			["$y", d],
			["$D", f]
		].forEach((function(e) {
			D[e[1]] = function(t) {
				return this.$g(t, e[0], e[1]);
			};
		})), w.extend = function(e, t) {
			return e.$i ||= (e(t, E, w), !0), w;
		}, w.locale = C, w.isDayjs = S, w.unix = function(e) {
			return w(1e3 * e);
		}, w.en = b[y], w.Ls = b, w.p = {}, w;
	}));
})))(), 1);
function Cm({ refreshTrigger: e }) {
	let [t, n] = (0, H.useState)([]), [r, i] = (0, H.useState)(!0), [a, o] = (0, H.useState)(""), [c, l] = (0, H.useState)(null), [u, d] = (0, H.useState)(!1), f = s(), p = async () => {
		try {
			i(!0);
			let e = localStorage.getItem("email"), t = {};
			e && (t.email = e), n([...(await y.get("/api/meetings/", { params: t })).data].sort((e, t) => new Date(e.datetime) - new Date(t.datetime)).filter((e) => e.title !== "Instant Huddle" && e.db_status === "scheduled" && !e.is_ongoing && !e.is_completed));
		} catch (e) {
			console.error(e), o("Failed to load scheduled meetings.");
		} finally {
			i(!1);
		}
	};
	(0, H.useEffect)(() => {
		let e = !0;
		return (async () => {
			try {
				let t = localStorage.getItem("email"), r = {};
				t && (r.email = t);
				let i = [...(await y.get("/api/meetings/", { params: r })).data].sort((e, t) => new Date(e.datetime) - new Date(t.datetime)).filter((e) => e.title !== "Instant Huddle" && e.db_status === "scheduled" && !e.is_ongoing && !e.is_completed);
				e && n(i);
			} catch (t) {
				console.error(t), e && o("Failed to load scheduled meetings.");
			} finally {
				e && i(!1);
			}
		})(), () => {
			e = !1;
		};
	}, [e]);
	let m = (e) => {
		l(e), d(!0);
	}, h = (e) => e ? `${window.location.origin}${e}` : "", _ = async (e) => {
		if (e) try {
			let t = h(e);
			await navigator.clipboard.writeText(t), g.success("Link copied", { duration: 2e3 });
		} catch {
			g.error("Failed to copy link");
		}
	}, v = (e) => {
		if (!e) return;
		let t = e.link || `/${e.meeting_code}/${e.id}`, n = localStorage.getItem("token");
		n && n !== "null" && n !== "undefined" ? f(t) : (sessionStorage.setItem("pending_meeting", t), f("/login"));
	}, b = async (e) => {
		if (window.confirm("Delete this scheduled meeting?")) try {
			(await y.delete("/api/meetings/", {
				params: { meeting_id: e },
				data: { meeting_id: e }
			})).status === 200 ? (g.success("Meeting deleted"), d(!1), p()) : g.error("Failed to delete meeting");
		} catch (e) {
			console.error(e), g.error(e.response?.data?.error || "Error deleting meeting");
		}
	};
	return r ? /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "flex items-center justify-center p-10 text-slate-500 text-sm",
		children: [/* @__PURE__ */ (0, U.jsx)(ke, { className: "animate-spin mr-2 size-4 text-[#162B66]" }), /* @__PURE__ */ (0, U.jsx)("span", { children: "Loading scheduled meetings..." })]
	}) : a ? /* @__PURE__ */ (0, U.jsx)("div", {
		className: "p-4 text-center text-sm text-red-600 border border-red-200/70 rounded-xl bg-red-50/80",
		children: a
	}) : /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "space-y-3",
		children: [t.length === 0 ? /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "flex flex-col items-center justify-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-[#F7F8FA]/50 text-center",
			children: [
				/* @__PURE__ */ (0, U.jsx)("div", {
					className: "w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-400 mb-3 shadow-xs",
					children: /* @__PURE__ */ (0, U.jsx)(He, { className: "w-5 h-5" })
				}),
				/* @__PURE__ */ (0, U.jsx)("p", {
					className: "text-sm font-medium text-slate-700",
					children: "No scheduled meetings"
				}),
				/* @__PURE__ */ (0, U.jsx)("p", {
					className: "text-xs text-slate-400 mt-1",
					children: "Use New Huddle to schedule an upcoming session."
				})
			]
		}) : /* @__PURE__ */ (0, U.jsx)("div", {
			className: "grid gap-3 max-h-[520px] overflow-y-auto pr-1 no-scrollbar",
			children: t.map((e) => /* @__PURE__ */ (0, U.jsxs)("div", {
				onClick: () => m(e),
				className: "group flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 rounded-xl border border-slate-200/80 hover:border-slate-300 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition-colors cursor-pointer text-left gap-4",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "space-y-1.5 flex-1 min-w-0",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, U.jsx)("div", {
							className: "p-2 bg-indigo-50/80 text-[#162B66] rounded-xl group-hover:bg-[#162B66] group-hover:text-white transition-colors shrink-0",
							children: /* @__PURE__ */ (0, U.jsx)(He, { className: "size-4" })
						}), /* @__PURE__ */ (0, U.jsxs)("div", {
							className: "space-y-0.5 min-w-0",
							children: [/* @__PURE__ */ (0, U.jsx)("h3", {
								className: "text-sm font-semibold text-slate-900 truncate",
								children: e.title
							}), e.description ? /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-xs text-slate-500 leading-relaxed truncate max-w-sm sm:max-w-md",
								children: e.description
							}) : /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-xs text-slate-400",
								children: "No description"
							})]
						})]
					}), /* @__PURE__ */ (0, U.jsx)("div", {
						className: "flex items-center gap-2 text-xs text-[#162B66] font-medium pl-11 tabular-nums",
						children: /* @__PURE__ */ (0, U.jsx)("span", { children: (0, Sm.default)(e.datetime).format("MMMM D, YYYY · h:mm A") })
					})]
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2.5 self-start sm:self-auto shrink-0",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-1.5 bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-xs font-medium tabular-nums",
						children: [/* @__PURE__ */ (0, U.jsx)(ee, { className: "size-3.5 text-slate-500 shrink-0" }), /* @__PURE__ */ (0, U.jsx)("span", { children: e.participants?.length || 0 })]
					}), /* @__PURE__ */ (0, U.jsx)("button", {
						onClick: (t) => {
							t.stopPropagation(), b(e.id);
						},
						className: "p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",
						title: "Delete scheduled meeting",
						children: /* @__PURE__ */ (0, U.jsx)(at, { size: 15 })
					})]
				})]
			}, e.id))
		}), /* @__PURE__ */ (0, U.jsx)(se, {
			open: u,
			onOpenChange: d,
			children: /* @__PURE__ */ (0, U.jsx)(ve, {
				className: "w-[480px] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl max-w-[92vw]",
				children: c && /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "space-y-5 text-left",
					children: [
						/* @__PURE__ */ (0, U.jsx)(xe, { children: /* @__PURE__ */ (0, U.jsx)(le, {
							className: "text-lg font-semibold text-slate-900",
							children: c.title
						}) }),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "space-y-3.5 text-sm",
							children: [
								/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex flex-col gap-1 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70",
									children: [/* @__PURE__ */ (0, U.jsx)("span", {
										className: "text-xs font-medium text-slate-500",
										children: "Date & time"
									}), /* @__PURE__ */ (0, U.jsx)("span", {
										className: "text-slate-900 font-medium tabular-nums",
										children: (0, Sm.default)(c.datetime).format("MMMM D, YYYY · h:mm A")
									})]
								}),
								/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex flex-col gap-2 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70",
									children: [
										/* @__PURE__ */ (0, U.jsx)("span", {
											className: "text-xs font-medium text-slate-500",
											children: "Participants"
										}),
										c.participants && c.participants.length > 0 ? /* @__PURE__ */ (0, U.jsx)("ul", {
											className: "space-y-1.5 max-h-32 overflow-y-auto pr-1",
											children: c.participants.map((e, t) => /* @__PURE__ */ (0, U.jsxs)("li", {
												className: "text-slate-700 flex items-center gap-2",
												children: [/* @__PURE__ */ (0, U.jsx)("span", { className: "size-1.5 bg-[#162B66] rounded-full shrink-0" }), /* @__PURE__ */ (0, U.jsx)("span", {
													className: "text-xs",
													children: e
												})]
											}, t))
										}) : /* @__PURE__ */ (0, U.jsx)("span", {
											className: "text-slate-400 text-xs",
											children: "No participants invited."
										}),
										/* @__PURE__ */ (0, U.jsxs)("div", {
											className: "mt-1 flex gap-2",
											children: [/* @__PURE__ */ (0, U.jsx)("input", {
												type: "text",
												placeholder: "Invite emails (separated by commas)...",
												id: "add-invite-email",
												className: "flex-1 border border-slate-200 rounded-lg px-3 py-1.5 text-xs outline-none focus:border-[#162B66] focus:ring-2 focus:ring-[#162B66]/10 bg-white text-slate-700"
											}), /* @__PURE__ */ (0, U.jsx)(T, {
												size: "sm",
												onClick: async () => {
													let e = document.getElementById("add-invite-email"), t = e?.value?.trim();
													if (!t) return;
													let n = t.split(",").map((e) => e.trim()).filter(Boolean);
													if (n.length === 0) return;
													let r = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, i = n.filter((e) => !r.test(e));
													if (i.length > 0) {
														g.error(`Invalid email format: ${i.join(", ")}`);
														return;
													}
													try {
														let t = n.map((e) => y.post("/api/meeting/invite/", {
															meeting_id: c.id,
															email: e
														}));
														await Promise.all(t), g.success(`Invited ${n.length} participant(s)`), e && (e.value = ""), l((e) => ({
															...e,
															participants: [...e.participants || [], ...n]
														})), p();
													} catch (e) {
														console.error(e), g.error("Error sending invitations");
													}
												},
												className: "bg-[#162B66] hover:bg-[#1E3A8A] text-white text-xs h-8 rounded-lg shrink-0 px-3 cursor-pointer",
												children: "Add"
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex flex-col gap-1.5 p-3 bg-[#F7F8FA] rounded-xl border border-slate-200/70",
									children: [/* @__PURE__ */ (0, U.jsx)("span", {
										className: "text-xs font-medium text-slate-500",
										children: "Meeting link"
									}), /* @__PURE__ */ (0, U.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, U.jsx)("input", {
											type: "text",
											readOnly: !0,
											value: h(c.link),
											className: "flex-1 min-w-0 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-mono text-slate-600 select-all outline-none"
										}), /* @__PURE__ */ (0, U.jsxs)(T, {
											size: "sm",
											onClick: () => _(c.link),
											className: "bg-[#162B66] hover:bg-[#1E3A8A] text-white flex items-center gap-1.5 shrink-0 px-3 cursor-pointer h-8 rounded-lg text-xs",
											children: [/* @__PURE__ */ (0, U.jsx)(N, { className: "size-3.5" }), "Copy"]
										})]
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex justify-between items-center pt-3 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, U.jsx)("button", {
								onClick: () => b(c.id),
								className: "p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer",
								title: "Delete Meeting",
								children: /* @__PURE__ */ (0, U.jsx)(at, { size: 16 })
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex gap-2",
								children: [/* @__PURE__ */ (0, U.jsx)(T, {
									variant: "outline",
									onClick: () => d(!1),
									className: "px-4 h-9 rounded-xl cursor-pointer border-slate-200 hover:bg-slate-50 text-xs font-medium",
									children: "Close"
								}), /* @__PURE__ */ (0, U.jsx)(T, {
									onClick: () => {
										v(c), d(!1);
									},
									className: "px-4 h-9 rounded-xl bg-[#162B66] hover:bg-[#1E3A8A] text-white text-xs font-medium cursor-pointer",
									children: "Join Room"
								})]
							})]
						})
					]
				})
			})
		})]
	});
}
//#endregion
//#region src/components/calender/MiniCalendar.jsx
var wm = [
	"Su",
	"Mo",
	"Tu",
	"We",
	"Th",
	"Fr",
	"Sa"
], Tm = [
	{
		label: "Client Sync",
		time: "14:00 - 15:30",
		color: "bg-[#162B66]"
	},
	{
		label: "Project Review",
		time: "15:45 - 17:00",
		color: "bg-indigo-500"
	},
	{
		label: "Team Standup",
		time: "09:00 - 09:15",
		color: "bg-sky-500"
	},
	{
		label: "Design Critique",
		time: "11:00 - 12:30",
		color: "bg-slate-400"
	}
];
function Em(e, t) {
	return new Date(e, t + 1, 0).getDate();
}
function Dm(e, t) {
	return new Date(e, t, 1).getDay();
}
function Om(e, t, n) {
	if (!e) return "invisible";
	let r = "h-8 w-8 mx-auto rounded-lg text-xs tabular-nums flex items-center justify-center transition-colors cursor-pointer";
	return t ? `${r} bg-[#162B66] text-white font-semibold` : n && !t ? `${r} bg-indigo-50 text-[#162B66] font-semibold` : `${r} hover:bg-slate-100 text-slate-700`;
}
function km({ highlights: e }) {
	return !e || e.length === 0 ? null : /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "mt-5 pt-4 border-t border-slate-100",
		children: [/* @__PURE__ */ (0, U.jsx)("p", {
			className: "text-xs font-medium text-slate-500 mb-3",
			children: "Today's schedule"
		}), /* @__PURE__ */ (0, U.jsx)("div", {
			className: "flex flex-col gap-2",
			children: e.map((e) => /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center gap-3 px-2.5 py-2 rounded-xl hover:bg-[#F7F8FA] transition-colors cursor-pointer",
				children: [/* @__PURE__ */ (0, U.jsx)("div", { className: `w-1 rounded-full ${e.color} self-stretch min-h-[1.75rem]` }), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-xs font-medium text-slate-800 truncate",
						children: e.label
					}), /* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-[11px] text-slate-400 tabular-nums mt-0.5",
						children: e.time
					})]
				})]
			}, e.label))
		})]
	});
}
function Am({ highlights: e = Tm }) {
	let t = /* @__PURE__ */ new Date(), [n, r] = (0, H.useState)({
		year: t.getFullYear(),
		month: t.getMonth()
	}), [i, a] = (0, H.useState)(t.getDate()), o = Em(n.year, n.month), s = Dm(n.year, n.month), c = new Date(n.year, n.month).toLocaleString("default", { month: "long" }), l = [...Array(s).fill(null), ...Array.from({ length: o }, (e, t) => t + 1)], u = () => r((e) => e.month === 0 ? {
		year: e.year - 1,
		month: 11
	} : {
		year: e.year,
		month: e.month - 1
	}), d = () => r((e) => e.month === 11 ? {
		year: e.year + 1,
		month: 0
	} : {
		year: e.year,
		month: e.month + 1
	}), f = (e) => e === t.getDate() && n.month === t.getMonth() && n.year === t.getFullYear();
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "bg-white rounded-2xl p-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] border border-slate-200/80",
		children: [
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center justify-between mb-4",
				children: [/* @__PURE__ */ (0, U.jsxs)("h3", {
					className: "text-sm font-semibold text-slate-900 tabular-nums",
					children: [
						c,
						" ",
						n.year
					]
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex gap-1",
					children: [/* @__PURE__ */ (0, U.jsx)("button", {
						onClick: u,
						"aria-label": "Previous month",
						className: "p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, U.jsx)(p, { className: "w-4 h-4 text-slate-500" })
					}), /* @__PURE__ */ (0, U.jsx)("button", {
						onClick: d,
						"aria-label": "Next month",
						className: "p-1.5 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer",
						children: /* @__PURE__ */ (0, U.jsx)(I, { className: "w-4 h-4 text-slate-500" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, U.jsx)("div", {
				className: "grid grid-cols-7 mb-1.5",
				children: wm.map((e) => /* @__PURE__ */ (0, U.jsx)("div", {
					className: "text-center text-[11px] font-medium text-slate-400 py-1",
					children: e
				}, e))
			}),
			/* @__PURE__ */ (0, U.jsx)("div", {
				className: "grid grid-cols-7 gap-y-1",
				children: l.map((e, t) => /* @__PURE__ */ (0, U.jsx)("button", {
					onClick: () => e && a(e),
					disabled: !e,
					className: Om(e, f(e), e === i),
					children: e
				}, t))
			}),
			/* @__PURE__ */ (0, U.jsx)(km, { highlights: e })
		]
	});
}
//#endregion
//#region src/components/chat/TranscriptModal.jsx
function jm({ closeTranscript: e }) {
	let t = (0, H.useRef)(null);
	return (0, H.useEffect)(() => {
		t.current && (t.current.scrollTop = t.current.scrollHeight);
	}, []), /* @__PURE__ */ (0, U.jsx)("div", {
		className: "fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4",
		children: /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "\r\nbg-white\r\nw-full\r\nmax-w-[650px]\r\nmax-h-[90vh]\r\nrounded-[12px]\r\nborder border-blue-500\r\npt-[21px]\r\npr-[16px]\r\npb-[21px]\r\npl-[16px]\r\nflex flex-col\r\ngap-[10px]\r\nshadow-2xl\r\noverflow-hidden\r\n",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center mb-4",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, U.jsx)("img", {
						src: "/mic-icon.svg",
						alt: "Mic",
						className: "w-[28px] h-[28px] pl-2"
					}), /* @__PURE__ */ (0, U.jsx)("h1", {
						className: "text-[14px] font-bold text-[#0046BB]",
						children: "Meet transcript"
					})]
				}), /* @__PURE__ */ (0, U.jsx)("button", {
					onClick: e,
					className: "\r\n              ml-auto\r\n              w-[24px] h-[24px]\r\n              border-2 border-gray-500\r\n              rounded-[5px]\r\n              hover:bg-gray-100\r\n              flex items-center justify-center\r\n            ",
					children: /* @__PURE__ */ (0, U.jsx)(ne, { className: "w-[20px] h-[20px]" })
				})]
			}), /* @__PURE__ */ (0, U.jsx)("div", {
				ref: t,
				className: "\r\n            flex-1\r\n            overflow-y-auto\r\n            space-y-10\r\n            pr-2\r\n            hide-scrollbar\r\n          ",
				children: [
					{
						name: "Jane Smith",
						message: "I've reviewed the portfolio for candidate John Doe. His React architecture patterns are impressive."
					},
					{
						name: "Michael Johnson",
						message: "I analyzed the work samples of Sara Lee. Her UI designs are user-centric and visually appealing."
					},
					{
						name: "Emily Davis",
						message: "I've assessed the project submissions of Alex Brown. His attention to detail in animation is commendable."
					},
					{
						name: "David Wilson",
						message: "After going through the portfolio of Maria Garcia, I found her accessibility practices to be quite advanced."
					},
					{
						name: "Sophia Turner",
						message: "I evaluated the case studies of Chris White. His data visualization skills are particularly strong."
					},
					{
						name: "Daniel Martinez",
						message: "I reviewed the design frameworks used by Olivia Thompson. Her approach to prototyping is highly efficient."
					}
				].map((e, t) => /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex gap-4 w-full",
					children: [/* @__PURE__ */ (0, U.jsx)("img", {
						src: `https://i.pravatar.cc/100?u=${t}`,
						alt: "avatar",
						className: "w-[32px] h-[36px] rounded-lg shrink-0 object-cover border border-gray-100"
					}), /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex-1 min-w-0",
						children: [/* @__PURE__ */ (0, U.jsx)("h2", {
							className: "text-[14px] font-semibold text-gray-500 mb-1",
							children: e.name
						}), /* @__PURE__ */ (0, U.jsx)("div", {
							className: "bg-gray-100 rounded-2xl p-3 shadow-sm",
							children: /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-[#434655] leading-relaxed text-sm whitespace-normal break-words",
								children: e.message
							})
						})]
					})]
				}, t))
			})]
		})
	});
}
//#endregion
//#region src/components/chat/AISummaryCard.jsx
function Mm({ closeCard: e }) {
	return /* @__PURE__ */ (0, U.jsx)("div", {
		className: "fixed inset-0 flex items-center justify-center bg-black/40 z-50",
		children: /* @__PURE__ */ (0, U.jsxs)(Me, {
			className: "\r\n          w-[566px]\r\n          h-[276px]\r\n\r\n          rounded-[12px]\r\n\r\n          border\r\n          border-blue-500\r\n\r\n          bg-white\r\n\r\n          pt-[21px]\r\n          pr-[16px]\r\n          pb-[21px]\r\n          pl-[16px]\r\n\r\n          shadow-2xl\r\n\r\n          flex\r\n          flex-col\r\n\r\n          gap-[10px]\r\n        ",
			children: [/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center gap-3 mb-2 -ml-2 -mt-3",
				children: [
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "p-3 rounded-full",
						children: /* @__PURE__ */ (0, U.jsx)("img", {
							src: "/mic-icon.svg",
							alt: "Mic",
							className: "w-[24px] h-[24px]"
						})
					}),
					/* @__PURE__ */ (0, U.jsx)("h1", {
						className: "text-[14px] font-semibold text-[#0046BB] -ml-3",
						children: "AI Summary"
					}),
					/* @__PURE__ */ (0, U.jsx)("button", {
						onClick: e,
						className: "\r\n              ml-auto\r\n              w-[24px]\r\n              h-[24px]\r\n\r\n              border-2\r\n              rounded-[5px]\r\n\r\n              hover:bg-gray-100\r\n\r\n              flex\r\n              items-center\r\n              justify-center\r\n            ",
						children: /* @__PURE__ */ (0, U.jsx)(ne, { className: "w-[16px] h-[16px]" })
					})
				]
			}), /* @__PURE__ */ (0, U.jsx)(Ae, {
				className: "\r\n            flex-1\r\n            overflow-y-auto\r\n\r\n            p-0\r\n            pr-2\r\n          ",
				children: /* @__PURE__ */ (0, U.jsx)("p", {
					className: "text-[14px] font-normal leading-relaxed text-[#000000]",
					children: "In a recent meeting, our team discussed the upcoming summer project initiatives. We aim to enhance our product offerings and improve user engagement through innovative features. Key topics included the integration of AI tools to streamline workflows and enhance customer experiences. Each department shared their goals, emphasizing collaboration and creativity. We also reviewed feedback from previous projects to identify areas for improvement. The team is excited about the potential for growth and innovation this summer. Action items were assigned, with deadlines set to ensure progress. Overall, the meeting fostered a sense of enthusiasm and commitment to achieving our objectives. We look forward to implementing these ideas and making a significant impact in the coming months."
				})
			})]
		})
	});
}
//#endregion
//#region src/components/huddle/HuddlePage.jsx
var Nm = [
	"Ongoing",
	"Scheduled",
	"Completed"
];
function Pm() {
	let [e, t] = (0, H.useState)("Ongoing"), [n, r] = (0, H.useState)("All"), [i, a] = (0, H.useState)(0), [o, c] = (0, H.useState)(/* @__PURE__ */ new Set()), [l, u] = (0, H.useState)(!1), [d, p] = (0, H.useState)(!1), [m, h] = (0, H.useState)(""), [_, v] = (0, H.useState)([]), b = O(), x = s(), [S, C] = (0, H.useState)(!1), w = !!b.state?.showThankYouDialog && !S, E = (e) => {
		c((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}, D = (e) => {
		t(e), c(/* @__PURE__ */ new Set());
	}, k = async () => {
		if (o.size !== 0 && window.confirm(`Delete ${o.size} selected instant meeting(s)?`)) try {
			let e = await y.delete("/api/meetings/", { data: { meeting_ids: Array.from(o) } });
			e.status === 200 ? (g.success(e.data?.message || "Meetings deleted"), c(/* @__PURE__ */ new Set()), a((e) => e + 1)) : g.error("Failed to delete meetings");
		} catch (e) {
			console.error("Error deleting meetings", e), g.error("Error deleting meetings");
		}
	}, A = (e) => {
		let t = e.trim();
		if (t.includes("http://") || t.includes("https://")) try {
			t = new URL(t).pathname;
		} catch {}
		let n = t.replace(/^\/|\/$/g, "").split("/");
		return n.length > 0 ? n[n.length - 1] : null;
	}, j = async () => {
		let e = m.trim();
		if (!e) {
			g.error("Please enter a meeting link or code");
			return;
		}
		let t = A(e);
		if (!t) {
			g.error("Invalid meeting link or code");
			return;
		}
		try {
			let e = await y.get(`/api/meeting/validate-lobby/${t}/`);
			e.status === 200 && e.data?.id ? x(`/${e.data.company || "huddle"}/a/${e.data.api_key || sessionStorage.getItem("api_key") || localStorage.getItem("api_key") || ""}/${e.data.id}`) : g.error("Meeting not found or expired");
		} catch (e) {
			console.error(e), g.error("Meeting not found or invalid link");
		}
	};
	(0, H.useEffect)(() => {
		(async () => {
			try {
				let e = localStorage.getItem("email"), t = {};
				e && (t.email = e);
				let n = await y.get("/api/meetings/", { params: t });
				n.data && v(n.data);
			} catch (e) {
				console.error("Failed to fetch meetings in HuddlePage", e);
			}
		})();
	}, [i]), (0, H.useEffect)(() => {
		sessionStorage.getItem("instant_meeting_cutoff") || sessionStorage.setItem("instant_meeting_cutoff", (/* @__PURE__ */ new Date()).toISOString());
	}, []);
	let M = _.filter((e) => {
		let t = localStorage.getItem("email"), n = sessionStorage.getItem("instant_meeting_cutoff"), r = e.title === "Instant Huddle", i = r && (!n || e.created_at && new Date(e.created_at) >= new Date(n)), a = r && i && !e.is_completed && e.created_by_email?.toLowerCase() === t?.toLowerCase(), o = e.title !== "Instant Huddle" && e.is_ongoing && e.db_status !== "completed";
		return a || o;
	}).map((e) => ({
		id: e.id,
		project: e.company ? e.company.toUpperCase() : "HUDDLE",
		title: e.title,
		description: e.description || (e.title === "Instant Huddle" ? "Quick instant meeting." : "Active scheduled huddle."),
		time: e.is_ongoing ? "Live now" : "Ready to join",
		participants: e.active_participants_count || e.participants?.length || 0,
		status: "Ongoing",
		link: e.link,
		isDatabase: !0
	})), ee = _.filter((e) => e.is_completed).map((e) => ({
		id: e.id,
		project: e.company ? e.company.toUpperCase() : "HUDDLE",
		title: e.title,
		description: e.description || "Completed huddle session.",
		time: e.datetime ? new Date(e.datetime).toLocaleDateString() : "Ended",
		participants: e.participants?.length || 0,
		status: "Completed",
		link: e.link,
		isDatabase: !0
	})), N = e === "Ongoing" ? M : e === "Completed" ? ee : [];
	return e === "Ongoing" && (n === "Instant" ? N = N.filter((e) => e.title === "Instant Huddle" || e.title === "Instant Meeting") : n === "Scheduled" && (N = N.filter((e) => e.title !== "Instant Huddle" && e.title !== "Instant Meeting"))), /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "flex flex-col xl:flex-row w-full h-full overflow-y-auto xl:overflow-hidden bg-white",
		children: [
			/* @__PURE__ */ (0, U.jsx)("main", {
				className: "flex flex-col flex-grow bg-white px-5 py-6 sm:px-8 sm:py-8 xl:overflow-y-auto shrink-0 xl:shrink",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "max-w-4xl w-full mx-auto",
					children: [
						/* @__PURE__ */ (0, U.jsxs)("header", {
							className: "mb-6",
							children: [/* @__PURE__ */ (0, U.jsx)("h1", {
								className: "text-2xl font-semibold tracking-tight text-slate-900",
								children: "Huddle"
							}), /* @__PURE__ */ (0, U.jsx)("p", {
								className: "text-slate-500 text-sm mt-1",
								children: "Manage your workspace, active rooms, and upcoming sessions."
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex flex-col sm:flex-row gap-2.5 mb-7",
							children: [/* @__PURE__ */ (0, U.jsxs)("div", {
								className: "relative flex-1 max-w-md",
								children: [/* @__PURE__ */ (0, U.jsx)(he, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" }), /* @__PURE__ */ (0, U.jsx)(je, {
									value: m,
									onChange: (e) => h(e.target.value),
									onKeyDown: (e) => {
										e.key === "Enter" && j();
									},
									placeholder: "Enter meeting link or code (e.g. 123-456-7)",
									className: "pl-10 border-slate-200 bg-[#F7F8FA]/60 focus:bg-white focus:border-[#162B66] focus:ring-3 focus:ring-[#162B66]/10 rounded-xl h-10 text-sm outline-none transition-all"
								})]
							}), /* @__PURE__ */ (0, U.jsx)(T, {
								onClick: j,
								className: "bg-[#162B66] hover:bg-[#1E3A8A] text-white rounded-xl h-10 px-5 text-sm font-medium transition-colors cursor-pointer shadow-xs",
								children: "Join Session"
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex items-center justify-between mb-5 border-b border-slate-200/80",
							children: [/* @__PURE__ */ (0, U.jsx)("div", {
								className: "flex gap-6",
								children: Nm.map((t) => /* @__PURE__ */ (0, U.jsxs)("button", {
									onClick: () => D(t),
									className: `text-sm font-medium pb-3 relative transition-colors cursor-pointer ${e === t ? "text-[#162B66]" : "text-slate-500 hover:text-slate-800"}`,
									children: [t, e === t && /* @__PURE__ */ (0, U.jsx)("span", { className: "absolute bottom-0 left-0 right-0 h-[2px] bg-[#162B66] rounded-full" })]
								}, t))
							}), e === "Ongoing" ? /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex items-center gap-2 pb-2",
								children: [/* @__PURE__ */ (0, U.jsx)("button", {
									onClick: k,
									disabled: o.size === 0,
									className: `flex items-center justify-center h-8 w-8 rounded-lg border transition-colors ${o.size > 0 ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100 cursor-pointer" : "bg-slate-50 text-slate-300 border-slate-200/70 cursor-not-allowed"}`,
									title: "Delete selected instant meetings",
									children: /* @__PURE__ */ (0, U.jsx)(at, { className: "size-3.5" })
								}), /* @__PURE__ */ (0, U.jsxs)(Ql, { children: [/* @__PURE__ */ (0, U.jsx)($l, {
									asChild: !0,
									children: /* @__PURE__ */ (0, U.jsxs)("button", {
										className: "text-xs text-slate-600 hover:text-slate-900 hover:border-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors border border-slate-200 px-3 h-8 rounded-lg bg-white font-medium",
										children: [
											/* @__PURE__ */ (0, U.jsx)(it, { className: "size-3.5 text-slate-500" }),
											/* @__PURE__ */ (0, U.jsx)("span", { children: "Filter" }),
											n !== "All" && /* @__PURE__ */ (0, U.jsx)("span", {
												className: "text-[11px] bg-slate-100 text-[#162B66] px-1.5 py-0.5 rounded font-semibold ml-0.5",
												children: n
											})
										]
									})
								}), /* @__PURE__ */ (0, U.jsxs)(eu, {
									align: "end",
									className: "w-44 bg-white border border-slate-200 rounded-xl shadow-lg p-1.5 z-50",
									children: [
										/* @__PURE__ */ (0, U.jsxs)(tu, {
											onClick: () => r("All"),
											className: "flex items-center justify-between rounded-lg px-2.5 py-1.5 cursor-pointer hover:bg-slate-50 text-xs font-medium text-slate-700 outline-none",
											children: [/* @__PURE__ */ (0, U.jsx)("span", { children: "All ongoing" }), n === "All" && /* @__PURE__ */ (0, U.jsx)(De, { className: "size-3.5 text-[#162B66]" })]
										}),
										/* @__PURE__ */ (0, U.jsxs)(tu, {
											onClick: () => r("Instant"),
											className: "flex items-center justify-between rounded-lg px-2.5 py-1.5 cursor-pointer hover:bg-slate-50 text-xs font-medium text-slate-700 outline-none",
											children: [/* @__PURE__ */ (0, U.jsx)("span", { children: "Instant only" }), n === "Instant" && /* @__PURE__ */ (0, U.jsx)(De, { className: "size-3.5 text-[#162B66]" })]
										}),
										/* @__PURE__ */ (0, U.jsxs)(tu, {
											onClick: () => r("Scheduled"),
											className: "flex items-center justify-between rounded-lg px-2.5 py-1.5 cursor-pointer hover:bg-slate-50 text-xs font-medium text-slate-700 outline-none",
											children: [/* @__PURE__ */ (0, U.jsx)("span", { children: "Scheduled only" }), n === "Scheduled" && /* @__PURE__ */ (0, U.jsx)(De, { className: "size-3.5 text-[#162B66]" })]
										})
									]
								})] })]
							}) : /* @__PURE__ */ (0, U.jsx)("div", {
								className: "pb-2",
								children: /* @__PURE__ */ (0, U.jsxs)("button", {
									disabled: !0,
									className: "text-xs text-slate-400 flex items-center gap-1.5 border border-slate-200/70 px-3 h-8 rounded-lg bg-slate-50/70 cursor-not-allowed font-medium",
									children: [/* @__PURE__ */ (0, U.jsx)(it, { className: "size-3.5 text-slate-400" }), /* @__PURE__ */ (0, U.jsx)("span", { children: "Filter" })]
								})
							})]
						}),
						/* @__PURE__ */ (0, U.jsx)("div", { children: e === "Scheduled" ? /* @__PURE__ */ (0, U.jsx)(Cm, { refreshTrigger: i }) : N.length > 0 ? /* @__PURE__ */ (0, U.jsx)("div", {
							className: "flex flex-col gap-3",
							children: N.map((t) => {
								let n = t.title === "Instant Huddle" || t.title === "Instant Meeting";
								return /* @__PURE__ */ (0, U.jsx)(Zl, {
									session: t,
									onOpenTranscript: () => u(!0),
									onOpenSummary: () => p(!0),
									onRefresh: () => a((e) => e + 1),
									isSelected: o.has(t.id),
									onToggleSelect: n && e !== "Completed" ? () => E(t.id) : void 0
								}, t.id);
							})
						}) : /* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex flex-col items-center justify-center py-12 px-4 rounded-2xl border border-dashed border-slate-200 bg-[#F7F8FA]/50 text-center",
							children: [
								/* @__PURE__ */ (0, U.jsx)("div", {
									className: "w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center text-slate-400 mb-3 shadow-xs",
									children: /* @__PURE__ */ (0, U.jsx)(f, { className: "w-5 h-5" })
								}),
								/* @__PURE__ */ (0, U.jsxs)("p", {
									className: "text-sm font-medium text-slate-700",
									children: [
										"No ",
										e.toLowerCase(),
										" sessions"
									]
								}),
								/* @__PURE__ */ (0, U.jsx)("p", {
									className: "text-xs text-slate-400 mt-1",
									children: "Start an instant huddle or schedule one from the right panel."
								})
							]
						}) })
					]
				})
			}),
			/* @__PURE__ */ (0, U.jsxs)("aside", {
				className: "w-full xl:w-[400px] xl:max-w-[400px] bg-[#F7F8FA] xl:border-l border-t xl:border-t-0 border-slate-200/80 p-5 sm:p-6 flex flex-col gap-5 xl:overflow-y-auto shrink-0",
				children: [/* @__PURE__ */ (0, U.jsx)(xm, {}), /* @__PURE__ */ (0, U.jsx)(Am, {})]
			}),
			/* @__PURE__ */ (0, U.jsx)(se, {
				open: w,
				onOpenChange: (e) => {
					e || C(!0);
				},
				children: /* @__PURE__ */ (0, U.jsxs)(ve, {
					className: "w-[460px] max-w-[92vw] p-6 bg-white border border-slate-200 rounded-2xl shadow-xl",
					children: [
						/* @__PURE__ */ (0, U.jsx)("h2", {
							className: "text-lg font-semibold text-slate-900 mb-1.5",
							children: "Thank you for joining"
						}),
						/* @__PURE__ */ (0, U.jsx)("p", {
							className: "text-sm text-slate-500 mb-6",
							children: "Your huddle has ended. Would you like to join another session?"
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex gap-2.5 justify-end",
							children: [/* @__PURE__ */ (0, U.jsx)(T, {
								variant: "outline",
								className: "border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl cursor-pointer",
								onClick: () => C(!0),
								children: "Leave"
							}), /* @__PURE__ */ (0, U.jsx)(T, {
								className: "bg-[#162B66] hover:bg-[#1E3A8A] text-white rounded-xl cursor-pointer",
								onClick: () => {
									C(!0), x("/meeting");
								},
								children: "Join Again"
							})]
						})
					]
				})
			}),
			l && /* @__PURE__ */ (0, U.jsx)(jm, { closeTranscript: () => u(!1) }),
			d && /* @__PURE__ */ (0, U.jsx)(Mm, { closeCard: () => p(!1) })
		]
	});
}
//#endregion
//#region src/components/ui/avatar.jsx
function Fm({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ (0, U.jsx)(Mt, {
		"data-slot": "avatar",
		"data-size": t,
		className: w("group/avatar relative flex size-8 shrink-0 rounded-full select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken data-[size=lg]:size-10 data-[size=sm]:size-6 dark:after:mix-blend-lighten", e),
		...n
	});
}
function Im({ className: e, ...t }) {
	return /* @__PURE__ */ (0, U.jsx)(Nt, {
		"data-slot": "avatar-image",
		className: w("aspect-square size-full rounded-full object-cover", e),
		...t
	});
}
function Lm({ className: e, ...t }) {
	return /* @__PURE__ */ (0, U.jsx)(Pt, {
		"data-slot": "avatar-fallback",
		className: w("flex size-full items-center justify-center rounded-full bg-muted text-sm text-muted-foreground group-data-[size=sm]/avatar:text-xs", e),
		...t
	});
}
//#endregion
//#region src/components/ui/scroll-area.jsx
function Rm({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, U.jsxs)(Sc, {
		"data-slot": "scroll-area",
		className: w("relative", e),
		...n,
		children: [
			/* @__PURE__ */ (0, U.jsx)(Cc, {
				"data-slot": "scroll-area-viewport",
				className: "size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1",
				children: t
			}),
			/* @__PURE__ */ (0, U.jsx)(zm, {}),
			/* @__PURE__ */ (0, U.jsx)(wc, {})
		]
	});
}
function zm({ className: e, orientation: t = "vertical", ...n }) {
	return /* @__PURE__ */ (0, U.jsx)(Xs, {
		"data-slot": "scroll-area-scrollbar",
		"data-orientation": t,
		orientation: t,
		className: w("flex touch-none p-px transition-colors select-none data-horizontal:h-2.5 data-horizontal:flex-col data-horizontal:border-t data-horizontal:border-t-transparent data-vertical:h-full data-vertical:w-2.5 data-vertical:border-l data-vertical:border-l-transparent", e),
		...n,
		children: /* @__PURE__ */ (0, U.jsx)(sc, {
			"data-slot": "scroll-area-thumb",
			className: "relative flex-1 rounded-full bg-border"
		})
	});
}
//#endregion
//#region src/components/chat/OutgoingCallModal.jsx
function Bm({ closeModal: e, userName: t = "Jai" }) {
	return /* @__PURE__ */ (0, U.jsx)("div", {
		className: "fixed inset-0 bg-black/40 flex items-center justify-center z-50",
		children: /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "\r\n          w-[440px]\r\n          h-[278px]\r\n          bg-white\r\n          rounded-[8px]\r\n          border\r\n          border-gray-200\r\n          px-[24px]\r\n          py-[12px]\r\n          flex\r\n          flex-col\r\n          items-center\r\n        ",
			children: [
				/* @__PURE__ */ (0, U.jsx)("div", {
					className: "mt-2",
					children: /* @__PURE__ */ (0, U.jsx)("img", {
						src: "/download.png",
						alt: "Prof",
						className: "\r\n              w-[96px]\r\n              h-[96px]\r\n              rounded-full\r\n              object-cover\r\n              border-4\r\n              border-white\r\n              shadow-lg\r\n            "
					})
				}),
				/* @__PURE__ */ (0, U.jsxs)("h1", {
					className: "\r\n            mt-5\r\n            text-[24px]\r\n            font-semibold\r\n            text-[#002266]\r\n            text-center\r\n            leading-tight\r\n          ",
					children: ["Outgoing Video to from ", t]
				}),
				/* @__PURE__ */ (0, U.jsx)("p", {
					className: "\r\n            mt-2\r\n            text-[16px]\r\n            text-[#64748B]\r\n            text-center\r\n            \r\n          ",
					children: "Do you want to make a call ?"
				}),
				/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex gap-6 mt-auto mb-2",
					children: [/* @__PURE__ */ (0, U.jsxs)("button", {
						onClick: e,
						className: "\r\n              w-[126px]\r\n              h-[48px]\r\n              border\r\n              border-[#949494]\r\n              rounded-[8px]\r\n              flex\r\n              items-center\r\n              justify-center\r\n              gap-[12px]\r\n              text-[#002266]\r\n              font-semibold\r\n              text-[16px]\r\n              hover:bg-gray-50\r\n              mt-[12px]\r\n              mb-[12px]\r\n              mr-[16px]\r\n              ml-[16px]\r\n            ",
						children: [/* @__PURE__ */ (0, U.jsx)("span", { children: "Decline" }), /* @__PURE__ */ (0, U.jsx)("div", {
							className: "\r\n                w-[24px]\r\n                h-[24px]\r\n                border-[1.5px]\r\n                border-[#002266]\r\n                rounded-[5px]\r\n                flex\r\n                items-center\r\n                justify-center\r\n              ",
							children: /* @__PURE__ */ (0, U.jsx)(ne, { className: "w-[20px] h-[20px]" })
						})]
					}), /* @__PURE__ */ (0, U.jsxs)("button", {
						className: "\r\n              w-[154px]\r\n              h-[48px]\r\n              bg-[#002266]\r\n              rounded-[8px]\r\n              flex\r\n              items-center\r\n              justify-center\r\n              gap-[12px]\r\n              text-white\r\n              font-semibold\r\n              text-[16px]\r\n              hover:bg-[#001a4d]\r\n              mt-[12px]\r\n              \r\n             \r\n            ",
						children: [/* @__PURE__ */ (0, U.jsx)("span", { children: "Make a call" }), /* @__PURE__ */ (0, U.jsx)(f, { className: "w-[24px] h-[24px]" })]
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/components/chat/ChatWindow.jsx
function Vm() {
	let [e, t] = (0, H.useState)(!1);
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "w-full max-w-[981px] h-[817px] bg-white rounded-2xl border border-gray-100 flex flex-col shadow-[0_4px_24px_rgba(0,0,0,0.02)] relative overflow-hidden transition-all duration-300",
		children: [
			/* @__PURE__ */ (0, U.jsxs)("header", {
				className: "p-4 border-b border-gray-100 flex items-center justify-between bg-white/80 backdrop-blur-md z-10 shadow-[0_1px_2px_rgba(0,0,0,0.01)]",
				children: [/* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex -space-x-2",
						children: [[1, 2].map((e) => /* @__PURE__ */ (0, U.jsxs)(Fm, {
							className: "border-2 border-white w-8 h-8 shadow-sm",
							children: [/* @__PURE__ */ (0, U.jsx)(Im, { src: `https://i.pravatar.cc/150?u=${e}` }), /* @__PURE__ */ (0, U.jsx)(Lm, { children: "U" })]
						}, e)), /* @__PURE__ */ (0, U.jsx)("div", {
							className: "w-8 h-8 rounded-[12px] bg-blue-50 border-2 border-white flex items-center justify-center text-[10px] font-bold text-blue-600 shadow-sm",
							children: "+3"
						})]
					}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("h2", {
						className: "font-extrabold text-[20px] text-[#191c1e] leading-tight",
						children: "Senior Frontend Engineer"
					}), /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-2 text-xs text-gray-400",
						children: [/* @__PURE__ */ (0, U.jsxs)("span", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, U.jsx)("span", { className: "w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" }), " ID: 1024"]
						}), /* @__PURE__ */ (0, U.jsx)("span", { children: "• Active job post" })]
					})] })]
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, U.jsx)(T, {
						variant: "ghost",
						size: "icon",
						className: "text-blue-600 bg-blue-50 hover:bg-blue-100/80 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer",
						children: /* @__PURE__ */ (0, U.jsx)($e, { className: "w-4 h-4" })
					}), /* @__PURE__ */ (0, U.jsx)(T, {
						variant: "ghost",
						size: "icon",
						onClick: () => t(!0),
						className: "text-blue-600 bg-blue-50 hover:bg-blue-100/80 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer",
						children: /* @__PURE__ */ (0, U.jsx)(f, { className: "w-4 h-4" })
					})]
				})]
			}),
			/* @__PURE__ */ (0, U.jsx)(Rm, {
				className: "flex-1 bg-slate-50/50 animate-fade-in",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "p-6 space-y-6",
					children: [
						/* @__PURE__ */ (0, U.jsx)("div", {
							className: "flex justify-center",
							children: /* @__PURE__ */ (0, U.jsx)("span", {
								className: "text-[10px] font-bold text-[#737686] bg-gray-100 border border-gray-200/50 px-3 py-1 rounded-[12px] uppercase tracking-widest shadow-sm",
								children: "Today, Oct 24"
							})
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex gap-3 max-w-[80%] hover:-translate-y-[0.5px] transition-transform duration-200",
							children: [/* @__PURE__ */ (0, U.jsx)(Fm, {
								className: "w-[32px] h-[36px] mt-1 shadow-sm",
								children: /* @__PURE__ */ (0, U.jsx)(Im, { src: "https://i.pravatar.cc/150?u=jane" })
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "space-y-1",
								children: [/* @__PURE__ */ (0, U.jsx)("p", {
									className: "text-xs font-semibold text-gray-500",
									children: "Jane Smith • 10:42 AM"
								}), /* @__PURE__ */ (0, U.jsx)("div", {
									className: "bg-[#F1F3F7] p-4 rounded-2xl rounded-tl-none text-sm text-gray-700 leading-relaxed shadow-sm hover:shadow-md transition-all duration-300",
									children: "I've reviewed the portfolio for candidate John Doe. His React architecture patterns are impressive, but we should verify his experience with Micro-frontends."
								})]
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex flex-col items-end gap-1 hover:-translate-y-[0.5px] transition-transform duration-200",
							children: [/* @__PURE__ */ (0, U.jsxs)("p", {
								className: "text-[10px] text-gray-400 font-medium",
								children: ["You • 10:45 AM ", /* @__PURE__ */ (0, U.jsx)("span", {
									className: "text-blue-500 ml-1",
									children: "✓✓"
								})]
							}), /* @__PURE__ */ (0, U.jsx)("div", {
								className: "bg-gradient-to-br from-[#002B6B] to-[#0a3ca6] text-white p-4 rounded-2xl rounded-tr-none text-sm max-w-[80%] shadow-md hover:shadow-lg hover:shadow-blue-900/10 transition-all duration-300",
								children: "Agreed. I'll schedule a technical deep dive. Should I include the Lead Architect for that session?"
							})]
						}),
						/* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex gap-3 max-w-[80%] hover:-translate-y-[0.5px] transition-transform duration-200",
							children: [/* @__PURE__ */ (0, U.jsx)(Fm, {
								className: "w-8 h-8 mt-1 shadow-sm",
								children: /* @__PURE__ */ (0, U.jsx)(Im, { src: "https://i.pravatar.cc/150?u=jane" })
							}), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "bg-white border border-gray-200/80 p-4 rounded-2xl shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 flex flex-col gap-4",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, U.jsx)("div", {
										className: "bg-[#002B6B] p-3 rounded-lg",
										children: /* @__PURE__ */ (0, U.jsx)(qe, { className: "text-white w-6 h-6" })
									}), /* @__PURE__ */ (0, U.jsxs)("div", { children: [/* @__PURE__ */ (0, U.jsx)("p", {
										className: "text-sm font-bold",
										children: "John_Doe_Resume_2024.pdf"
									}), /* @__PURE__ */ (0, U.jsx)("p", {
										className: "text-[10px] text-gray-400",
										children: "2.4 MB • Shared just now"
									})] })]
								}), /* @__PURE__ */ (0, U.jsx)(T, {
									size: "sm",
									className: "bg-[#002B6B] hover:bg-[#0a318a] hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 w-full rounded-xl py-2 font-bold text-xs text-white transition-all duration-200 cursor-pointer",
									children: "VIEW"
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, U.jsx)("div", {
				className: "p-4 pt-0",
				children: /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "border border-gray-200 focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100/50 rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.01)] transition-all duration-300",
					children: [/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center gap-4 px-4 py-2 border-b border-gray-50",
						children: [
							/* @__PURE__ */ (0, U.jsx)(Ve, { className: "w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
							/* @__PURE__ */ (0, U.jsx)(Xe, { className: "w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
							/* @__PURE__ */ (0, U.jsx)(Ze, { className: "w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
							/* @__PURE__ */ (0, U.jsx)("div", { className: "w-px h-4 bg-gray-200" }),
							/* @__PURE__ */ (0, U.jsx)(Qe, { className: "w-4 h-4 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" })
						]
					}), /* @__PURE__ */ (0, U.jsxs)("div", {
						className: "p-4 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, U.jsx)("textarea", {
							className: "flex-1 text-sm outline-none resize-none placeholder:text-gray-400 focus:outline-none",
							placeholder: "Message #General",
							rows: 1
						}), /* @__PURE__ */ (0, U.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ (0, U.jsx)(ze, { className: "w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
								/* @__PURE__ */ (0, U.jsx)(R, { className: "w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
								/* @__PURE__ */ (0, U.jsx)(tt, { className: "w-5 h-5 text-gray-400 cursor-pointer hover:text-blue-600 hover:scale-110 active:scale-95 transition-all duration-200" }),
								/* @__PURE__ */ (0, U.jsx)(T, {
									size: "icon",
									className: "bg-[#002B6B] hover:bg-[#0a318a] rounded-xl w-9 h-9 flex items-center justify-center hover:scale-105 active:scale-95 hover:shadow-md transition-all duration-200 cursor-pointer",
									children: /* @__PURE__ */ (0, U.jsx)(nt, { className: "w-4 h-4 text-white" })
								})
							]
						})]
					})]
				})
			}),
			e && /* @__PURE__ */ (0, U.jsx)(Bm, {
				userName: "Jai",
				closeModal: () => t(!1)
			})
		]
	});
}
//#endregion
//#region src/components/chat/ChatList.jsx
var Hm = [
	"General",
	"UX & UI Team",
	"Announcements"
], Um = [
	{
		id: 1,
		name: "GA Domes",
		time: "10:30 AM",
		sub: "Status updated",
		color: "from-blue-400 to-indigo-500"
	},
	{
		id: 2,
		name: "Sky Towers",
		time: "11:00 AM",
		sub: "📄 File.ext",
		color: "from-green-400 to-teal-500"
	},
	{
		id: 3,
		name: "Forest Retreat",
		time: "12:00 PM",
		sub: "📷 1 photo",
		color: "from-amber-400 to-orange-500"
	},
	{
		id: 4,
		name: "Mountain Peaks",
		time: "12:30 PM",
		sub: "Arjunchello",
		color: "from-rose-400 to-pink-500"
	},
	{
		id: 5,
		name: "Urban Jungle",
		time: "1:05 PM",
		sub: "🎥 1 video",
		color: "from-violet-400 to-purple-500"
	}
];
function Wm() {
	let [e, t] = (0, H.useState)("General"), [n, r] = (0, H.useState)(""), [i, a] = (0, H.useState)("");
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "hidden xl:flex flex-col w-full xl:w-[324px] xl:max-w-[324px] xl:h-full bg-white border border-gray-100 rounded-[12px] overflow-y-auto flex-shrink-0 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-300",
		children: [
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex items-center gap-3 px-4 py-3 bg-gray-50 hover:bg-gray-100/80 cursor-pointer border-b border-gray-100/60 rounded-[8px] w-full h-[48px] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 shadow-sm mb-1",
				children: [
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm",
						children: /* @__PURE__ */ (0, U.jsx)(Be, { className: "w-[16px] h-[16px] text-gray-600 animate-bounce-subtle" })
					}),
					/* @__PURE__ */ (0, U.jsx)("span", {
						className: "flex-1 text-[14px] font-medium text-gray-700",
						children: "Announcements"
					}),
					/* @__PURE__ */ (0, U.jsx)("span", {
						className: "w-[24px] h-[24px] bg-[#0046BB] text-white text-[12px] rounded-full flex items-center justify-center font-bold shadow-[0_2px_6px_rgba(0,70,187,0.2)]",
						children: "01"
					})
				]
			}),
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "w-full h-[48px] rounded-[8px] bg-[#002266] hover:bg-[#001d57] flex items-center gap-3 px-4 py-3 cursor-pointer hover:shadow-md hover:shadow-blue-500/10 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 mb-2",
				children: [/* @__PURE__ */ (0, U.jsx)("div", {
					className: "w-8 h-8 rounded-lg flex items-center justify-center",
					children: /* @__PURE__ */ (0, U.jsx)("img", {
						src: "mon.svg",
						alt: "Dash",
						className: "w-[18px] h-[18px]"
					})
				}), /* @__PURE__ */ (0, U.jsx)("span", {
					className: "flex-1 text-sm font-semibold text-white",
					children: "Huddles"
				})]
			}),
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "px-4 pt-4 pb-2 h-[304px] w-full",
				children: [
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "flex items-center justify-between mb-3 h-[36px] w-full",
						children: [/* @__PURE__ */ (0, U.jsx)("span", {
							className: "text-[12px] font-bold text-[#001744] uppercase tracking-wider",
							children: "Channels"
						}), /* @__PURE__ */ (0, U.jsx)("button", {
							className: "text-[#28303F] hover:text-blue-600 hover:scale-110 active:scale-95 transition-all h-[20px] w-[20px] cursor-pointer",
							children: /* @__PURE__ */ (0, U.jsx)(tt, { className: "w-[14px] h-[14px]" })
						})]
					}),
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "relative mb-3 h-[40px] w-full",
						children: [/* @__PURE__ */ (0, U.jsx)(he, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-[14px] h-[14px] text-gray-400" }), /* @__PURE__ */ (0, U.jsx)(je, {
							value: n,
							onChange: (e) => r(e.target.value),
							placeholder: "search",
							className: "pl-8 h-8 text-[12px] border-gray-200 bg-gray-50 focus:bg-white rounded-lg w-full transition-all duration-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
						})]
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "flex flex-col gap-1 overflow-y-auto max-h-[170px]",
						children: Hm.filter((e) => e.toLowerCase().includes(n.toLowerCase())).map((n, r) => /* @__PURE__ */ (0, U.jsxs)("button", {
							onClick: () => t(n),
							className: `flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 text-left w-full cursor-pointer hover:translate-x-1 ${e === n ? "bg-blue-50 text-[#1D4ED8] font-bold border-l-2 border-[#1D4ED8] rounded-l-none" : "text-[#475569] hover:bg-gray-50 hover:text-gray-900"}`,
							children: [/* @__PURE__ */ (0, U.jsx)(Je, { className: "w-3.5 h-3.5" }), n]
						}, r))
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "flex justify-end mt-2",
						children: /* @__PURE__ */ (0, U.jsx)("button", {
							className: "text-[12px] text-[#0C405E] hover:text-blue-600 font-semibold transition-colors cursor-pointer",
							children: "View All"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, U.jsxs)("div", {
				className: "px-4 pt-3 border-t border-gray-100",
				children: [
					/* @__PURE__ */ (0, U.jsx)("p", {
						className: "text-[12px] font-bold text-gray-500 uppercase tracking-wider mb-3",
						children: "General chats"
					}),
					/* @__PURE__ */ (0, U.jsxs)("div", {
						className: "relative mb-3",
						children: [/* @__PURE__ */ (0, U.jsx)(he, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" }), /* @__PURE__ */ (0, U.jsx)(je, {
							value: i,
							onChange: (e) => a(e.target.value),
							placeholder: "search",
							className: "pl-8 h-8 text-xs border-gray-200 bg-gray-50 focus:bg-white rounded-lg w-full transition-all duration-200 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none"
						})]
					}),
					/* @__PURE__ */ (0, U.jsx)("div", {
						className: "flex flex-col gap-1.5 overflow-y-auto max-h-[280px]",
						children: Um.filter((e) => e.name.toLowerCase().includes(i.toLowerCase())).map((e) => /* @__PURE__ */ (0, U.jsxs)("button", {
							className: "flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50/80 hover:scale-[1.01] hover:shadow-[0_2px_8px_rgba(0,0,0,0.03)] active:scale-[0.99] border border-transparent hover:border-gray-100/50 transition-all duration-200 text-left w-full cursor-pointer",
							children: [/* @__PURE__ */ (0, U.jsx)("div", { className: `w-9 h-9 rounded-full bg-gradient-to-br ${e.color} flex-shrink-0 shadow-[0_2px_6px_rgba(0,0,0,0.08)]` }), /* @__PURE__ */ (0, U.jsxs)("div", {
								className: "flex-1 min-w-0",
								children: [/* @__PURE__ */ (0, U.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, U.jsx)("span", {
										className: "text-sm font-semibold text-gray-800 truncate",
										children: e.name
									}), /* @__PURE__ */ (0, U.jsx)("span", {
										className: "text-xs text-gray-400 flex-shrink-0 ml-1",
										children: e.time
									})]
								}), /* @__PURE__ */ (0, U.jsx)("p", {
									className: "text-xs text-gray-500 truncate",
									children: e.sub
								})]
							})]
						}, e.id))
					})
				]
			})
		]
	});
}
//#endregion
//#region src/App.jsx
var Gm = (0, H.lazy)(() => import("./Meeting-DKaJ5VLD.js")), Km = (0, H.lazy)(() => import("./MeetingLobby-BWCapVYK.js")), qm = () => /* @__PURE__ */ (0, U.jsx)("div", {
	className: "p-8",
	children: "Profile Page (Placeholder)"
}), Jm = () => /* @__PURE__ */ (0, U.jsx)("div", {
	className: "p-8",
	children: "Settings Page (Placeholder)"
}), Ym = () => /* @__PURE__ */ (0, U.jsx)("div", {
	className: "p-8 mt-20 text-center text-xl font-semibold",
	children: "404 - Page Not Found"
}), Xm = (e) => {
	if (!e) return !0;
	try {
		let t = e.split(".");
		if (t.length !== 3) return !0;
		let n = t[1].replace(/-/g, "+").replace(/_/g, "/"), r = decodeURIComponent(atob(n).split("").map((e) => "%" + ("00" + e.charCodeAt(0).toString(16)).slice(-2)).join("")), i = JSON.parse(r);
		return i.exp ? Date.now() >= i.exp * 1e3 : !1;
	} catch {
		return !0;
	}
}, Zm = ({ children: e }) => {
	let t = o();
	if (t.enabled && t.sessionToken) return e;
	let n = localStorage.getItem("token"), r = O();
	return !n || Xm(n) ? (localStorage.removeItem("token"), localStorage.removeItem("refresh"), localStorage.removeItem("email"), localStorage.removeItem("name"), localStorage.removeItem("user_id"), sessionStorage.setItem("redirect_after_login", r.pathname), /* @__PURE__ */ (0, U.jsx)(E, {
		to: "/login",
		replace: !0
	})) : e;
}, Qm = ({ children: e, bg: t = "bg-gray-100" }) => /* @__PURE__ */ (0, U.jsx)("div", {
	className: `flex h-screen flex-col overflow-hidden ${t}`,
	children: /* @__PURE__ */ (0, U.jsx)("div", {
		className: "flex-1 overflow-hidden",
		children: e
	})
}), $m = () => /* @__PURE__ */ (0, U.jsx)(Qm, { children: /* @__PURE__ */ (0, U.jsx)(Pm, {}) }), eh = () => /* @__PURE__ */ (0, U.jsx)(Qm, {
	bg: "bg-[#F8F9FB]",
	children: /* @__PURE__ */ (0, U.jsxs)("main", {
		className: "mx-auto flex h-full w-full max-w-[1329px] flex-1 gap-6 overflow-hidden p-4 animate-scale-in",
		children: [/* @__PURE__ */ (0, U.jsx)(Wm, {}), /* @__PURE__ */ (0, U.jsx)(Vm, {})]
	})
});
function th() {
	return /* @__PURE__ */ (0, U.jsx)(H.Suspense, {
		fallback: /* @__PURE__ */ (0, U.jsx)("div", {
			className: "flex h-screen items-center justify-center text-sm text-slate-500",
			children: "Loading..."
		}),
		children: /* @__PURE__ */ (0, U.jsxs)(d, { children: [
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/",
				element: /* @__PURE__ */ (0, U.jsx)(E, {
					to: "/login",
					replace: !0
				})
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/login",
				element: /* @__PURE__ */ (0, U.jsx)(st, {})
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/signup",
				element: /* @__PURE__ */ (0, U.jsx)(ct, {})
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/auth-return",
				element: /* @__PURE__ */ (0, U.jsx)(lt, {})
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/dashboard",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)($m, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/message",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(eh, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/profile",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(qm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/settings",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Jm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/thank-you",
				element: /* @__PURE__ */ (0, U.jsx)(Kl, {})
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/meeting",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Gm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/lobby/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Km, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/room/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Gm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/audio/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Xl, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/meeting/:company/:letter/:api_key/room/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Gm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/meeting/:company/:api_key/room/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Gm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/meeting/:company/:api_key/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Km, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/meeting/:company/:letter/:api_key/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Km, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/:company/:letter/:api_key/room/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Gm, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/:company/:letter/:api_key/:meeting_id",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Km, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "/:meetingCode/:apiKey/:meetingId",
				element: /* @__PURE__ */ (0, U.jsx)(Zm, { children: /* @__PURE__ */ (0, U.jsx)(Km, {}) })
			}),
			/* @__PURE__ */ (0, U.jsx)(k, {
				path: "*",
				element: /* @__PURE__ */ (0, U.jsx)(Ym, {})
			})
		] })
	});
}
function nh({ initialRoute: e = "/dashboard" }) {
	return /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(C, { position: "top-right" }), /* @__PURE__ */ (0, U.jsx)(l, {
		initialEntries: [e],
		children: /* @__PURE__ */ (0, U.jsx)(th, {})
	})] });
}
//#endregion
//#region src/index.css?inline
var rh = "/*! tailwindcss v4.3.0 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-scale-x:1;--tw-scale-y:1;--tw-scale-z:1;--tw-rotate-x:initial;--tw-rotate-y:initial;--tw-rotate-z:initial;--tw-skew-x:initial;--tw-skew-y:initial;--tw-pan-x:initial;--tw-pan-y:initial;--tw-pinch-zoom:initial;--tw-space-y-reverse:0;--tw-space-x-reverse:0;--tw-divide-x-reverse:0;--tw-border-style:solid;--tw-divide-y-reverse:0;--tw-gradient-position:initial;--tw-gradient-from:#0000;--tw-gradient-via:#0000;--tw-gradient-to:#0000;--tw-gradient-stops:initial;--tw-gradient-via-stops:initial;--tw-gradient-from-position:0%;--tw-gradient-via-position:50%;--tw-gradient-to-position:100%;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-ordinal:initial;--tw-slashed-zero:initial;--tw-numeric-figure:initial;--tw-numeric-spacing:initial;--tw-numeric-fraction:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-outline-style:solid;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial;--tw-ease:initial;--tw-content:\"\"}}}@layer theme{:root,:host{--font-sans:ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-red-50:oklch(97.1% .013 17.38);--color-red-100:oklch(93.6% .032 17.717);--color-red-200:oklch(88.5% .062 18.334);--color-red-400:oklch(70.4% .191 22.216);--color-red-500:oklch(63.7% .237 25.331);--color-red-600:oklch(57.7% .245 27.325);--color-red-700:oklch(50.5% .213 27.518);--color-orange-500:oklch(70.5% .213 47.604);--color-amber-50:oklch(98.7% .022 95.277);--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-700:oklch(55.5% .163 48.998);--color-yellow-300:oklch(90.5% .182 98.111);--color-green-50:oklch(98.2% .018 155.826);--color-green-200:oklch(92.5% .084 155.995);--color-green-400:oklch(79.2% .209 151.711);--color-green-500:oklch(72.3% .219 149.579);--color-green-700:oklch(52.7% .154 150.069);--color-emerald-50:oklch(97.9% .021 166.113);--color-emerald-100:oklch(95% .052 163.051);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-teal-50:oklch(98.4% .014 180.72);--color-teal-100:oklch(95.3% .051 180.801);--color-teal-200:oklch(91% .096 180.426);--color-teal-500:oklch(70.4% .14 182.503);--color-teal-700:oklch(51.1% .096 186.391);--color-sky-500:oklch(68.5% .169 237.323);--color-blue-50:oklch(97% .014 254.604);--color-blue-100:oklch(93.2% .032 255.585);--color-blue-200:oklch(88.2% .059 254.128);--color-blue-400:oklch(70.7% .165 254.624);--color-blue-500:oklch(62.3% .214 259.815);--color-blue-600:oklch(54.6% .245 262.881);--color-blue-700:oklch(48.8% .243 264.376);--color-blue-900:oklch(37.9% .146 265.522);--color-indigo-50:oklch(96.2% .018 272.314);--color-indigo-100:oklch(93% .034 272.788);--color-indigo-200:oklch(87% .065 274.039);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-indigo-700:oklch(45.7% .24 277.023);--color-violet-400:oklch(70.2% .183 293.541);--color-purple-50:oklch(97.7% .014 308.299);--color-purple-100:oklch(94.6% .033 307.174);--color-purple-200:oklch(90.2% .063 306.703);--color-purple-500:oklch(62.7% .265 303.9);--color-purple-700:oklch(49.6% .265 301.924);--color-pink-50:oklch(97.1% .014 343.198);--color-pink-100:oklch(94.8% .028 342.258);--color-pink-200:oklch(89.9% .061 343.231);--color-pink-500:oklch(65.6% .241 354.308);--color-pink-700:oklch(52.5% .223 3.958);--color-rose-50:oklch(96.9% .015 12.422);--color-rose-100:oklch(94.1% .03 12.58);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-600:oklch(58.6% .253 17.585);--color-rose-700:oklch(51.4% .222 16.935);--color-slate-50:oklch(98.4% .003 247.858);--color-slate-100:oklch(96.8% .007 247.896);--color-slate-200:oklch(92.9% .013 255.508);--color-slate-300:oklch(86.9% .022 252.894);--color-slate-400:oklch(70.4% .04 256.788);--color-slate-500:oklch(55.4% .046 257.417);--color-slate-600:oklch(44.6% .043 257.281);--color-slate-700:oklch(37.2% .044 257.287);--color-slate-800:oklch(27.9% .041 260.031);--color-slate-900:oklch(20.8% .042 265.755);--color-slate-950:oklch(12.9% .042 264.695);--color-gray-50:oklch(98.5% .002 247.839);--color-gray-100:oklch(96.7% .003 264.542);--color-gray-200:oklch(92.8% .006 264.531);--color-gray-300:oklch(87.2% .01 258.338);--color-gray-400:oklch(70.7% .022 261.325);--color-gray-500:oklch(55.1% .027 264.364);--color-gray-600:oklch(44.6% .03 256.802);--color-gray-700:oklch(37.3% .034 259.733);--color-gray-800:oklch(27.8% .033 256.848);--color-gray-900:oklch(21% .034 264.665);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-xs:20rem;--container-sm:24rem;--container-md:28rem;--container-lg:32rem;--container-2xl:42rem;--container-4xl:56rem;--container-5xl:64rem;--container-6xl:72rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--text-2xl:1.5rem;--text-2xl--line-height:calc(2 / 1.5);--text-3xl:1.875rem;--text-3xl--line-height:calc(2.25 / 1.875);--text-4xl:2.25rem;--text-4xl--line-height:calc(2.5 / 2.25);--text-5xl:3rem;--text-5xl--line-height:1;--text-6xl:3.75rem;--text-6xl--line-height:1;--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--font-weight-extrabold:800;--font-weight-black:900;--tracking-tight:-.025em;--tracking-wide:.025em;--tracking-wider:.05em;--tracking-widest:.1em;--leading-tight:1.25;--leading-snug:1.375;--leading-relaxed:1.625;--radius-xs:.125rem;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--radius-2xl:1rem;--radius-3xl:1.5rem;--radius-4xl:2rem;--drop-shadow-lg:0 4px 4px #00000026;--drop-shadow-xl:0 9px 7px #0000001a;--ease-out:cubic-bezier(0, 0, .2, 1);--ease-in-out:cubic-bezier(.4, 0, .2, 1);--animate-spin:spin 1s linear infinite;--animate-ping:ping 1s cubic-bezier(0, 0, .2, 1) infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-xs:4px;--blur-sm:8px;--blur-md:12px;--blur-xl:24px;--aspect-video:16 / 9;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,ui-sans-serif, system-ui, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring{outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}}@layer components;@layer utilities{.\\@container\\/card-header{container:card-header/inline-size}.\\@container{container-type:inline-size}.pointer-events-auto{pointer-events:auto}.pointer-events-none{pointer-events:none}.collapse{visibility:collapse}.invisible{visibility:hidden}.visible{visibility:visible}.sr-only{clip-path:inset(50%);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}.not-sr-only{clip-path:none;white-space:normal;width:auto;height:auto;margin:0;padding:0;position:static;overflow:visible}.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:calc(var(--spacing) * 0)}.inset-x-0{inset-inline:calc(var(--spacing) * 0)}.inset-y-0{inset-block:calc(var(--spacing) * 0)}.-top-1{top:calc(var(--spacing) * -1)}.top-0{top:calc(var(--spacing) * 0)}.top-0\\.5{top:calc(var(--spacing) * .5)}.top-1{top:calc(var(--spacing) * 1)}.top-1\\.5{top:calc(var(--spacing) * 1.5)}.top-1\\/2{top:50%}.top-2{top:calc(var(--spacing) * 2)}.top-2\\.5{top:calc(var(--spacing) * 2.5)}.top-3{top:calc(var(--spacing) * 3)}.top-4{top:calc(var(--spacing) * 4)}.top-6{top:calc(var(--spacing) * 6)}.top-14{top:calc(var(--spacing) * 14)}.top-\\[100\\%\\]{top:100%}.-right-1{right:calc(var(--spacing) * -1)}.right-0{right:calc(var(--spacing) * 0)}.right-1{right:calc(var(--spacing) * 1)}.right-1\\.5{right:calc(var(--spacing) * 1.5)}.right-2{right:calc(var(--spacing) * 2)}.right-2\\.5{right:calc(var(--spacing) * 2.5)}.right-3{right:calc(var(--spacing) * 3)}.bottom-0{bottom:calc(var(--spacing) * 0)}.bottom-1{bottom:calc(var(--spacing) * 1)}.bottom-1\\.5{bottom:calc(var(--spacing) * 1.5)}.bottom-2{bottom:calc(var(--spacing) * 2)}.bottom-2\\.5{bottom:calc(var(--spacing) * 2.5)}.bottom-3{bottom:calc(var(--spacing) * 3)}.bottom-4{bottom:calc(var(--spacing) * 4)}.bottom-6{bottom:calc(var(--spacing) * 6)}.bottom-12{bottom:calc(var(--spacing) * 12)}.bottom-14{bottom:calc(var(--spacing) * 14)}.bottom-24{bottom:calc(var(--spacing) * 24)}.left-0{left:calc(var(--spacing) * 0)}.left-1{left:calc(var(--spacing) * 1)}.left-1\\.5{left:calc(var(--spacing) * 1.5)}.left-1\\/2{left:50%}.left-2{left:calc(var(--spacing) * 2)}.left-2\\.5{left:calc(var(--spacing) * 2.5)}.left-3{left:calc(var(--spacing) * 3)}.left-3\\.5{left:calc(var(--spacing) * 3.5)}.left-4{left:calc(var(--spacing) * 4)}.left-6{left:calc(var(--spacing) * 6)}.left-16{left:calc(var(--spacing) * 16)}.isolate{isolation:isolate}.isolation-auto{isolation:auto}.z-0{z-index:0}.z-10{z-index:10}.z-20{z-index:20}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.z-\\[40\\]{z-index:40}.z-\\[60\\]{z-index:60}.z-\\[100\\]{z-index:100}.z-\\[9999\\]{z-index:9999}.z-\\[99999\\]{z-index:99999}.order-1{order:1}.order-2{order:2}.col-span-2{grid-column:span 2/span 2}.col-start-2{grid-column-start:2}.row-span-2{grid-row:span 2/span 2}.row-start-1{grid-row-start:1}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.m-4{margin:calc(var(--spacing) * 4)}.-mx-1{margin-inline:calc(var(--spacing) * -1)}.-mx-4{margin-inline:calc(var(--spacing) * -4)}.mx-auto{margin-inline:auto}.my-1{margin-block:calc(var(--spacing) * 1)}.-mt-2{margin-top:calc(var(--spacing) * -2)}.-mt-3{margin-top:calc(var(--spacing) * -3)}.mt-0{margin-top:calc(var(--spacing) * 0)}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:calc(var(--spacing) * 1)}.mt-1\\.5{margin-top:calc(var(--spacing) * 1.5)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mt-3{margin-top:calc(var(--spacing) * 3)}.mt-4{margin-top:calc(var(--spacing) * 4)}.mt-5{margin-top:calc(var(--spacing) * 5)}.mt-6{margin-top:calc(var(--spacing) * 6)}.mt-8{margin-top:calc(var(--spacing) * 8)}.mt-20{margin-top:calc(var(--spacing) * 20)}.mt-\\[12px\\]{margin-top:12px}.mt-auto{margin-top:auto}.mr-1{margin-right:calc(var(--spacing) * 1)}.mr-1\\.5{margin-right:calc(var(--spacing) * 1.5)}.mr-2{margin-right:calc(var(--spacing) * 2)}.mr-\\[16px\\]{margin-right:16px}.-mb-4{margin-bottom:calc(var(--spacing) * -4)}.mb-0{margin-bottom:calc(var(--spacing) * 0)}.mb-0\\.5{margin-bottom:calc(var(--spacing) * .5)}.mb-1{margin-bottom:calc(var(--spacing) * 1)}.mb-1\\.5{margin-bottom:calc(var(--spacing) * 1.5)}.mb-2{margin-bottom:calc(var(--spacing) * 2)}.mb-3{margin-bottom:calc(var(--spacing) * 3)}.mb-3\\.5{margin-bottom:calc(var(--spacing) * 3.5)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.mb-5{margin-bottom:calc(var(--spacing) * 5)}.mb-6{margin-bottom:calc(var(--spacing) * 6)}.mb-7{margin-bottom:calc(var(--spacing) * 7)}.mb-\\[12px\\]{margin-bottom:12px}.-ml-2{margin-left:calc(var(--spacing) * -2)}.-ml-3{margin-left:calc(var(--spacing) * -3)}.ml-0{margin-left:calc(var(--spacing) * 0)}.ml-0\\.5{margin-left:calc(var(--spacing) * .5)}.ml-1{margin-left:calc(var(--spacing) * 1)}.ml-2{margin-left:calc(var(--spacing) * 2)}.ml-\\[16px\\]{margin-left:16px}.ml-auto{margin-left:auto}.block{display:block}.contents{display:contents}.flex{display:flex}.flow-root{display:flow-root}.grid{display:grid}.hidden{display:none}.hidden\\!{display:none!important}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.inline-grid{display:inline-grid}.inline-table{display:inline-table}.list-item{display:list-item}.table{display:table}.table-caption{display:table-caption}.table-cell{display:table-cell}.table-column{display:table-column}.table-column-group{display:table-column-group}.table-footer-group{display:table-footer-group}.table-header-group{display:table-header-group}.table-row{display:table-row}.table-row-group{display:table-row-group}.aspect-square{aspect-ratio:1}.aspect-video{aspect-ratio:var(--aspect-video)}.size-\\(--cell-size\\){width:var(--cell-size);height:var(--cell-size)}.size-1{width:calc(var(--spacing) * 1);height:calc(var(--spacing) * 1)}.size-1\\.5{width:calc(var(--spacing) * 1.5);height:calc(var(--spacing) * 1.5)}.size-3{width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.size-3\\.5{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.size-4{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.size-5{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.size-6{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.size-7{width:calc(var(--spacing) * 7);height:calc(var(--spacing) * 7)}.size-8{width:calc(var(--spacing) * 8);height:calc(var(--spacing) * 8)}.size-9{width:calc(var(--spacing) * 9);height:calc(var(--spacing) * 9)}.size-auto{width:auto;height:auto}.size-full{width:100%;height:100%}.h-\\(--cell-size\\){height:var(--cell-size)}.h-1{height:calc(var(--spacing) * 1)}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3{height:calc(var(--spacing) * 3)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-7{height:calc(var(--spacing) * 7)}.h-8{height:calc(var(--spacing) * 8)}.h-9{height:calc(var(--spacing) * 9)}.h-10{height:calc(var(--spacing) * 10)}.h-11{height:calc(var(--spacing) * 11)}.h-12{height:calc(var(--spacing) * 12)}.h-14{height:calc(var(--spacing) * 14)}.h-16{height:calc(var(--spacing) * 16)}.h-24{height:calc(var(--spacing) * 24)}.h-28{height:calc(var(--spacing) * 28)}.h-32{height:calc(var(--spacing) * 32)}.h-80{height:calc(var(--spacing) * 80)}.h-\\[2px\\]{height:2px}.h-\\[14px\\]{height:14px}.h-\\[16px\\]{height:16px}.h-\\[18px\\]{height:18px}.h-\\[20px\\]{height:20px}.h-\\[22px\\]{height:22px}.h-\\[24px\\]{height:24px}.h-\\[28px\\]{height:28px}.h-\\[32px\\]{height:32px}.h-\\[36px\\]{height:36px}.h-\\[40px\\]{height:40px}.h-\\[42px\\]{height:42px}.h-\\[44px\\]{height:44px}.h-\\[48px\\]{height:48px}.h-\\[52px\\]{height:52px}.h-\\[64px\\]{height:64px}.h-\\[75\\.59px\\]{height:75.59px}.h-\\[96px\\]{height:96px}.h-\\[120px\\]{height:120px}.h-\\[276px\\]{height:276px}.h-\\[278px\\]{height:278px}.h-\\[304px\\]{height:304px}.h-\\[795\\.19px\\]{height:795.19px}.h-\\[817px\\]{height:817px}.h-\\[953\\.19px\\]{height:953.19px}.h-auto{height:auto}.h-full{height:100%}.h-px{height:1px}.h-screen{height:100vh}.max-h-\\(--radix-dropdown-menu-content-available-height\\){max-height:var(--radix-dropdown-menu-content-available-height)}.max-h-\\(--radix-select-content-available-height\\){max-height:var(--radix-select-content-available-height)}.max-h-32{max-height:calc(var(--spacing) * 32)}.max-h-60{max-height:calc(var(--spacing) * 60)}.max-h-72{max-height:calc(var(--spacing) * 72)}.max-h-\\[90vh\\]{max-height:90vh}.max-h-\\[170px\\]{max-height:170px}.max-h-\\[180px\\]{max-height:180px}.max-h-\\[280px\\]{max-height:280px}.max-h-\\[300px\\]{max-height:300px}.max-h-\\[520px\\]{max-height:520px}.min-h-0{min-height:calc(var(--spacing) * 0)}.min-h-\\[1\\.75rem\\]{min-height:1.75rem}.min-h-screen{min-height:100vh}.w-\\(--cell-size\\){width:var(--cell-size)}.w-\\(--radix-dropdown-menu-trigger-width\\){width:var(--radix-dropdown-menu-trigger-width)}.w-1{width:calc(var(--spacing) * 1)}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3{width:calc(var(--spacing) * 3)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-4{width:calc(var(--spacing) * 4)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-7{width:calc(var(--spacing) * 7)}.w-8{width:calc(var(--spacing) * 8)}.w-9{width:calc(var(--spacing) * 9)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-12{width:calc(var(--spacing) * 12)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-24{width:calc(var(--spacing) * 24)}.w-28{width:calc(var(--spacing) * 28)}.w-36{width:calc(var(--spacing) * 36)}.w-40{width:calc(var(--spacing) * 40)}.w-44{width:calc(var(--spacing) * 44)}.w-48{width:calc(var(--spacing) * 48)}.w-64{width:calc(var(--spacing) * 64)}.w-72{width:calc(var(--spacing) * 72)}.w-\\[3px\\]{width:3px}.w-\\[14px\\]{width:14px}.w-\\[16px\\]{width:16px}.w-\\[18px\\]{width:18px}.w-\\[20px\\]{width:20px}.w-\\[22px\\]{width:22px}.w-\\[24px\\]{width:24px}.w-\\[28px\\]{width:28px}.w-\\[32px\\]{width:32px}.w-\\[44px\\]{width:44px}.w-\\[64px\\]{width:64px}.w-\\[92vw\\]{width:92vw}.w-\\[96px\\]{width:96px}.w-\\[110px\\]{width:110px}.w-\\[126px\\]{width:126px}.w-\\[154px\\]{width:154px}.w-\\[168px\\]{width:168px}.w-\\[272\\.7px\\]{width:272.7px}.w-\\[440px\\]{width:440px}.w-\\[460px\\]{width:460px}.w-\\[480px\\]{width:480px}.w-\\[566px\\]{width:566px}.w-\\[915px\\]{width:915px}.w-\\[981px\\]{width:981px}.w-\\[var\\(--radix-dropdown-menu-trigger-width\\)\\]{width:var(--radix-dropdown-menu-trigger-width)}.w-auto{width:auto}.w-fit{width:fit-content}.w-full{width:100%}.w-px{width:1px}.w-screen{width:100vw}.max-w-2xl{max-width:var(--container-2xl)}.max-w-4xl{max-width:var(--container-4xl)}.max-w-5xl{max-width:var(--container-5xl)}.max-w-6xl{max-width:var(--container-6xl)}.max-w-50{max-width:calc(var(--spacing) * 50)}.max-w-\\[80\\%\\]{max-width:80%}.max-w-\\[85\\%\\]{max-width:85%}.max-w-\\[90px\\]{max-width:90px}.max-w-\\[92vw\\]{max-width:92vw}.max-w-\\[95vw\\]{max-width:95vw}.max-w-\\[110px\\]{max-width:110px}.max-w-\\[120px\\]{max-width:120px}.max-w-\\[140px\\]{max-width:140px}.max-w-\\[650px\\]{max-width:650px}.max-w-\\[981px\\]{max-width:981px}.max-w-\\[1329px\\]{max-width:1329px}.max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}.max-w-full{max-width:100%}.max-w-md{max-width:var(--container-md)}.max-w-sm{max-width:var(--container-sm)}.min-w-\\(--cell-size\\){min-width:var(--cell-size)}.min-w-0{min-width:calc(var(--spacing) * 0)}.min-w-32{min-width:calc(var(--spacing) * 32)}.min-w-36{min-width:calc(var(--spacing) * 36)}.min-w-\\[38px\\]{min-width:38px}.min-w-\\[96px\\]{min-width:96px}.min-w-\\[250px\\]{min-width:250px}.flex-1{flex:1}.flex-shrink-0{flex-shrink:0}.shrink{flex-shrink:1}.shrink-0{flex-shrink:0}.flex-grow,.grow{flex-grow:1}.border-collapse{border-collapse:collapse}.origin-\\(--radix-dropdown-menu-content-transform-origin\\){transform-origin:var(--radix-dropdown-menu-content-transform-origin)}.origin-\\(--radix-popover-content-transform-origin\\){transform-origin:var(--radix-popover-content-transform-origin)}.origin-\\(--radix-select-content-transform-origin\\){transform-origin:var(--radix-select-content-transform-origin)}.origin-bottom-left{transform-origin:0 100%}.-translate-x-1{--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-x-1\\/2{--tw-translate-x:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-0{--tw-translate-x:calc(var(--spacing) * 0);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-0\\.5{--tw-translate-x:calc(var(--spacing) * .5);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-5{--tw-translate-x:calc(var(--spacing) * 5);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-x-7{--tw-translate-x:calc(var(--spacing) * 7);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.translate-none{translate:none}.scale-95{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-105{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-110{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.-scale-x-100{--tw-scale-x:calc(100% * -1);scale:var(--tw-scale-x) var(--tw-scale-y)}.scale-3d{scale:var(--tw-scale-x) var(--tw-scale-y) var(--tw-scale-z)}.scale-\\[1\\.01\\]{scale:1.01}.scale-\\[1\\.005\\]{scale:1.005}.rotate-0{rotate:0deg}.rotate-45{rotate:45deg}.transform{transform:var(--tw-rotate-x,) var(--tw-rotate-y,) var(--tw-rotate-z,) var(--tw-skew-x,) var(--tw-skew-y,)}.animate-ping{animation:var(--animate-ping)}.animate-pulse{animation:var(--animate-pulse)}.animate-spin{animation:var(--animate-spin)}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-pinch-zoom{--tw-pinch-zoom:pinch-zoom;touch-action:var(--tw-pan-x,) var(--tw-pan-y,) var(--tw-pinch-zoom,)}.touch-none{touch-action:none}.resize{resize:both}.resize-none{resize:none}.scroll-my-1{scroll-margin-block:calc(var(--spacing) * 1)}.auto-rows-min{grid-auto-rows:min-content}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}.grid-cols-7{grid-template-columns:repeat(7,minmax(0,1fr))}.grid-rows-2{grid-template-rows:repeat(2,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-col-reverse{flex-direction:column-reverse}.flex-row{flex-direction:row}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.justify-start{justify-content:flex-start}.gap-0{gap:calc(var(--spacing) * 0)}.gap-0\\.5{gap:calc(var(--spacing) * .5)}.gap-1{gap:calc(var(--spacing) * 1)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-5{gap:calc(var(--spacing) * 5)}.gap-6{gap:calc(var(--spacing) * 6)}.gap-8{gap:calc(var(--spacing) * 8)}.gap-\\[10px\\]{gap:10px}.gap-\\[12px\\]{gap:12px}.gap-\\[24px\\]{gap:24px}.gap-\\[32px\\]{gap:32px}:where(.space-y-0>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 0) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 0) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-0\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * .5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * .5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 1.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 1.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 2) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 2) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-3\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 3.5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 3.5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 4) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 4) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 5) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 5) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-6>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 6) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 6) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-10>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing) * 10) * var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing) * 10) * calc(1 - var(--tw-space-y-reverse)))}:where(.space-y-reverse>:not(:last-child)){--tw-space-y-reverse:1}:where(.-space-x-1>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing) * -1) * var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing) * -1) * calc(1 - var(--tw-space-x-reverse)))}:where(.-space-x-1\\.5>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing) * -1.5) * var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing) * -1.5) * calc(1 - var(--tw-space-x-reverse)))}:where(.-space-x-2>:not(:last-child)){--tw-space-x-reverse:0;margin-inline-start:calc(calc(var(--spacing) * -2) * var(--tw-space-x-reverse));margin-inline-end:calc(calc(var(--spacing) * -2) * calc(1 - var(--tw-space-x-reverse)))}:where(.space-x-reverse>:not(:last-child)){--tw-space-x-reverse:1}.gap-y-1{row-gap:calc(var(--spacing) * 1)}:where(.divide-x>:not(:last-child)){--tw-divide-x-reverse:0;border-inline-style:var(--tw-border-style);border-inline-start-width:calc(1px * var(--tw-divide-x-reverse));border-inline-end-width:calc(1px * calc(1 - var(--tw-divide-x-reverse)))}:where(.divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px * var(--tw-divide-y-reverse));border-bottom-width:calc(1px * calc(1 - var(--tw-divide-y-reverse)))}:where(.divide-y-reverse>:not(:last-child)){--tw-divide-y-reverse:1}:where(.divide-gray-100>:not(:last-child)){border-color:var(--color-gray-100)}.self-start{align-self:flex-start}.self-stretch{align-self:stretch}.justify-self-end{justify-self:flex-end}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-x-auto{overflow-x:auto}.overflow-x-hidden{overflow-x:hidden}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-\\(--cell-radius\\){border-radius:var(--cell-radius)}.rounded-2xl{border-radius:var(--radius-2xl)}.rounded-3xl{border-radius:var(--radius-3xl)}.rounded-4xl{border-radius:var(--radius-4xl)}.rounded-\\[5px\\]{border-radius:5px}.rounded-\\[6px\\]{border-radius:6px}.rounded-\\[8px\\]{border-radius:8px}.rounded-\\[10px\\]{border-radius:10px}.rounded-\\[12px\\]{border-radius:12px}.rounded-\\[14px\\]{border-radius:14px}.rounded-\\[16px\\]{border-radius:16px}.rounded-\\[20px\\]{border-radius:20px}.rounded-\\[24px\\]{border-radius:24px}.rounded-\\[inherit\\]{border-radius:inherit}.rounded-\\[min\\(var\\(--radius-md\\)\\,10px\\)\\]{border-radius:min(var(--radius-md), 10px)}.rounded-\\[min\\(var\\(--radius-md\\)\\,12px\\)\\]{border-radius:min(var(--radius-md), 12px)}.rounded-full{border-radius:3.40282e38px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-none{border-radius:0}.rounded-xl{border-radius:var(--radius-xl)}.rounded-xs{border-radius:var(--radius-xs)}.rounded-s{border-start-start-radius:.25rem;border-end-start-radius:.25rem}.rounded-ss{border-start-start-radius:.25rem}.rounded-e{border-start-end-radius:.25rem;border-end-end-radius:.25rem}.rounded-se{border-start-end-radius:.25rem}.rounded-ee{border-end-end-radius:.25rem}.rounded-es{border-end-start-radius:.25rem}.rounded-t{border-top-left-radius:.25rem;border-top-right-radius:.25rem}.rounded-t-3xl{border-top-left-radius:var(--radius-3xl);border-top-right-radius:var(--radius-3xl)}.rounded-t-xl{border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl)}.rounded-l{border-top-left-radius:.25rem;border-bottom-left-radius:.25rem}.rounded-l-\\(--cell-radius\\){border-top-left-radius:var(--cell-radius);border-bottom-left-radius:var(--cell-radius)}.rounded-l-none{border-top-left-radius:0;border-bottom-left-radius:0}.rounded-tl{border-top-left-radius:.25rem}.rounded-tl-none{border-top-left-radius:0}.rounded-r{border-top-right-radius:.25rem;border-bottom-right-radius:.25rem}.rounded-r-\\(--cell-radius\\){border-top-right-radius:var(--cell-radius);border-bottom-right-radius:var(--cell-radius)}.rounded-r-full{border-top-right-radius:3.40282e38px;border-bottom-right-radius:3.40282e38px}.rounded-tr{border-top-right-radius:.25rem}.rounded-tr-none{border-top-right-radius:0}.rounded-b{border-bottom-right-radius:.25rem;border-bottom-left-radius:.25rem}.rounded-b-xl{border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}.rounded-br{border-bottom-right-radius:.25rem}.rounded-bl{border-bottom-left-radius:.25rem}.border{border-style:var(--tw-border-style);border-width:1px}.border-0{border-style:var(--tw-border-style);border-width:0}.border-2{border-style:var(--tw-border-style);border-width:2px}.border-4{border-style:var(--tw-border-style);border-width:4px}.border-\\[1\\.5px\\]{border-style:var(--tw-border-style);border-width:1.5px}.border-x{border-inline-style:var(--tw-border-style);border-inline-width:1px}.border-y{border-block-style:var(--tw-border-style);border-block-width:1px}.border-s{border-inline-start-style:var(--tw-border-style);border-inline-start-width:1px}.border-e{border-inline-end-style:var(--tw-border-style);border-inline-end-width:1px}.border-bs{border-block-start-style:var(--tw-border-style);border-block-start-width:1px}.border-be{border-block-end-style:var(--tw-border-style);border-block-end-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-r{border-right-style:var(--tw-border-style);border-right-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.border-l-2{border-left-style:var(--tw-border-style);border-left-width:2px}.border-dashed{--tw-border-style:dashed;border-style:dashed}.border-\\[\\#1D4ED8\\]{border-color:#1d4ed8}.border-\\[\\#0066cc\\]{border-color:#06c}.border-\\[\\#0066cc\\]\\/20{border-color:oklab(52.1966% -.0433522 -.171701/.2)}.border-\\[\\#0066cc\\]\\/40{border-color:oklab(52.1966% -.0433522 -.171701/.4)}.border-\\[\\#002266\\]{border-color:#026}.border-\\[\\#949494\\]{border-color:#949494}.border-\\[\\#cbd5e1\\]{border-color:#cbd5e1}.border-\\[\\#cccccc\\]{border-color:#ccc}.border-\\[\\#d9e0ea\\]{border-color:#d9e0ea}.border-\\[\\#e0e0e0\\]{border-color:#e0e0e0}.border-\\[\\#e0e0e0\\]\\/80{border-color:oklab(90.6701% -5.96046e-8 0/.8)}.border-\\[\\#f0f0f0\\]{border-color:#f0f0f0}.border-\\[\\#ff3b30\\]\\/20{border-color:oklab(65.4215% .203696 .111332/.2)}.border-\\[\\#ff3b30\\]\\/40{border-color:oklab(65.4215% .203696 .111332/.4)}.border-\\[\\#ff9500\\]{border-color:#ff9500}.border-amber-100{border-color:var(--color-amber-100)}.border-amber-200{border-color:var(--color-amber-200)}.border-blue-100{border-color:var(--color-blue-100)}.border-blue-200{border-color:var(--color-blue-200)}.border-blue-500{border-color:var(--color-blue-500)}.border-emerald-100{border-color:var(--color-emerald-100)}.border-emerald-200{border-color:var(--color-emerald-200)}.border-emerald-200\\/60{border-color:#a4f4cf99}@supports (color:color-mix(in lab, red, red)){.border-emerald-200\\/60{border-color:color-mix(in oklab, var(--color-emerald-200) 60%, transparent)}}.border-gray-50{border-color:var(--color-gray-50)}.border-gray-100{border-color:var(--color-gray-100)}.border-gray-100\\/60{border-color:#f3f4f699}@supports (color:color-mix(in lab, red, red)){.border-gray-100\\/60{border-color:color-mix(in oklab, var(--color-gray-100) 60%, transparent)}}.border-gray-200{border-color:var(--color-gray-200)}.border-gray-200\\/50{border-color:#e5e7eb80}@supports (color:color-mix(in lab, red, red)){.border-gray-200\\/50{border-color:color-mix(in oklab, var(--color-gray-200) 50%, transparent)}}.border-gray-200\\/80{border-color:#e5e7ebcc}@supports (color:color-mix(in lab, red, red)){.border-gray-200\\/80{border-color:color-mix(in oklab, var(--color-gray-200) 80%, transparent)}}.border-gray-300{border-color:var(--color-gray-300)}.border-gray-500{border-color:var(--color-gray-500)}.border-green-200{border-color:var(--color-green-200)}.border-indigo-100{border-color:var(--color-indigo-100)}.border-indigo-200{border-color:var(--color-indigo-200)}.border-indigo-200\\/60{border-color:#c7d2ff99}@supports (color:color-mix(in lab, red, red)){.border-indigo-200\\/60{border-color:color-mix(in oklab, var(--color-indigo-200) 60%, transparent)}}.border-indigo-600{border-color:var(--color-indigo-600)}.border-pink-100{border-color:var(--color-pink-100)}.border-pink-200{border-color:var(--color-pink-200)}.border-purple-100{border-color:var(--color-purple-100)}.border-purple-200{border-color:var(--color-purple-200)}.border-red-100{border-color:var(--color-red-100)}.border-red-200{border-color:var(--color-red-200)}.border-red-200\\/70{border-color:#ffcacab3}@supports (color:color-mix(in lab, red, red)){.border-red-200\\/70{border-color:color-mix(in oklab, var(--color-red-200) 70%, transparent)}}.border-rose-100{border-color:var(--color-rose-100)}.border-slate-100{border-color:var(--color-slate-100)}.border-slate-200{border-color:var(--color-slate-200)}.border-slate-200\\/60{border-color:#e2e8f099}@supports (color:color-mix(in lab, red, red)){.border-slate-200\\/60{border-color:color-mix(in oklab, var(--color-slate-200) 60%, transparent)}}.border-slate-200\\/70{border-color:#e2e8f0b3}@supports (color:color-mix(in lab, red, red)){.border-slate-200\\/70{border-color:color-mix(in oklab, var(--color-slate-200) 70%, transparent)}}.border-slate-200\\/80{border-color:#e2e8f0cc}@supports (color:color-mix(in lab, red, red)){.border-slate-200\\/80{border-color:color-mix(in oklab, var(--color-slate-200) 80%, transparent)}}.border-slate-200\\/90{border-color:#e2e8f0e6}@supports (color:color-mix(in lab, red, red)){.border-slate-200\\/90{border-color:color-mix(in oklab, var(--color-slate-200) 90%, transparent)}}.border-slate-300{border-color:var(--color-slate-300)}.border-slate-700{border-color:var(--color-slate-700)}.border-slate-800{border-color:var(--color-slate-800)}.border-slate-800\\/80{border-color:#1d293dcc}@supports (color:color-mix(in lab, red, red)){.border-slate-800\\/80{border-color:color-mix(in oklab, var(--color-slate-800) 80%, transparent)}}.border-teal-100{border-color:var(--color-teal-100)}.border-teal-200{border-color:var(--color-teal-200)}.border-transparent{border-color:#0000}.border-white{border-color:var(--color-white)}.border-white\\/10{border-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.border-white\\/10{border-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.border-white\\/60{border-color:#fff9}@supports (color:color-mix(in lab, red, red)){.border-white\\/60{border-color:color-mix(in oklab, var(--color-white) 60%, transparent)}}.bg-\\[\\#0b2a7a\\]{background-color:#0b2a7a}.bg-\\[\\#0f2a78\\]{background-color:#0f2a78}.bg-\\[\\#1d1d1f\\]{background-color:#1d1d1f}.bg-\\[\\#1d1d1f\\]\\/75{background-color:oklab(23.1576% .00105516 -.00365597/.75)}.bg-\\[\\#1d1d1f\\]\\/80{background-color:oklab(23.1576% .00105516 -.00365597/.8)}.bg-\\[\\#1d1d1f\\]\\/85{background-color:oklab(23.1576% .00105516 -.00365597/.85)}.bg-\\[\\#1e2b72\\]{background-color:#1e2b72}.bg-\\[\\#002B6B\\]{background-color:#002b6b}.bg-\\[\\#0046BB\\]{background-color:#0046bb}.bg-\\[\\#0066cc\\]{background-color:#06c}.bg-\\[\\#0066cc\\]\\/5{background-color:oklab(52.1966% -.0433522 -.171701/.05)}.bg-\\[\\#0066cc\\]\\/10{background-color:oklab(52.1966% -.0433522 -.171701/.1)}.bg-\\[\\#0066cc\\]\\/90{background-color:oklab(52.1966% -.0433522 -.171701/.9)}.bg-\\[\\#162B66\\]{background-color:#162b66}.bg-\\[\\#002266\\]{background-color:#026}.bg-\\[\\#F1F3F7\\]{background-color:#f1f3f7}.bg-\\[\\#F7F8FA\\]{background-color:#f7f8fa}.bg-\\[\\#F7F8FA\\]\\/50{background-color:oklab(97.8932% -.000272721 -.00285208/.5)}.bg-\\[\\#F7F8FA\\]\\/60{background-color:oklab(97.8932% -.000272721 -.00285208/.6)}.bg-\\[\\#F8F9FB\\]{background-color:#f8f9fb}.bg-\\[\\#d2d2d7\\]{background-color:#d2d2d7}.bg-\\[\\#e0e0e0\\]{background-color:#e0e0e0}.bg-\\[\\#e0e0e0\\]\\/50{background-color:oklab(90.6701% -5.96046e-8 0/.5)}.bg-\\[\\#eef2f6\\]{background-color:#eef2f6}.bg-\\[\\#eef2f7\\]{background-color:#eef2f7}.bg-\\[\\#f4f4f5\\]{background-color:#f4f4f5}.bg-\\[\\#f5f5f7\\]{background-color:#f5f5f7}.bg-\\[\\#f5f5f7\\]\\/50{background-color:oklab(97.0714% .000746191 -.00254327/.5)}.bg-\\[\\#f5f5f7\\]\\/85{background-color:oklab(97.0714% .000746191 -.00254327/.85)}.bg-\\[\\#f7f7f7\\]{background-color:#f7f7f7}.bg-\\[\\#fafafc\\]{background-color:#fafafc}.bg-\\[\\#ff3b30\\]{background-color:#ff3b30}.bg-\\[\\#ff3b30\\]\\/10{background-color:oklab(65.4215% .203696 .111332/.1)}.bg-\\[\\#ff9500\\]{background-color:#ff9500}.bg-amber-50{background-color:var(--color-amber-50)}.bg-black{background-color:var(--color-black)}.bg-black\\/20{background-color:#0003}@supports (color:color-mix(in lab, red, red)){.bg-black\\/20{background-color:color-mix(in oklab, var(--color-black) 20%, transparent)}}.bg-black\\/40{background-color:#0006}@supports (color:color-mix(in lab, red, red)){.bg-black\\/40{background-color:color-mix(in oklab, var(--color-black) 40%, transparent)}}.bg-black\\/50{background-color:#00000080}@supports (color:color-mix(in lab, red, red)){.bg-black\\/50{background-color:color-mix(in oklab, var(--color-black) 50%, transparent)}}.bg-black\\/55{background-color:#0000008c}@supports (color:color-mix(in lab, red, red)){.bg-black\\/55{background-color:color-mix(in oklab, var(--color-black) 55%, transparent)}}.bg-black\\/60{background-color:#0009}@supports (color:color-mix(in lab, red, red)){.bg-black\\/60{background-color:color-mix(in oklab, var(--color-black) 60%, transparent)}}.bg-black\\/80{background-color:#000c}@supports (color:color-mix(in lab, red, red)){.bg-black\\/80{background-color:color-mix(in oklab, var(--color-black) 80%, transparent)}}.bg-blue-50{background-color:var(--color-blue-50)}.bg-blue-100{background-color:var(--color-blue-100)}.bg-blue-500{background-color:var(--color-blue-500)}.bg-emerald-50{background-color:var(--color-emerald-50)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-gray-50{background-color:var(--color-gray-50)}.bg-gray-100{background-color:var(--color-gray-100)}.bg-gray-200{background-color:var(--color-gray-200)}.bg-green-50{background-color:var(--color-green-50)}.bg-green-400{background-color:var(--color-green-400)}.bg-green-500{background-color:var(--color-green-500)}.bg-indigo-50{background-color:var(--color-indigo-50)}.bg-indigo-50\\/70{background-color:#eef2ffb3}@supports (color:color-mix(in lab, red, red)){.bg-indigo-50\\/70{background-color:color-mix(in oklab, var(--color-indigo-50) 70%, transparent)}}.bg-indigo-50\\/80{background-color:#eef2ffcc}@supports (color:color-mix(in lab, red, red)){.bg-indigo-50\\/80{background-color:color-mix(in oklab, var(--color-indigo-50) 80%, transparent)}}.bg-indigo-100{background-color:var(--color-indigo-100)}.bg-indigo-500{background-color:var(--color-indigo-500)}.bg-indigo-600{background-color:var(--color-indigo-600)}.bg-pink-50{background-color:var(--color-pink-50)}.bg-purple-50{background-color:var(--color-purple-50)}.bg-red-50{background-color:var(--color-red-50)}.bg-red-50\\/80{background-color:#fef2f2cc}@supports (color:color-mix(in lab, red, red)){.bg-red-50\\/80{background-color:color-mix(in oklab, var(--color-red-50) 80%, transparent)}}.bg-red-500{background-color:var(--color-red-500)}.bg-rose-50{background-color:var(--color-rose-50)}.bg-rose-500{background-color:var(--color-rose-500)}.bg-rose-600{background-color:var(--color-rose-600)}.bg-sky-500{background-color:var(--color-sky-500)}.bg-slate-50{background-color:var(--color-slate-50)}.bg-slate-50\\/50{background-color:#f8fafc80}@supports (color:color-mix(in lab, red, red)){.bg-slate-50\\/50{background-color:color-mix(in oklab, var(--color-slate-50) 50%, transparent)}}.bg-slate-50\\/70{background-color:#f8fafcb3}@supports (color:color-mix(in lab, red, red)){.bg-slate-50\\/70{background-color:color-mix(in oklab, var(--color-slate-50) 70%, transparent)}}.bg-slate-100{background-color:var(--color-slate-100)}.bg-slate-200{background-color:var(--color-slate-200)}.bg-slate-300{background-color:var(--color-slate-300)}.bg-slate-400{background-color:var(--color-slate-400)}.bg-slate-800{background-color:var(--color-slate-800)}.bg-slate-900{background-color:var(--color-slate-900)}.bg-slate-900\\/95{background-color:#0f172bf2}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/95{background-color:color-mix(in oklab, var(--color-slate-900) 95%, transparent)}}.bg-slate-950{background-color:var(--color-slate-950)}.bg-teal-50{background-color:var(--color-teal-50)}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.bg-white\\/5{background-color:#ffffff0d}@supports (color:color-mix(in lab, red, red)){.bg-white\\/5{background-color:color-mix(in oklab, var(--color-white) 5%, transparent)}}.bg-white\\/10{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.bg-white\\/10{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.bg-white\\/15{background-color:#ffffff26}@supports (color:color-mix(in lab, red, red)){.bg-white\\/15{background-color:color-mix(in oklab, var(--color-white) 15%, transparent)}}.bg-white\\/20{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.bg-white\\/20{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.bg-white\\/40{background-color:#fff6}@supports (color:color-mix(in lab, red, red)){.bg-white\\/40{background-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.bg-white\\/80{background-color:#fffc}@supports (color:color-mix(in lab, red, red)){.bg-white\\/80{background-color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.bg-white\\/90{background-color:#ffffffe6}@supports (color:color-mix(in lab, red, red)){.bg-white\\/90{background-color:color-mix(in oklab, var(--color-white) 90%, transparent)}}.bg-white\\/95{background-color:#fffffff2}@supports (color:color-mix(in lab, red, red)){.bg-white\\/95{background-color:color-mix(in oklab, var(--color-white) 95%, transparent)}}.bg-gradient-to-b{--tw-gradient-position:to bottom in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-br{--tw-gradient-position:to bottom right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.bg-gradient-to-r{--tw-gradient-position:to right in oklab;background-image:linear-gradient(var(--tw-gradient-stops))}.from-\\[\\#002B6B\\]{--tw-gradient-from:#002b6b;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#001744\\]{--tw-gradient-from:#001744;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-\\[\\#002266\\]{--tw-gradient-from:#026;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-amber-400{--tw-gradient-from:var(--color-amber-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-blue-400{--tw-gradient-from:var(--color-blue-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-green-400{--tw-gradient-from:var(--color-green-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-rose-400{--tw-gradient-from:var(--color-rose-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.from-violet-400{--tw-gradient-from:var(--color-violet-400);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.via-\\[\\#002266\\]{--tw-gradient-via:#026;--tw-gradient-via-stops:var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-via) var(--tw-gradient-via-position), var(--tw-gradient-to) var(--tw-gradient-to-position);--tw-gradient-stops:var(--tw-gradient-via-stops)}.to-\\[\\#0a3ca6\\]{--tw-gradient-to:#0a3ca6;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#0c3aa3\\]{--tw-gradient-to:#0c3aa3;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-\\[\\#001030\\]{--tw-gradient-to:#001030;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-indigo-500{--tw-gradient-to:var(--color-indigo-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-orange-500{--tw-gradient-to:var(--color-orange-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-pink-500{--tw-gradient-to:var(--color-pink-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-purple-500{--tw-gradient-to:var(--color-purple-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.to-teal-500{--tw-gradient-to:var(--color-teal-500);--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.bg-clip-padding{background-clip:padding-box}.bg-repeat{background-repeat:repeat}.mask-no-clip{-webkit-mask-clip:no-clip;mask-clip:no-clip}.mask-repeat{-webkit-mask-repeat:repeat;mask-repeat:repeat}.object-contain{object-fit:contain}.object-cover{object-fit:cover}.object-\\[center_20\\%\\]{object-position:center 20%}.p-0{padding:calc(var(--spacing) * 0)}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:calc(var(--spacing) * 1)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.p-8{padding:calc(var(--spacing) * 8)}.p-10{padding:calc(var(--spacing) * 10)}.p-px{padding:1px}.px-\\(--cell-size\\){padding-inline:var(--cell-size)}.px-1{padding-inline:calc(var(--spacing) * 1)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.px-5{padding-inline:calc(var(--spacing) * 5)}.px-6{padding-inline:calc(var(--spacing) * 6)}.px-\\[24px\\]{padding-inline:24px}.py-0{padding-block:calc(var(--spacing) * 0)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:calc(var(--spacing) * 1)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-2\\.5{padding-block:calc(var(--spacing) * 2.5)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-4{padding-block:calc(var(--spacing) * 4)}.py-6{padding-block:calc(var(--spacing) * 6)}.py-8{padding-block:calc(var(--spacing) * 8)}.py-10{padding-block:calc(var(--spacing) * 10)}.py-12{padding-block:calc(var(--spacing) * 12)}.py-\\[12px\\]{padding-block:12px}.pt-0{padding-top:calc(var(--spacing) * 0)}.pt-1{padding-top:calc(var(--spacing) * 1)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pt-4{padding-top:calc(var(--spacing) * 4)}.pt-5{padding-top:calc(var(--spacing) * 5)}.pt-\\[21px\\]{padding-top:21px}.pt-\\[32px\\]{padding-top:32px}.pr-0{padding-right:calc(var(--spacing) * 0)}.pr-0\\.5{padding-right:calc(var(--spacing) * .5)}.pr-1{padding-right:calc(var(--spacing) * 1)}.pr-2{padding-right:calc(var(--spacing) * 2)}.pr-2\\.5{padding-right:calc(var(--spacing) * 2.5)}.pr-3{padding-right:calc(var(--spacing) * 3)}.pr-4{padding-right:calc(var(--spacing) * 4)}.pr-8{padding-right:calc(var(--spacing) * 8)}.pr-10{padding-right:calc(var(--spacing) * 10)}.pr-\\[16px\\]{padding-right:16px}.pr-\\[32px\\]{padding-right:32px}.pb-0{padding-bottom:calc(var(--spacing) * 0)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pb-5{padding-bottom:calc(var(--spacing) * 5)}.pb-\\[21px\\]{padding-bottom:21px}.pb-\\[48px\\]{padding-bottom:48px}.pl-0{padding-left:calc(var(--spacing) * 0)}.pl-0\\.5{padding-left:calc(var(--spacing) * .5)}.pl-1{padding-left:calc(var(--spacing) * 1)}.pl-1\\.5{padding-left:calc(var(--spacing) * 1.5)}.pl-2{padding-left:calc(var(--spacing) * 2)}.pl-2\\.5{padding-left:calc(var(--spacing) * 2.5)}.pl-3{padding-left:calc(var(--spacing) * 3)}.pl-3\\.5{padding-left:calc(var(--spacing) * 3.5)}.pl-8{padding-left:calc(var(--spacing) * 8)}.pl-9{padding-left:calc(var(--spacing) * 9)}.pl-10{padding-left:calc(var(--spacing) * 10)}.pl-11{padding-left:calc(var(--spacing) * 11)}.pl-\\[16px\\]{padding-left:16px}.pl-\\[32px\\]{padding-left:32px}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-2xl{font-size:var(--text-2xl);line-height:var(--tw-leading,var(--text-2xl--line-height))}.text-3xl{font-size:var(--text-3xl);line-height:var(--tw-leading,var(--text-3xl--line-height))}.text-4xl{font-size:var(--text-4xl);line-height:var(--tw-leading,var(--text-4xl--line-height))}.text-5xl{font-size:var(--text-5xl);line-height:var(--tw-leading,var(--text-5xl--line-height))}.text-6xl{font-size:var(--text-6xl);line-height:var(--tw-leading,var(--text-6xl--line-height))}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[0\\.8rem\\]{font-size:.8rem}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.text-\\[12px\\]{font-size:12px}.text-\\[13px\\]{font-size:13px}.text-\\[14px\\]{font-size:14px}.text-\\[16px\\]{font-size:16px}.text-\\[17px\\]{font-size:17px}.text-\\[18px\\]{font-size:18px}.text-\\[19px\\]{font-size:19px}.text-\\[20px\\]{font-size:20px}.text-\\[24px\\]{font-size:24px}.leading-\\[44px\\]{--tw-leading:44px;line-height:44px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-black{--tw-font-weight:var(--font-weight-black);font-weight:var(--font-weight-black)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-extrabold{--tw-font-weight:var(--font-weight-extrabold);font-weight:var(--font-weight-extrabold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-\\[-0\\.12px\\]{--tw-tracking:-.12px;letter-spacing:-.12px}.tracking-\\[-0\\.22px\\]{--tw-tracking:-.22px;letter-spacing:-.22px}.tracking-\\[-0\\.28px\\]{--tw-tracking:-.28px;letter-spacing:-.28px}.tracking-\\[-0\\.37px\\]{--tw-tracking:-.37px;letter-spacing:-.37px}.tracking-\\[2px\\]{--tw-tracking:2px;letter-spacing:2px}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wide{--tw-tracking:var(--tracking-wide);letter-spacing:var(--tracking-wide)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.tracking-widest{--tw-tracking:var(--tracking-widest);letter-spacing:var(--tracking-widest)}.text-wrap{text-wrap:wrap}.break-words{overflow-wrap:break-word}.break-all{word-break:break-all}.text-clip{text-overflow:clip}.text-ellipsis{text-overflow:ellipsis}.whitespace-normal{white-space:normal}.whitespace-nowrap{white-space:nowrap}.text-\\[\\#0C405E\\]{color:#0c405e}.text-\\[\\#0b2a7a\\]{color:#0b2a7a}.text-\\[\\#0f172a\\]{color:#0f172a}.text-\\[\\#000000\\]{color:#000}.text-\\[\\#1D4ED8\\]{color:#1d4ed8}.text-\\[\\#1d1d1f\\]{color:#1d1d1f}.text-\\[\\#1e2b72\\]{color:#1e2b72}.text-\\[\\#7a7a7a\\]{color:#7a7a7a}.text-\\[\\#0046BB\\]{color:#0046bb}.text-\\[\\#0066cc\\]{color:#06c}.text-\\[\\#162B66\\]{color:#162b66}.text-\\[\\#191c1e\\]{color:#191c1e}.text-\\[\\#001744\\]{color:#001744}.text-\\[\\#002266\\]{color:#026}.text-\\[\\#28303F\\]{color:#28303f}.text-\\[\\#64748B\\],.text-\\[\\#64748b\\]{color:#64748b}.text-\\[\\#86868b\\]{color:#86868b}.text-\\[\\#434655\\]{color:#434655}.text-\\[\\#475569\\]{color:#475569}.text-\\[\\#737686\\]{color:#737686}.text-\\[\\#cccccc\\]{color:#ccc}.text-\\[\\#ff3b30\\]{color:#ff3b30}.text-amber-500{color:var(--color-amber-500)}.text-amber-700{color:var(--color-amber-700)}.text-black{color:var(--color-black)}.text-blue-100{color:var(--color-blue-100)}.text-blue-100\\/80{color:#dbeafecc}@supports (color:color-mix(in lab, red, red)){.text-blue-100\\/80{color:color-mix(in oklab, var(--color-blue-100) 80%, transparent)}}.text-blue-200{color:var(--color-blue-200)}.text-blue-400{color:var(--color-blue-400)}.text-blue-500{color:var(--color-blue-500)}.text-blue-600{color:var(--color-blue-600)}.text-blue-700{color:var(--color-blue-700)}.text-emerald-400{color:var(--color-emerald-400)}.text-emerald-500{color:var(--color-emerald-500)}.text-emerald-600{color:var(--color-emerald-600)}.text-emerald-700{color:var(--color-emerald-700)}.text-gray-400{color:var(--color-gray-400)}.text-gray-500{color:var(--color-gray-500)}.text-gray-600{color:var(--color-gray-600)}.text-gray-700{color:var(--color-gray-700)}.text-gray-800{color:var(--color-gray-800)}.text-green-400{color:var(--color-green-400)}.text-green-700{color:var(--color-green-700)}.text-indigo-600{color:var(--color-indigo-600)}.text-indigo-700{color:var(--color-indigo-700)}.text-pink-700{color:var(--color-pink-700)}.text-purple-700{color:var(--color-purple-700)}.text-red-400{color:var(--color-red-400)}.text-red-500{color:var(--color-red-500)}.text-red-600{color:var(--color-red-600)}.text-red-700{color:var(--color-red-700)}.text-rose-500{color:var(--color-rose-500)}.text-rose-600{color:var(--color-rose-600)}.text-rose-700{color:var(--color-rose-700)}.text-slate-300{color:var(--color-slate-300)}.text-slate-400{color:var(--color-slate-400)}.text-slate-500{color:var(--color-slate-500)}.text-slate-600{color:var(--color-slate-600)}.text-slate-700{color:var(--color-slate-700)}.text-slate-800{color:var(--color-slate-800)}.text-slate-900{color:var(--color-slate-900)}.text-teal-700{color:var(--color-teal-700)}.text-white{color:var(--color-white)}.text-white\\/80{color:#fffc}@supports (color:color-mix(in lab, red, red)){.text-white\\/80{color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.text-white\\/95{color:#fffffff2}@supports (color:color-mix(in lab, red, red)){.text-white\\/95{color:color-mix(in oklab, var(--color-white) 95%, transparent)}}.text-yellow-300{color:var(--color-yellow-300)}.capitalize{text-transform:capitalize}.lowercase{text-transform:lowercase}.normal-case{text-transform:none}.uppercase{text-transform:uppercase}.italic{font-style:italic}.not-italic{font-style:normal}.diagonal-fractions{--tw-numeric-fraction:diagonal-fractions;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.lining-nums{--tw-numeric-figure:lining-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.oldstyle-nums{--tw-numeric-figure:oldstyle-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.ordinal{--tw-ordinal:ordinal;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.proportional-nums{--tw-numeric-spacing:proportional-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.slashed-zero{--tw-slashed-zero:slashed-zero;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.stacked-fractions{--tw-numeric-fraction:stacked-fractions;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,) var(--tw-slashed-zero,) var(--tw-numeric-figure,) var(--tw-numeric-spacing,) var(--tw-numeric-fraction,)}.normal-nums{font-variant-numeric:normal}.line-through{text-decoration-line:line-through}.no-underline{text-decoration-line:none}.overline{text-decoration-line:overline}.underline{text-decoration-line:underline}.underline-offset-4{text-underline-offset:4px}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.subpixel-antialiased{-webkit-font-smoothing:auto;-moz-osx-font-smoothing:auto}.accent-\\[\\#0b2a7a\\]{accent-color:#0b2a7a}.accent-\\[\\#0066cc\\]{accent-color:#06c}.opacity-0{opacity:0}.opacity-30{opacity:.3}.opacity-40{opacity:.4}.opacity-50{opacity:.5}.opacity-80{opacity:.8}.opacity-100{opacity:1}.bg-blend-color{background-blend-mode:color}.shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_1px_2px_rgba\\(0\\,0\\,0\\,0\\.01\\)\\]{--tw-shadow:0 1px 2px var(--tw-shadow-color,#00000003);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_1px_2px_rgba\\(15\\,23\\,42\\,0\\.03\\)\\]{--tw-shadow:0 1px 2px var(--tw-shadow-color,#0f172a08);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_1px_3px_rgba\\(0\\,0\\,0\\,0\\.02\\)\\]{--tw-shadow:0 1px 3px var(--tw-shadow-color,#00000005);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_1px_3px_rgba\\(0\\,0\\,0\\,0\\.05\\)\\]{--tw-shadow:0 1px 3px var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_1px_4px_rgba\\(0\\,0\\,0\\,0\\.06\\)\\]{--tw-shadow:0 1px 4px var(--tw-shadow-color,#0000000f);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_2px_6px_rgba\\(0\\,0\\,0\\,0\\.08\\)\\]{--tw-shadow:0 2px 6px var(--tw-shadow-color,#00000014);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_2px_6px_rgba\\(0\\,70\\,187\\,0\\.2\\)\\]{--tw-shadow:0 2px 6px var(--tw-shadow-color,#0046bb33);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_2px_12px_rgba\\(0\\,0\\,0\\,0\\.01\\)\\]{--tw-shadow:0 2px 12px var(--tw-shadow-color,#00000003);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_20px_rgba\\(0\\,0\\,0\\,0\\.01\\)\\]{--tw-shadow:0 4px 20px var(--tw-shadow-color,#00000003);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_20px_rgba\\(0\\,0\\,0\\,0\\.02\\)\\]{--tw-shadow:0 4px 20px var(--tw-shadow-color,#00000005);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_24px_rgba\\(0\\,0\\,0\\,0\\.02\\)\\]{--tw-shadow:0 4px 24px var(--tw-shadow-color,#00000005);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_24px_rgba\\(0\\,0\\,0\\,0\\.08\\)\\]{--tw-shadow:0 4px 24px var(--tw-shadow-color,#00000014);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_4px_24px_rgba\\(0\\,0\\,0\\,0\\.12\\)\\]{--tw-shadow:0 4px 24px var(--tw-shadow-color,#0000001f);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_24px_rgba\\(22\\,43\\,102\\,0\\.14\\)\\]{--tw-shadow:0 8px 24px var(--tw-shadow-color,#162b6624);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_30px_rgba\\(15\\,23\\,42\\,0\\.04\\)\\]{--tw-shadow:0 8px 30px var(--tw-shadow-color,#0f172a0a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.12\\)\\]{--tw-shadow:0 8px 32px var(--tw-shadow-color,#0000001f);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_8px_32px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]{--tw-shadow:0 8px 32px var(--tw-shadow-color,#0000002e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_10px_40px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]{--tw-shadow:0 10px 40px var(--tw-shadow-color,#0000002e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[0_20px_60px_rgba\\(0\\,0\\,0\\,0\\.18\\)\\]{--tw-shadow:0 20px 60px var(--tw-shadow-color,#0000002e);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[4px_0_24px_rgba\\(0\\,0\\,0\\,0\\.15\\)\\]{--tw-shadow:4px 0 24px var(--tw-shadow-color,#00000026);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[inset_0_1px_2px_rgba\\(255\\,255\\,255\\,0\\.1\\)\\,0_4px_12px_rgba\\(0\\,0\\,0\\,0\\.1\\)\\]{--tw-shadow:inset 0 1px 2px var(--tw-shadow-color,#ffffff1a), 0 4px 12px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-xs{--tw-shadow:0 1px 2px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring,.ring-1{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-2{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.ring-4{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.inset-ring{--tw-inset-ring-shadow:inset 0 0 0 1px var(--tw-inset-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-\\[\\#0066cc\\]\\/20{--tw-shadow-color:#06c3}@supports (color:color-mix(in lab, red, red)){.shadow-\\[\\#0066cc\\]\\/20{--tw-shadow-color:color-mix(in oklab, oklab(52.1966% -.0433522 -.171701/.2) var(--tw-shadow-alpha), transparent)}}.ring-\\[\\#0066cc\\]{--tw-ring-color:#06c}.ring-white{--tw-ring-color:var(--color-white)}.outline-hidden{--tw-outline-style:none;outline-style:none}@media (forced-colors:active){.outline-hidden{outline-offset:2px;outline:2px solid #0000}}.outline{outline-style:var(--tw-outline-style);outline-width:1px}.blur{--tw-blur:blur(8px);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow{--tw-drop-shadow-size:drop-shadow(0 1px 2px var(--tw-drop-shadow-color,#0000001a)) drop-shadow(0 1px 1px var(--tw-drop-shadow-color,#0000000f));--tw-drop-shadow:drop-shadow(0 1px 2px #0000001a) drop-shadow(0 1px 1px #0000000f);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-lg{--tw-drop-shadow-size:drop-shadow(0 4px 4px var(--tw-drop-shadow-color,#00000026));--tw-drop-shadow:drop-shadow(var(--drop-shadow-lg));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.drop-shadow-xl{--tw-drop-shadow-size:drop-shadow(0 9px 7px var(--tw-drop-shadow-color,#0000001a));--tw-drop-shadow:drop-shadow(var(--drop-shadow-xl));filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.grayscale{--tw-grayscale:grayscale(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.invert{--tw-invert:invert(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.sepia{--tw-sepia:sepia(100%);filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur,.backdrop-blur-\\[8px\\]{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-\\[16px\\]{--tw-backdrop-blur:blur(16px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-\\[20px\\]{--tw-backdrop-blur:blur(20px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-xl{--tw-backdrop-blur:blur(var(--blur-xl));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-xs{--tw-backdrop-blur:blur(var(--blur-xs));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-grayscale{--tw-backdrop-grayscale:grayscale(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-invert{--tw-backdrop-invert:invert(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-saturate-\\[180\\%\\]{--tw-backdrop-saturate:saturate(180%);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-sepia{--tw-backdrop-sepia:sepia(100%);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-filter{-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-\\[color\\,box-shadow\\]{transition-property:color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.delay-75{transition-delay:75ms}.delay-150{transition-delay:.15s}.duration-75{--tw-duration:75ms;transition-duration:75ms}.duration-100{--tw-duration:.1s;transition-duration:.1s}.duration-200{--tw-duration:.2s;transition-duration:.2s}.duration-300{--tw-duration:.3s;transition-duration:.3s}.ease-in-out{--tw-ease:var(--ease-in-out);transition-timing-function:var(--ease-in-out)}.ease-out{--tw-ease:var(--ease-out);transition-timing-function:var(--ease-out)}.outline-none{--tw-outline-style:none;outline-style:none}.select-all{-webkit-user-select:all;user-select:all}.select-none{-webkit-user-select:none;user-select:none}.\\[--cell-radius\\:var\\(--radius-md\\)\\]{--cell-radius:var(--radius-md)}.\\[--cell-size\\:--spacing\\(7\\)\\]{--cell-size:calc(var(--spacing) * 7)}:where(.divide-x-reverse>:not(:last-child)){--tw-divide-x-reverse:1}.ring-inset{--tw-ring-inset:inset}@media (hover:hover){.group-hover\\:pointer-events-auto:is(:where(.group):hover *){pointer-events:auto}.group-hover\\:scale-100:is(:where(.group):hover *){--tw-scale-x:100%;--tw-scale-y:100%;--tw-scale-z:100%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:scale-105:is(:where(.group):hover *){--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:scale-110:is(:where(.group):hover *){--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:scale-115:is(:where(.group):hover *){--tw-scale-x:115%;--tw-scale-y:115%;--tw-scale-z:115%;scale:var(--tw-scale-x) var(--tw-scale-y)}.group-hover\\:rotate-12:is(:where(.group):hover *){rotate:12deg}.group-hover\\:border-white\\/20:is(:where(.group):hover *){border-color:#fff3}@supports (color:color-mix(in lab, red, red)){.group-hover\\:border-white\\/20:is(:where(.group):hover *){border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.group-hover\\:bg-\\[\\#162B66\\]:is(:where(.group):hover *){background-color:#162b66}.group-hover\\:text-white:is(:where(.group):hover *){color:var(--color-white)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}.group-hover\\:ring-2:is(:where(.group):hover *){--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-hover\\:ring-blue-400:is(:where(.group):hover *){--tw-ring-color:var(--color-blue-400)}.group-hover\\:ring-offset-2:is(:where(.group):hover *){--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)}.group-hover\\:ring-offset-\\[\\#001030\\]:is(:where(.group):hover *){--tw-ring-offset-color:#001030}}.group-has-data-\\[size\\=lg\\]\\/avatar-group\\:size-10:is(:where(.group\\/avatar-group):has([data-size=lg]) *){width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.group-has-data-\\[size\\=sm\\]\\/avatar-group\\:size-6:is(:where(.group\\/avatar-group):has([data-size=sm]) *){width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.group-data-\\[focused\\=true\\]\\/day\\:relative:is(:where(.group\\/day)[data-focused=true] *){position:relative}.group-data-\\[focused\\=true\\]\\/day\\:z-10:is(:where(.group\\/day)[data-focused=true] *){z-index:10}.group-data-\\[focused\\=true\\]\\/day\\:ring-\\[3px\\]:is(:where(.group\\/day)[data-focused=true] *){--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.group-data-\\[size\\=default\\]\\/avatar\\:size-2\\.5:is(:where(.group\\/avatar)[data-size=default] *){width:calc(var(--spacing) * 2.5);height:calc(var(--spacing) * 2.5)}.group-data-\\[size\\=lg\\]\\/avatar\\:size-3:is(:where(.group\\/avatar)[data-size=lg] *){width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.group-data-\\[size\\=sm\\]\\/avatar\\:size-2:is(:where(.group\\/avatar)[data-size=sm] *){width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.group-data-\\[size\\=sm\\]\\/avatar\\:text-xs:is(:where(.group\\/avatar)[data-size=sm] *){font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.group-data-\\[size\\=sm\\]\\/card\\:p-3:is(:where(.group\\/card)[data-size=sm] *){padding:calc(var(--spacing) * 3)}.group-data-\\[size\\=sm\\]\\/card\\:px-3:is(:where(.group\\/card)[data-size=sm] *){padding-inline:calc(var(--spacing) * 3)}.group-data-\\[size\\=sm\\]\\/card\\:text-sm:is(:where(.group\\/card)[data-size=sm] *){font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.placeholder\\:text-gray-400::placeholder{color:var(--color-gray-400)}.placeholder\\:text-slate-400::placeholder{color:var(--color-slate-400)}.after\\:absolute:after{content:var(--tw-content);position:absolute}.after\\:inset-0:after{content:var(--tw-content);inset:calc(var(--spacing) * 0)}.after\\:inset-y-0:after{content:var(--tw-content);inset-block:calc(var(--spacing) * 0)}.after\\:right-0:after{content:var(--tw-content);right:calc(var(--spacing) * 0)}.after\\:left-0:after{content:var(--tw-content);left:calc(var(--spacing) * 0)}.after\\:w-4:after{content:var(--tw-content);width:calc(var(--spacing) * 4)}.after\\:rounded-full:after{content:var(--tw-content);border-radius:3.40282e38px}.after\\:border:after{content:var(--tw-content);border-style:var(--tw-border-style);border-width:1px}.after\\:mix-blend-darken:after{content:var(--tw-content);mix-blend-mode:darken}.focus-within\\:border-blue-400:focus-within{border-color:var(--color-blue-400)}.focus-within\\:ring-4:focus-within{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-within\\:ring-blue-100\\/50:focus-within{--tw-ring-color:#dbeafe80}@supports (color:color-mix(in lab, red, red)){.focus-within\\:ring-blue-100\\/50:focus-within{--tw-ring-color:color-mix(in oklab, var(--color-blue-100) 50%, transparent)}}@media (hover:hover){.hover\\:translate-x-1:hover{--tw-translate-x:calc(var(--spacing) * 1);translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:-translate-y-0\\.5:hover{--tw-translate-y:calc(var(--spacing) * -.5);translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:-translate-y-\\[0\\.5px\\]:hover{--tw-translate-y:calc(.5px * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.hover\\:scale-105:hover{--tw-scale-x:105%;--tw-scale-y:105%;--tw-scale-z:105%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-110:hover{--tw-scale-x:110%;--tw-scale-y:110%;--tw-scale-z:110%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-125:hover{--tw-scale-x:125%;--tw-scale-y:125%;--tw-scale-z:125%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-130:hover{--tw-scale-x:130%;--tw-scale-y:130%;--tw-scale-z:130%;scale:var(--tw-scale-x) var(--tw-scale-y)}.hover\\:scale-\\[1\\.01\\]:hover{scale:1.01}.hover\\:scale-\\[1\\.02\\]:hover{scale:1.02}.hover\\:rotate-18:hover{rotate:18deg}.hover\\:border-\\[\\#0066cc\\]:hover{border-color:#06c}.hover\\:border-\\[\\#cccccc\\]:hover{border-color:#ccc}.hover\\:border-blue-200:hover{border-color:var(--color-blue-200)}.hover\\:border-blue-400:hover{border-color:var(--color-blue-400)}.hover\\:border-gray-100\\/50:hover{border-color:#f3f4f680}@supports (color:color-mix(in lab, red, red)){.hover\\:border-gray-100\\/50:hover{border-color:color-mix(in oklab, var(--color-gray-100) 50%, transparent)}}.hover\\:border-slate-300:hover{border-color:var(--color-slate-300)}.hover\\:border-slate-500:hover{border-color:var(--color-slate-500)}.hover\\:bg-\\[\\#0a318a\\]:hover{background-color:#0a318a}.hover\\:bg-\\[\\#0c2263\\]:hover{background-color:#0c2263}.hover\\:bg-\\[\\#001a4d\\]:hover{background-color:#001a4d}.hover\\:bg-\\[\\#001d57\\]:hover{background-color:#001d57}.hover\\:bg-\\[\\#1E3A8A\\]:hover{background-color:#1e3a8a}.hover\\:bg-\\[\\#0055b3\\]:hover{background-color:#0055b3}.hover\\:bg-\\[\\#0071e3\\]:hover{background-color:#0071e3}.hover\\:bg-\\[\\#0077ed\\]:hover{background-color:#0077ed}.hover\\:bg-\\[\\#081e59\\]:hover{background-color:#081e59}.hover\\:bg-\\[\\#09205e\\]:hover{background-color:#09205e}.hover\\:bg-\\[\\#86868b\\]:hover{background-color:#86868b}.hover\\:bg-\\[\\#152060\\]:hover{background-color:#152060}.hover\\:bg-\\[\\#F7F8FA\\]:hover{background-color:#f7f8fa}.hover\\:bg-\\[\\#e0e0e0\\]:hover{background-color:#e0e0e0}.hover\\:bg-\\[\\#eef2f7\\]:hover{background-color:#eef2f7}.hover\\:bg-\\[\\#f5f5f7\\]:hover{background-color:#f5f5f7}.hover\\:bg-\\[\\#ff3b30\\]\\/10:hover{background-color:oklab(65.4215% .203696 .111332/.1)}.hover\\:bg-\\[\\#ff3b30\\]\\/15:hover{background-color:oklab(65.4215% .203696 .111332/.15)}.hover\\:bg-\\[\\#ff3b30\\]\\/20:hover{background-color:oklab(65.4215% .203696 .111332/.2)}.hover\\:bg-\\[\\#ff453a\\]:hover{background-color:#ff453a}.hover\\:bg-blue-100\\/80:hover{background-color:#dbeafecc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-blue-100\\/80:hover{background-color:color-mix(in oklab, var(--color-blue-100) 80%, transparent)}}.hover\\:bg-gray-50:hover{background-color:var(--color-gray-50)}.hover\\:bg-gray-50\\/80:hover{background-color:#f9fafbcc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-gray-50\\/80:hover{background-color:color-mix(in oklab, var(--color-gray-50) 80%, transparent)}}.hover\\:bg-gray-100:hover{background-color:var(--color-gray-100)}.hover\\:bg-gray-100\\/80:hover{background-color:#f3f4f6cc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-gray-100\\/80:hover{background-color:color-mix(in oklab, var(--color-gray-100) 80%, transparent)}}.hover\\:bg-indigo-100:hover{background-color:var(--color-indigo-100)}.hover\\:bg-indigo-100\\/80:hover{background-color:#e0e7ffcc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-indigo-100\\/80:hover{background-color:color-mix(in oklab, var(--color-indigo-100) 80%, transparent)}}.hover\\:bg-red-50:hover{background-color:var(--color-red-50)}.hover\\:bg-red-100:hover{background-color:var(--color-red-100)}.hover\\:bg-red-600:hover{background-color:var(--color-red-600)}.hover\\:bg-rose-50:hover{background-color:var(--color-rose-50)}.hover\\:bg-rose-100:hover{background-color:var(--color-rose-100)}.hover\\:bg-rose-700:hover{background-color:var(--color-rose-700)}.hover\\:bg-slate-50:hover{background-color:var(--color-slate-50)}.hover\\:bg-slate-100:hover{background-color:var(--color-slate-100)}.hover\\:bg-slate-100\\/80:hover{background-color:#f1f5f9cc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-slate-100\\/80:hover{background-color:color-mix(in oklab, var(--color-slate-100) 80%, transparent)}}.hover\\:bg-slate-200:hover{background-color:var(--color-slate-200)}.hover\\:bg-white:hover{background-color:var(--color-white)}.hover\\:bg-white\\/10:hover{background-color:#ffffff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/10:hover{background-color:color-mix(in oklab, var(--color-white) 10%, transparent)}}.hover\\:bg-white\\/20:hover{background-color:#fff3}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/20:hover{background-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.hover\\:bg-white\\/80:hover{background-color:#fffc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/80:hover{background-color:color-mix(in oklab, var(--color-white) 80%, transparent)}}.hover\\:bg-white\\/98:hover{background-color:#fffffffa}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-white\\/98:hover{background-color:color-mix(in oklab, var(--color-white) 98%, transparent)}}.hover\\:from-\\[\\#001744\\]:hover{--tw-gradient-from:#001744;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:to-\\[\\#0a318a\\]:hover{--tw-gradient-to:#0a318a;--tw-gradient-stops:var(--tw-gradient-via-stops,var(--tw-gradient-position), var(--tw-gradient-from) var(--tw-gradient-from-position), var(--tw-gradient-to) var(--tw-gradient-to-position))}.hover\\:text-\\[\\#0f172a\\]:hover{color:#0f172a}.hover\\:text-\\[\\#1E3A8A\\]:hover{color:#1e3a8a}.hover\\:text-\\[\\#1d1d1f\\]:hover{color:#1d1d1f}.hover\\:text-\\[\\#ff3b30\\]:hover{color:#ff3b30}.hover\\:text-blue-600:hover{color:var(--color-blue-600)}.hover\\:text-gray-900:hover{color:var(--color-gray-900)}.hover\\:text-red-500:hover{color:var(--color-red-500)}.hover\\:text-red-600:hover{color:var(--color-red-600)}.hover\\:text-slate-600:hover{color:var(--color-slate-600)}.hover\\:text-slate-800:hover{color:var(--color-slate-800)}.hover\\:text-slate-900:hover{color:var(--color-slate-900)}.hover\\:text-white:hover{color:var(--color-white)}.hover\\:underline:hover{text-decoration-line:underline}.hover\\:shadow-\\[0_2px_8px_rgba\\(0\\,0\\,0\\,0\\.03\\)\\]:hover{--tw-shadow:0 2px 8px var(--tw-shadow-color,#00000008);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-\\[0_4px_12px_rgba\\(12\\,58\\,163\\,0\\.3\\)\\]:hover{--tw-shadow:0 4px 12px var(--tw-shadow-color,#0c3aa34d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-lg:hover{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-md:hover{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-sm:hover{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.hover\\:shadow-blue-500\\/10:hover{--tw-shadow-color:#3080ff1a}@supports (color:color-mix(in lab, red, red)){.hover\\:shadow-blue-500\\/10:hover{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-blue-500) 10%, transparent) var(--tw-shadow-alpha), transparent)}}.hover\\:shadow-blue-900\\/10:hover{--tw-shadow-color:#1c398e1a}@supports (color:color-mix(in lab, red, red)){.hover\\:shadow-blue-900\\/10:hover{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-blue-900) 10%, transparent) var(--tw-shadow-alpha), transparent)}}}.focus\\:border-\\[\\#1e2b72\\]:focus{border-color:#1e2b72}.focus\\:border-\\[\\#0066cc\\]:focus{border-color:#06c}.focus\\:border-\\[\\#162B66\\]:focus{border-color:#162b66}.focus\\:border-blue-400:focus{border-color:var(--color-blue-400)}.focus\\:bg-slate-100:focus{background-color:var(--color-slate-100)}.focus\\:bg-white:focus{background-color:var(--color-white)}.focus\\:text-slate-900:focus{color:var(--color-slate-900)}.focus\\:ring-1:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(1px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-3:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-4:focus{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(4px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus\\:ring-\\[\\#1e2b72\\]:focus{--tw-ring-color:#1e2b72}.focus\\:ring-\\[\\#1e2b72\\]\\/10:focus{--tw-ring-color:oklab(32.622% .000400201 -.122833/.1)}.focus\\:ring-\\[\\#162B66\\]\\/10:focus{--tw-ring-color:oklab(31.1143% -.00817789 -.10707/.1)}.focus\\:ring-\\[\\#162B66\\]\\/15:focus{--tw-ring-color:oklab(31.1143% -.00817789 -.10707/.15)}.focus\\:ring-\\[\\#162B66\\]\\/20:focus{--tw-ring-color:oklab(31.1143% -.00817789 -.10707/.2)}.focus\\:ring-blue-100:focus{--tw-ring-color:var(--color-blue-100)}.focus\\:ring-blue-100\\/50:focus{--tw-ring-color:#dbeafe80}@supports (color:color-mix(in lab, red, red)){.focus\\:ring-blue-100\\/50:focus{--tw-ring-color:color-mix(in oklab, var(--color-blue-100) 50%, transparent)}}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}:is(.not-data-\\[variant\\=destructive\\]\\:focus\\:\\*\\*\\:text-slate-900:not([data-variant=destructive]):focus *){color:var(--color-slate-900)}.focus-visible\\:border-blue-500:focus-visible{border-color:var(--color-blue-500)}.focus-visible\\:ring-0:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(0px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-3:focus-visible,.focus-visible\\:ring-\\[3px\\]:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.focus-visible\\:ring-blue-500\\/50:focus-visible{--tw-ring-color:#3080ff80}@supports (color:color-mix(in lab, red, red)){.focus-visible\\:ring-blue-500\\/50:focus-visible{--tw-ring-color:color-mix(in oklab, var(--color-blue-500) 50%, transparent)}}.focus-visible\\:ring-offset-0:focus-visible{--tw-ring-offset-width:0px;--tw-ring-offset-shadow:var(--tw-ring-inset,) 0 0 0 var(--tw-ring-offset-width) var(--tw-ring-offset-color)}.focus-visible\\:outline-1:focus-visible{outline-style:var(--tw-outline-style);outline-width:1px}.focus-visible\\:outline-2:focus-visible{outline-style:var(--tw-outline-style);outline-width:2px}.focus-visible\\:outline-offset-2:focus-visible{outline-offset:2px}.focus-visible\\:outline-\\[\\#162B66\\]:focus-visible{outline-color:#162b66}.focus-visible\\:outline-none:focus-visible{--tw-outline-style:none;outline-style:none}.active\\:translate-y-0:active{--tw-translate-y:calc(var(--spacing) * 0);translate:var(--tw-translate-x) var(--tw-translate-y)}.active\\:scale-90:active{--tw-scale-x:90%;--tw-scale-y:90%;--tw-scale-z:90%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-95:active{--tw-scale-x:95%;--tw-scale-y:95%;--tw-scale-z:95%;scale:var(--tw-scale-x) var(--tw-scale-y)}.active\\:scale-\\[0\\.99\\]:active{scale:.99}.active\\:cursor-grabbing:active{cursor:grabbing}.active\\:not-aria-\\[haspopup\\]\\:translate-y-px:active:not([aria-haspopup]){--tw-translate-y:1px;translate:var(--tw-translate-x) var(--tw-translate-y)}.disabled\\:pointer-events-none:disabled{pointer-events:none}.disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}.disabled\\:opacity-50:disabled{opacity:.5}.disabled\\:opacity-60:disabled{opacity:.6}:where([data-slot=button-group]) .in-data-\\[slot\\=button-group\\]\\:rounded-lg{border-radius:var(--radius-lg)}:where([data-slot=card-content]) .in-data-\\[slot\\=card-content\\]\\:bg-transparent,:where([data-slot=popover-content]) .in-data-\\[slot\\=popover-content\\]\\:bg-transparent{background-color:#0000}.has-data-\\[icon\\=inline-end\\]\\:pr-1\\.5:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 1.5)}.has-data-\\[icon\\=inline-end\\]\\:pr-2:has([data-icon=inline-end]){padding-right:calc(var(--spacing) * 2)}.has-data-\\[icon\\=inline-start\\]\\:pl-1\\.5:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 1.5)}.has-data-\\[icon\\=inline-start\\]\\:pl-2:has([data-icon=inline-start]){padding-left:calc(var(--spacing) * 2)}.has-data-\\[slot\\=card-action\\]\\:grid-cols-\\[1fr_auto\\]:has([data-slot=card-action]){grid-template-columns:1fr auto}.has-data-\\[slot\\=card-description\\]\\:grid-rows-\\[auto_auto\\]:has([data-slot=card-description]){grid-template-rows:auto auto}.has-data-\\[slot\\=card-footer\\]\\:pb-0:has([data-slot=card-footer]){padding-bottom:calc(var(--spacing) * 0)}.has-\\[\\>img\\:first-child\\]\\:pt-0:has(>img:first-child){padding-top:calc(var(--spacing) * 0)}.aria-disabled\\:opacity-50[aria-disabled=true]{opacity:.5}.aria-invalid\\:border-red-500[aria-invalid=true]{border-color:var(--color-red-500)}.aria-invalid\\:ring-3[aria-invalid=true]{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(3px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.aria-invalid\\:ring-red-500\\/20[aria-invalid=true]{--tw-ring-color:#fb2c3633}@supports (color:color-mix(in lab, red, red)){.aria-invalid\\:ring-red-500\\/20[aria-invalid=true]{--tw-ring-color:color-mix(in oklab, var(--color-red-500) 20%, transparent)}}.data-disabled\\:pointer-events-none[data-disabled]{pointer-events:none}.data-disabled\\:opacity-50[data-disabled]{opacity:.5}.data-horizontal\\:h-2\\.5[data-horizontal]{height:calc(var(--spacing) * 2.5)}.data-horizontal\\:h-px[data-horizontal]{height:1px}.data-horizontal\\:w-full[data-horizontal]{width:100%}.data-horizontal\\:flex-col[data-horizontal]{flex-direction:column}.data-horizontal\\:border-t[data-horizontal]{border-top-style:var(--tw-border-style);border-top-width:1px}.data-horizontal\\:border-t-transparent[data-horizontal]{border-top-color:#0000}.data-inset\\:pl-7[data-inset]{padding-left:calc(var(--spacing) * 7)}.data-placeholder\\:text-slate-500[data-placeholder]{color:var(--color-slate-500)}.data-vertical\\:h-full[data-vertical]{height:100%}.data-vertical\\:w-2\\.5[data-vertical]{width:calc(var(--spacing) * 2.5)}.data-vertical\\:w-px[data-vertical]{width:1px}.data-vertical\\:self-stretch[data-vertical]{align-self:stretch}.data-vertical\\:border-l[data-vertical]{border-left-style:var(--tw-border-style);border-left-width:1px}.data-vertical\\:border-l-transparent[data-vertical]{border-left-color:#0000}.data-\\[align-trigger\\=true\\]\\:animate-none[data-align-trigger=true]{animation:none}.data-\\[position\\=popper\\]\\:h-\\(--radix-select-trigger-height\\)[data-position=popper]{height:var(--radix-select-trigger-height)}.data-\\[position\\=popper\\]\\:w-full[data-position=popper]{width:100%}.data-\\[position\\=popper\\]\\:min-w-\\(--radix-select-trigger-width\\)[data-position=popper]{min-width:var(--radix-select-trigger-width)}.data-\\[range-end\\=true\\]\\:rounded-\\(--cell-radius\\)[data-range-end=true]{border-radius:var(--cell-radius)}.data-\\[range-end\\=true\\]\\:rounded-r-\\(--cell-radius\\)[data-range-end=true]{border-top-right-radius:var(--cell-radius);border-bottom-right-radius:var(--cell-radius)}.data-\\[range-middle\\=true\\]\\:rounded-none[data-range-middle=true]{border-radius:0}.data-\\[range-start\\=true\\]\\:rounded-\\(--cell-radius\\)[data-range-start=true]{border-radius:var(--cell-radius)}.data-\\[range-start\\=true\\]\\:rounded-l-\\(--cell-radius\\)[data-range-start=true]{border-top-left-radius:var(--cell-radius);border-bottom-left-radius:var(--cell-radius)}.data-\\[selected\\=true\\]\\:rounded-none[data-selected=true]{border-radius:0}.data-\\[side\\=bottom\\]\\:translate-y-1[data-side=bottom]{--tw-translate-y:calc(var(--spacing) * 1);translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=left\\]\\:-translate-x-1[data-side=left]{--tw-translate-x:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=right\\]\\:translate-x-1[data-side=right]{--tw-translate-x:calc(var(--spacing) * 1);translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[side\\=top\\]\\:-translate-y-1[data-side=top]{--tw-translate-y:calc(var(--spacing) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.data-\\[size\\=default\\]\\:h-8[data-size=default]{height:calc(var(--spacing) * 8)}.data-\\[size\\=lg\\]\\:size-10[data-size=lg]{width:calc(var(--spacing) * 10);height:calc(var(--spacing) * 10)}.data-\\[size\\=sm\\]\\:size-6[data-size=sm]{width:calc(var(--spacing) * 6);height:calc(var(--spacing) * 6)}.data-\\[size\\=sm\\]\\:h-7[data-size=sm]{height:calc(var(--spacing) * 7)}.data-\\[size\\=sm\\]\\:gap-3[data-size=sm]{gap:calc(var(--spacing) * 3)}.data-\\[size\\=sm\\]\\:rounded-\\[min\\(var\\(--radius-md\\)\\,10px\\)\\][data-size=sm]{border-radius:min(var(--radius-md), 10px)}.data-\\[size\\=sm\\]\\:py-3[data-size=sm]{padding-block:calc(var(--spacing) * 3)}.data-\\[size\\=sm\\]\\:has-data-\\[slot\\=card-footer\\]\\:pb-0[data-size=sm]:has([data-slot=card-footer]){padding-bottom:calc(var(--spacing) * 0)}:is(.\\*\\:data-\\[slot\\=avatar\\]\\:ring-2>*)[data-slot=avatar]{--tw-ring-shadow:var(--tw-ring-inset,) 0 0 0 calc(2px + var(--tw-ring-offset-width)) var(--tw-ring-color,currentcolor);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}:is(.\\*\\:data-\\[slot\\=select-value\\]\\:line-clamp-1>*)[data-slot=select-value]{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}:is(.\\*\\:data-\\[slot\\=select-value\\]\\:flex>*)[data-slot=select-value]{display:flex}:is(.\\*\\:data-\\[slot\\=select-value\\]\\:items-center>*)[data-slot=select-value]{align-items:center}:is(.\\*\\:data-\\[slot\\=select-value\\]\\:gap-1\\.5>*)[data-slot=select-value]{gap:calc(var(--spacing) * 1.5)}.data-\\[state\\=closed\\]\\:overflow-hidden[data-state=closed]{overflow:hidden}@media (width>=40rem){.sm\\:relative{position:relative}.sm\\:inset-auto{inset:auto}.sm\\:top-4{top:calc(var(--spacing) * 4)}.sm\\:right-5{right:calc(var(--spacing) * 5)}.sm\\:left-5{left:calc(var(--spacing) * 5)}.sm\\:z-auto{z-index:auto}.sm\\:mx-auto{margin-inline:auto}.sm\\:block{display:block}.sm\\:flex{display:flex}.sm\\:hidden{display:none}.sm\\:inline{display:inline}.sm\\:h-11{height:calc(var(--spacing) * 11)}.sm\\:w-11{width:calc(var(--spacing) * 11)}.sm\\:w-\\[20\\%\\]{width:20%}.sm\\:w-\\[150px\\]{width:150px}.sm\\:w-\\[190px\\]{width:190px}.sm\\:w-full{width:100%}.sm\\:max-w-\\[160px\\]{max-width:160px}.sm\\:max-w-\\[220px\\]{max-width:220px}.sm\\:max-w-\\[420px\\]{max-width:420px}.sm\\:max-w-\\[440px\\]{max-width:440px}.sm\\:max-w-lg{max-width:var(--container-lg)}.sm\\:max-w-md{max-width:var(--container-md)}.sm\\:max-w-xs{max-width:var(--container-xs)}.sm\\:min-w-\\[300px\\]{min-width:300px}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:items-center{align-items:center}.sm\\:justify-end{justify-content:flex-end}.sm\\:gap-3{gap:calc(var(--spacing) * 3)}.sm\\:gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.sm\\:self-auto{align-self:auto}.sm\\:rounded-\\[20px\\]{border-radius:20px}.sm\\:p-3{padding:calc(var(--spacing) * 3)}.sm\\:p-4{padding:calc(var(--spacing) * 4)}.sm\\:p-5{padding:calc(var(--spacing) * 5)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:p-7{padding:calc(var(--spacing) * 7)}.sm\\:px-5{padding-inline:calc(var(--spacing) * 5)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:px-8{padding-inline:calc(var(--spacing) * 8)}.sm\\:py-4{padding-block:calc(var(--spacing) * 4)}.sm\\:py-8{padding-block:calc(var(--spacing) * 8)}.sm\\:py-10{padding-block:calc(var(--spacing) * 10)}.sm\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.sm\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.sm\\:text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}}@media (width>=48rem){.md\\:relative{position:relative}.md\\:block{display:block}.md\\:flex{display:flex}.md\\:hidden{display:none}.md\\:inline{display:inline}.md\\:aspect-video{aspect-ratio:var(--aspect-video)}.md\\:h-13{height:calc(var(--spacing) * 13)}.md\\:h-auto{height:auto}.md\\:h-full{height:100%}.md\\:w-13{width:calc(var(--spacing) * 13)}.md\\:w-56{width:calc(var(--spacing) * 56)}.md\\:w-80{width:calc(var(--spacing) * 80)}.md\\:w-full{width:100%}.md\\:max-w-\\[130px\\]{max-width:130px}.md\\:max-w-none{max-width:none}.md\\:flex-col{flex-direction:column}.md\\:flex-row{flex-direction:row}.md\\:overflow-y-auto{overflow-y:auto}.md\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.md\\:border-l{border-left-style:var(--tw-border-style);border-left-width:1px}.md\\:px-3{padding-inline:calc(var(--spacing) * 3)}.md\\:text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.md\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.md\\:shadow-none{--tw-shadow:0 0 #0000;box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}}@media (width>=64rem){.lg\\:w-36{width:calc(var(--spacing) * 36)}.lg\\:w-64{width:calc(var(--spacing) * 64)}.lg\\:w-88{width:calc(var(--spacing) * 88)}.lg\\:flex-none{flex:none}.lg\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.lg\\:flex-row{flex-direction:row}.lg\\:gap-10{gap:calc(var(--spacing) * 10)}.lg\\:px-8{padding-inline:calc(var(--spacing) * 8)}}@media (width>=80rem){.xl\\:flex{display:flex}.xl\\:inline{display:inline}.xl\\:h-full{height:100%}.xl\\:w-72{width:calc(var(--spacing) * 72)}.xl\\:w-96{width:calc(var(--spacing) * 96)}.xl\\:w-\\[324px\\]{width:324px}.xl\\:w-\\[400px\\]{width:400px}.xl\\:max-w-\\[324px\\]{max-width:324px}.xl\\:max-w-\\[400px\\]{max-width:400px}.xl\\:shrink{flex-shrink:1}.xl\\:flex-row{flex-direction:row}.xl\\:overflow-hidden{overflow:hidden}.xl\\:overflow-y-auto{overflow-y:auto}.xl\\:border-t-0{border-top-style:var(--tw-border-style);border-top-width:0}.xl\\:border-l{border-left-style:var(--tw-border-style);border-left-width:1px}}@media (prefers-color-scheme:dark){.dark\\:border-slate-800{border-color:var(--color-slate-800)}.dark\\:bg-slate-900\\/30{background-color:#0f172b4d}@supports (color:color-mix(in lab, red, red)){.dark\\:bg-slate-900\\/30{background-color:color-mix(in oklab, var(--color-slate-900) 30%, transparent)}}.dark\\:bg-slate-950{background-color:var(--color-slate-950)}.dark\\:text-slate-50{color:var(--color-slate-50)}.dark\\:after\\:mix-blend-lighten:after{content:var(--tw-content);mix-blend-mode:lighten}@media (hover:hover){.dark\\:hover\\:bg-slate-900\\/50:hover{background-color:#0f172b80}@supports (color:color-mix(in lab, red, red)){.dark\\:hover\\:bg-slate-900\\/50:hover{background-color:color-mix(in oklab, var(--color-slate-900) 50%, transparent)}}}.dark\\:focus\\:bg-slate-800:focus{background-color:var(--color-slate-800)}.dark\\:focus\\:text-slate-50:focus{color:var(--color-slate-50)}.dark\\:aria-invalid\\:border-red-500\\/50[aria-invalid=true]{border-color:#fb2c3680}@supports (color:color-mix(in lab, red, red)){.dark\\:aria-invalid\\:border-red-500\\/50[aria-invalid=true]{border-color:color-mix(in oklab, var(--color-red-500) 50%, transparent)}}.dark\\:aria-invalid\\:ring-red-500\\/40[aria-invalid=true]{--tw-ring-color:#fb2c3666}@supports (color:color-mix(in lab, red, red)){.dark\\:aria-invalid\\:ring-red-500\\/40[aria-invalid=true]{--tw-ring-color:color-mix(in oklab, var(--color-red-500) 40%, transparent)}}}.\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}.\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3 svg:not([class*=size-]){width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-3\\.5 svg:not([class*=size-]){width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.\\[\\&\\:first-child\\[data-selected\\=true\\]_button\\]\\:rounded-l-\\(--cell-radius\\):first-child[data-selected=true] button{border-top-left-radius:var(--cell-radius);border-bottom-left-radius:var(--cell-radius)}.\\[\\.border-b\\]\\:pb-4.border-b{padding-bottom:calc(var(--spacing) * 4)}.group-data-\\[size\\=sm\\]\\/card\\:\\[\\.border-b\\]\\:pb-3:is(:where(.group\\/card)[data-size=sm] *).border-b{padding-bottom:calc(var(--spacing) * 3)}:is(.rtl\\:\\*\\*\\:\\[\\.rdp-button\\\\_next\\>svg\\]\\:rotate-180:where(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)),[dir=rtl],[dir=rtl] *) *):is(.rdp-button_next>svg),:is(.rtl\\:\\*\\*\\:\\[\\.rdp-button\\\\_previous\\>svg\\]\\:rotate-180:where(:is(:lang(ae),:lang(ar),:lang(arc),:lang(bcc),:lang(bqi),:lang(ckb),:lang(dv),:lang(fa),:lang(glk),:lang(he),:lang(ku),:lang(mzn),:lang(nqo),:lang(pnb),:lang(ps),:lang(sd),:lang(ug),:lang(ur),:lang(yi)),[dir=rtl],[dir=rtl] *) *):is(.rdp-button_previous>svg){rotate:180deg}:is(.\\*\\:\\[a\\]\\:underline>*):is(a){text-decoration-line:underline}:is(.\\*\\:\\[a\\]\\:underline-offset-3>*):is(a){text-underline-offset:3px}:is(.\\*\\:\\[img\\:first-child\\]\\:rounded-t-xl>*):is(img:first-child){border-top-left-radius:var(--radius-xl);border-top-right-radius:var(--radius-xl)}:is(.\\*\\:\\[img\\:last-child\\]\\:rounded-b-xl>*):is(img:last-child){border-bottom-right-radius:var(--radius-xl);border-bottom-left-radius:var(--radius-xl)}:is(.\\*\\:\\[span\\]\\:last\\:flex>*):is(span):last-child{display:flex}:is(.\\*\\:\\[span\\]\\:last\\:items-center>*):is(span):last-child{align-items:center}:is(.\\*\\:\\[span\\]\\:last\\:gap-2>*):is(span):last-child{gap:calc(var(--spacing) * 2)}.\\[\\&\\:last-child\\[data-selected\\=true\\]_button\\]\\:rounded-r-\\(--cell-radius\\):last-child[data-selected=true] button{border-top-right-radius:var(--cell-radius);border-bottom-right-radius:var(--cell-radius)}.\\[\\&\\:nth-child\\(2\\)\\[data-selected\\=true\\]_button\\]\\:rounded-l-\\(--cell-radius\\):nth-child(2)[data-selected=true] button{border-top-left-radius:var(--cell-radius);border-bottom-left-radius:var(--cell-radius)}.\\[\\&\\>button\\]\\:top-6>button{top:calc(var(--spacing) * 6)}.\\[\\&\\>button\\]\\:right-6>button{right:calc(var(--spacing) * 6)}.\\[\\&\\>button\\]\\:h-\\[24px\\]>button{height:24px}.\\[\\&\\>button\\]\\:w-\\[24px\\]>button{width:24px}.\\[\\&\\>button\\]\\:border>button{border-style:var(--tw-border-style);border-width:1px}.\\[\\&\\>button\\]\\:border-gray-400>button{border-color:var(--color-gray-400)}.\\[\\&\\>button\\]\\:text-gray-700>button{color:var(--color-gray-700)}.\\[\\&\\>span\\]\\:text-xs>span{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.\\[\\&\\>span\\]\\:opacity-70>span{opacity:.7}.\\[\\&\\>svg\\]\\:pointer-events-none>svg{pointer-events:none}.\\[\\&\\>svg\\]\\:size-3\\!>svg{width:calc(var(--spacing) * 3)!important;height:calc(var(--spacing) * 3)!important}.\\[\\&\\>svg\\]\\:size-3\\.5>svg{width:calc(var(--spacing) * 3.5);height:calc(var(--spacing) * 3.5)}.\\[\\&\\>svg\\]\\:size-4>svg{width:calc(var(--spacing) * 4);height:calc(var(--spacing) * 4)}.group-has-data-\\[size\\=lg\\]\\/avatar-group\\:\\[\\&\\>svg\\]\\:size-5:is(:where(.group\\/avatar-group):has([data-size=lg]) *)>svg{width:calc(var(--spacing) * 5);height:calc(var(--spacing) * 5)}.group-has-data-\\[size\\=sm\\]\\/avatar-group\\:\\[\\&\\>svg\\]\\:size-3:is(:where(.group\\/avatar-group):has([data-size=sm]) *)>svg{width:calc(var(--spacing) * 3);height:calc(var(--spacing) * 3)}.group-data-\\[size\\=default\\]\\/avatar\\:\\[\\&\\>svg\\]\\:size-2:is(:where(.group\\/avatar)[data-size=default] *)>svg,.group-data-\\[size\\=lg\\]\\/avatar\\:\\[\\&\\>svg\\]\\:size-2:is(:where(.group\\/avatar)[data-size=lg] *)>svg{width:calc(var(--spacing) * 2);height:calc(var(--spacing) * 2)}.group-data-\\[size\\=sm\\]\\/avatar\\:\\[\\&\\>svg\\]\\:hidden:is(:where(.group\\/avatar)[data-size=sm] *)>svg{display:none}}:root{--bg-canvas:#f7f8fa;--bg-surface:#fff;--ink-primary:#0f172a;--ink-muted:#64748b;--accent-primary:#162b66;--accent-hover:#1e3a8a;--border-subtle:#0f172a14}html,body{background-color:var(--bg-canvas);width:100%;height:100%;color:var(--ink-primary);margin:0;padding:0}body{letter-spacing:-.011em;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;font-family:Geist Variable,-apple-system,BlinkMacSystemFont,Segoe UI,system-ui,sans-serif}.no-select{-webkit-user-select:none;user-select:none}::selection{color:#1e2b72!important;background-color:#e0e7ff!important}::-webkit-scrollbar{width:6px;height:6px}::-webkit-scrollbar-track{background:0 0}::-webkit-scrollbar-thumb{background:#00000026;border-radius:9999px}::-webkit-scrollbar-thumb:hover{background:#0000004d}.dark-scroll::-webkit-scrollbar-thumb{background:#ffffff26}.dark-scroll::-webkit-scrollbar-thumb:hover{background:#ffffff4d}@keyframes pulse-red{0%,to{opacity:1;filter:drop-shadow(0 0 2px #ef4444b3);transform:scale(1)}50%{opacity:.4;filter:drop-shadow(0 0 #ef444400);transform:scale(.9)}}@keyframes bounce-subtle{0%,to{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes slide-up{0%{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}@keyframes slide-right{0%{opacity:0;transform:translate(-8px)}to{opacity:1;transform:translate(0)}}@keyframes scale-in{0%{opacity:0;transform:scale(.97)}to{opacity:1;transform:scale(1)}}.animate-pulse-red{animation:2s ease-in-out infinite pulse-red}.animate-bounce-subtle{animation:2.5s ease-in-out infinite bounce-subtle}.animate-slide-up{animation:.35s cubic-bezier(.16,1,.3,1) forwards slide-up}.animate-slide-right{animation:.3s cubic-bezier(.16,1,.3,1) forwards slide-right}.animate-scale-in{animation:.25s cubic-bezier(.16,1,.3,1) forwards scale-in}@keyframes emoji-float-down{0%{opacity:1;transform:translateY(0)rotate(-15deg)}80%{opacity:1}to{opacity:0;transform:translateY(120vh)rotate(15deg)}}.animate-emoji-float{animation:2.5s linear forwards emoji-float-down}@keyframes emoji-heart-float{0%{opacity:1;transform:translateY(-110vh)scale(.8)}50%{transform:translateY(-50vh)scale(1.3)}to{opacity:0;transform:translateY(10vh)scale(1)}}.animate-heart-float{animation:linear forwards emoji-heart-float}@keyframes emoji-laugh-left{0%{opacity:1;transform:translate(-30vw,10vh)rotate(-30deg)scale(.5)}to{opacity:0;transform:translate(30vw,-120vh)rotate(30deg)scale(1.5)}}.animate-laugh-left{animation:ease-out forwards emoji-laugh-left}@keyframes emoji-laugh-right{0%{opacity:1;transform:translate(30vw,10vh)rotate(30deg)scale(.5)}to{opacity:0;transform:translate(-30vw,-120vh)rotate(-30deg)scale(1.5)}}.animate-laugh-right{animation:ease-out forwards emoji-laugh-right}@keyframes emoji-party-explode{0%{opacity:1;transform:translateY(10vh)scale(.1)}70%{opacity:1}to{transform:translateY(var(--party-y)) translateX(var(--party-x)) rotate(var(--party-rot));opacity:0}}.animate-party-explode{animation:cubic-bezier(.25,1,.5,1) forwards emoji-party-explode}@keyframes emoji-sway{0%{opacity:1;transform:translateY(10vh)translate(0)}30%{transform:translateY(-40vh)translate(3vw)rotate(10deg)}60%{transform:translateY(-80vh)translate(-3vw)rotate(-10deg)}to{opacity:0;transform:translateY(-120vh)translate(0)}}.animate-emoji-sway{animation:linear forwards emoji-sway}@keyframes handRaiseIn{0%{opacity:0;transform:translateY(20px)scale(.85)}60%{transform:translateY(-4px)scale(1.04)}to{opacity:1;transform:translateY(0)scale(1)}}@keyframes waveHand{0%{transform:rotate(0)}25%{transform:rotate(-15deg)}75%{transform:rotate(15deg)}to{transform:rotate(0)}}.animate-hand-raise-ghost{animation:.4s cubic-bezier(.34,1.56,.64,1) both handRaiseIn}.animate-hand-wave{animation:.6s ease-in-out .2s 2 alternate waveHand;display:inline-block}@keyframes slide-in-right{0%{opacity:0;transform:translate(20px)}to{opacity:1;transform:translate(0)}}.animate-slide-in-right{animation:.3s cubic-bezier(.16,1,.3,1) forwards slide-in-right}.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{-ms-overflow-style:none;scrollbar-width:none}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-scale-x{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-y{syntax:\"*\";inherits:false;initial-value:1}@property --tw-scale-z{syntax:\"*\";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:\"*\";inherits:false}@property --tw-rotate-y{syntax:\"*\";inherits:false}@property --tw-rotate-z{syntax:\"*\";inherits:false}@property --tw-skew-x{syntax:\"*\";inherits:false}@property --tw-skew-y{syntax:\"*\";inherits:false}@property --tw-pan-x{syntax:\"*\";inherits:false}@property --tw-pan-y{syntax:\"*\";inherits:false}@property --tw-pinch-zoom{syntax:\"*\";inherits:false}@property --tw-space-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-space-x-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-divide-x-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-divide-y-reverse{syntax:\"*\";inherits:false;initial-value:0}@property --tw-gradient-position{syntax:\"*\";inherits:false}@property --tw-gradient-from{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:\"<color>\";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:\"*\";inherits:false}@property --tw-gradient-via-stops{syntax:\"*\";inherits:false}@property --tw-gradient-from-position{syntax:\"<length-percentage>\";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:\"<length-percentage>\";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:\"<length-percentage>\";inherits:false;initial-value:100%}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-ordinal{syntax:\"*\";inherits:false}@property --tw-slashed-zero{syntax:\"*\";inherits:false}@property --tw-numeric-figure{syntax:\"*\";inherits:false}@property --tw-numeric-spacing{syntax:\"*\";inherits:false}@property --tw-numeric-fraction{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@property --tw-ease{syntax:\"*\";inherits:false}@property --tw-content{syntax:\"*\";inherits:false;initial-value:\"\"}@keyframes spin{to{transform:rotate(360deg)}}@keyframes ping{75%,to{opacity:0;transform:scale(2)}}@keyframes pulse{50%{opacity:.5}}", ih = ":host{all:initial;color:#f3f5f8;-webkit-font-smoothing:antialiased;font-family:Geist Variable,Geist,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}*,:before,:after{box-sizing:border-box}.huddle-backdrop{z-index:2147483640;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);background:#080a0ec7;justify-content:center;align-items:center;padding:16px;display:flex;position:fixed;inset:0}.huddle-shell{color:#f3f5f8;background:#0c0e12;border:1px solid #232a38;border-radius:14px;flex-direction:column;width:100%;animation:.16s cubic-bezier(.16,1,.3,1) huddleReveal;display:flex;overflow:hidden}.huddle-shell--modal{max-width:800px}.huddle-shell--stage{max-width:1120px;height:min(86vh,720px)}.huddle-shell--inline{width:100%;height:100%;min-height:520px}@keyframes huddleReveal{0%{opacity:0;transform:scale(.98)}to{opacity:1;transform:scale(1)}}@media (prefers-reduced-motion:reduce){.huddle-shell{animation:none}}.huddle-header{background:#0c0e12;border-bottom:1px solid #232a38;justify-content:space-between;align-items:center;padding:14px 18px;display:flex}.huddle-title{letter-spacing:-.02em;margin:0;font-size:15px;font-weight:600}.huddle-meta{color:#94a3b8;font-variant-numeric:tabular-nums;font-size:12px}.huddle-close{color:#f3f5f8;cursor:pointer;background:0 0;border:1px solid #232a38;border-radius:8px;place-items:center;width:30px;height:30px;font-size:14px;display:grid}.huddle-close:hover{background:#151922}.huddle-lobby{grid-template-columns:1.4fr 1fr;gap:20px;padding:20px;display:grid}@media (width<=680px){.huddle-lobby{grid-template-columns:1fr}}.huddle-preview{aspect-ratio:16/10;background:#151922;border:1px solid #232a38;border-radius:10px;justify-content:center;align-items:center;display:flex;position:relative;overflow:hidden}.huddle-preview video{object-fit:cover;width:100%;height:100%;transform:scaleX(-1)}.huddle-preview-controls{background:#151922eb;border:1px solid #232a38;border-radius:999px;gap:8px;padding:6px;display:flex;position:absolute;bottom:12px;left:50%;transform:translate(-50%)}.huddle-controls-col{flex-direction:column;justify-content:space-between;gap:16px;display:flex}.huddle-field-label{color:#94a3b8;margin-bottom:6px;font-size:12px;display:block}.huddle-select{color:#f3f5f8;background:#151922;border:1px solid #232a38;border-radius:8px;width:100%;padding:9px 10px;font-size:13px}.huddle-btn{color:#f3f5f8;cursor:pointer;background:#151922;border:1px solid #232a38;border-radius:999px;padding:8px 14px;font-size:13px;font-weight:500}.huddle-btn:hover{border-color:#384256}.huddle-btn--primary{color:#0c0e12;background:#2dd4bf;border-color:#2dd4bf;border-radius:10px;width:100%;padding:11px 16px;font-weight:600}.huddle-btn--primary:disabled{opacity:.55;cursor:not-allowed}.huddle-btn--danger{color:#f3f5f8;background:#ef4444;border-color:#ef4444}.huddle-btn--active{color:#2dd4bf;border-color:#2dd4bf}.huddle-stage{flex:1;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));align-content:center;gap:8px;padding:12px;display:grid;position:relative;overflow-y:auto}.huddle-tile{aspect-ratio:16/9;background:#151922;border:1px solid #232a38;border-radius:10px;justify-content:center;align-items:center;display:flex;position:relative;overflow:hidden}.huddle-tile--speaking{border-color:#2dd4bf;box-shadow:0 0 0 1px #2dd4bf}.huddle-tile video{object-fit:cover;width:100%;height:100%}.huddle-tile-name{background:#0c0e12c7;border-radius:6px;padding:3px 8px;font-size:12px;position:absolute;bottom:8px;left:10px}.huddle-dock-wrap{justify-content:center;padding:10px 16px 14px;display:flex}.huddle-dock{background:#151922eb;border:1px solid #232a38;border-radius:999px;align-items:center;gap:8px;padding:7px 10px;display:flex}.huddle-error{color:#fca5a5;background:#ef44441f;border:1px solid #ef444466;border-radius:8px;padding:10px 12px;font-size:13px;line-height:1.45}.huddle-schedule{flex-direction:column;gap:14px;padding:20px;display:flex}.huddle-schedule-grid{grid-template-columns:1fr 1fr;gap:12px;display:grid}@media (width<=600px){.huddle-schedule-grid{grid-template-columns:1fr}}.huddle-input,.huddle-textarea{color:#f3f5f8;background:#151922;border:1px solid #232a38;border-radius:8px;outline:none;width:100%;padding:9px 11px;font-family:inherit;font-size:13px}.huddle-input:focus,.huddle-textarea:focus{border-color:#2dd4bf}.huddle-textarea{resize:vertical;min-height:70px}.huddle-success-box{background:#2dd4bf14;border:1px solid #2dd4bf59;border-radius:10px;flex-direction:column;gap:10px;padding:16px;display:flex}.huddle-code-pill{color:#2dd4bf;background:#0c0e12;border:1px solid #232a38;border-radius:8px;padding:8px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:14px;font-weight:600;display:inline-block}.huddle-schedule-actions{justify-content:flex-end;gap:10px;margin-top:4px;display:flex}";
//#endregion
//#region src/sdk/index.jsx
function ah(e, { fullHeight: t = !1 } = {}) {
	let n = document.createElement("div");
	n.setAttribute("data-huddle-sdk", "true"), t && (n.style.width = "100%", n.style.height = "100%", n.style.display = "block"), e.appendChild(n);
	let r = n.attachShadow({ mode: "open" }), i = document.createElement("style");
	i.textContent = `${rh}\n${ih}`, r.appendChild(i);
	let a = document.createElement("div");
	return t && (a.style.width = "100%", a.style.height = "100%"), r.appendChild(a), {
		host: n,
		root: (0, Ie.createRoot)(a)
	};
}
function oh(e) {
	try {
		let t = String(e || "").split(".");
		if (t.length !== 3) return null;
		let n = t[1].replace(/-/g, "+").replace(/_/g, "/"), r = n + "=".repeat((4 - n.length % 4) % 4), i = JSON.parse(atob(r));
		return typeof i.exp == "number" ? i.exp * 1e3 : null;
	} catch {
		return null;
	}
}
function sh(e = {}) {
	let { publicKey: t, sessionToken: r, apiBaseUrl: i = "", wsUrl: a = "", livekitUrl: o = "", meetingCode: s = "", refreshSessionToken: c, onEvent: l } = e;
	if (!t || !t.startsWith("pk_")) throw Error("Huddle requires a valid publicKey starting with 'pk_'.");
	let u = r || "", d = null, f = null, p = null, m = () => {
		f !== null && (clearTimeout(f), f = null);
	}, h = (e) => {
		u = e || "", n({
			apiBaseUrl: i,
			wsUrl: a,
			livekitUrl: o,
			publicKey: t,
			sessionToken: u,
			refreshSession: g
		}), _(u);
	}, g = async () => p || (p = (async () => {
		let e = i.replace(/\/$/, "");
		if (u) try {
			let n = await fetch(`${e}/api/v1/sdk/session/refresh/`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					"X-Api-Key": t,
					Authorization: `Bearer ${u}`
				},
				body: JSON.stringify(s ? { meeting_code: s } : {})
			});
			if (n.ok) {
				let e = await n.json();
				if (e?.session_token) return h(e.session_token), typeof l == "function" && l({
					type: "tokenRefreshed",
					detail: { expiresIn: e.expires_in }
				}), e.session_token;
			}
		} catch {}
		if (typeof c == "function") {
			let e = await c();
			if (e) return h(e), typeof l == "function" && l({
				type: "tokenRefreshed",
				detail: {}
			}), e;
		}
		throw Error("Unable to refresh Huddle session token.");
	})().finally(() => {
		p = null;
	}), p);
	function _(e) {
		m();
		let t = oh(e);
		if (!t) return;
		let n = t - Date.now();
		if (n <= 0) return;
		let r = Math.min(6e4, Math.floor(n / 2)), i = Math.min(Math.max(n - r, 5e3), 2147483647);
		f = setTimeout(() => {
			g().catch(() => {});
		}, i);
	}
	h(u);
	let v = () => {
		if (!u) throw Error("Huddle SDK requires a sessionToken minted by your backend.");
	}, y = () => {
		m(), d &&= (d.root.unmount(), d.host.remove(), null);
	}, b = (e, t, n = {}) => {
		v(), h(u);
		let r = n.route || "/dashboard";
		y();
		let i = t === "inline", { host: a, root: o } = ah(e, { fullHeight: i });
		if (d = {
			host: a,
			root: o
		}, i) {
			o.render(/* @__PURE__ */ (0, U.jsx)("div", {
				style: {
					width: "100%",
					height: "100%",
					minHeight: "600px",
					position: "relative",
					overflow: "auto"
				},
				children: /* @__PURE__ */ (0, U.jsx)(nh, { initialRoute: r })
			}));
			return;
		}
		o.render(/* @__PURE__ */ (0, U.jsx)("div", {
			style: {
				position: "fixed",
				inset: 0,
				zIndex: 2147483647,
				background: "rgba(15, 23, 42, 0.72)",
				backdropFilter: "blur(6px)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "16px"
			},
			children: /* @__PURE__ */ (0, U.jsxs)("div", {
				style: {
					position: "relative",
					width: "100%",
					maxWidth: "1360px",
					height: "92vh",
					background: "#f7f8fa",
					borderRadius: "16px",
					overflow: "hidden",
					boxShadow: "0 24px 64px rgba(0, 0, 0, 0.45)"
				},
				children: [/* @__PURE__ */ (0, U.jsx)("button", {
					type: "button",
					onClick: y,
					"aria-label": "Close Huddle",
					style: {
						position: "absolute",
						top: "12px",
						right: "12px",
						zIndex: 50,
						width: "32px",
						height: "32px",
						borderRadius: "8px",
						border: "1px solid rgba(15, 23, 42, 0.12)",
						background: "#ffffff",
						color: "#0f172a",
						cursor: "pointer",
						fontSize: "15px",
						fontWeight: 600,
						display: "flex",
						alignItems: "center",
						justifyContent: "center"
					},
					children: "✕"
				}), /* @__PURE__ */ (0, U.jsx)("div", {
					style: {
						width: "100%",
						height: "100%",
						overflow: "auto"
					},
					children: /* @__PURE__ */ (0, U.jsx)(nh, { initialRoute: r })
				})]
			})
		}));
	}, x = (e, n, r = {}) => {
		if (r.view === "app") return b(e, n, r);
		v();
		let a = r.view || "lobby", o = r.meetingCode || s;
		if (a !== "schedule" && !o) throw Error("meetingCode is required.");
		y();
		let { host: c, root: f } = ah(e);
		d = {
			host: c,
			root: f
		}, f.render(/* @__PURE__ */ (0, U.jsx)(Re, {
			publicKey: t,
			sessionToken: u,
			apiBaseUrl: i,
			meetingCode: o,
			initialView: a,
			mode: n,
			onEvent: l,
			onClose: y
		}));
	}, S = async (e, n = {}) => {
		v();
		let r = i.replace(/\/$/, ""), a = (i) => fetch(`${r}${e}`, {
			...n,
			headers: {
				...n.headers,
				"X-Api-Key": t,
				Authorization: `Bearer ${i}`
			}
		}), o = await a(u);
		if (o.status === 401) try {
			o = await a(await g());
		} catch {}
		return o;
	}, C = async ({ title: e, datetime: t, endDatetime: n, participantEmails: r = [], description: i = "", isWaitingRoomEnabled: a = !1 } = {}) => {
		if (v(), !e || !t) throw Error("title and datetime are required to schedule an interview.");
		let o = await S("/api/v1/sdk/meetings/schedule/", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				title: e,
				description: i,
				datetime: t,
				end_datetime: n,
				participant_emails: r,
				is_waiting_room_enabled: a
			})
		}), s = await o.json();
		if (!o.ok) throw Error(s.error || s.detail || "Unable to schedule interview.");
		return typeof l == "function" && l({
			type: "scheduled",
			detail: { meeting: s.meeting }
		}), s.meeting;
	};
	return {
		open(e = {}) {
			x(document.body, "modal", e);
		},
		openSchedule(e = {}) {
			x(document.body, "modal", {
				...e,
				view: "schedule"
			});
		},
		openApp(e = {}) {
			b(document.body, "modal", e);
		},
		mount(e, t = {}) {
			let n = typeof e == "string" ? document.querySelector(e) : e;
			if (!n) throw Error("Huddle.mount target element not found.");
			x(n, "inline", t);
		},
		mountApp(e, t = {}) {
			let n = typeof e == "string" ? document.querySelector(e) : e;
			if (!n) throw Error("Huddle.mountApp target element not found.");
			b(n, "inline", t);
		},
		scheduleInterview: C,
		scheduleMeeting: C,
		listMeetings: async () => {
			let e = await S("/api/v1/sdk/meetings/", { method: "GET" }), t = await e.json();
			if (!e.ok) throw Error(t.error || t.detail || "Unable to fetch meetings.");
			return t.meetings || [];
		},
		refreshSession: g,
		setSessionToken(e) {
			h(e);
		},
		destroy: y
	};
}
function ch(e = {}) {
	return sh(e);
}
ch.init = sh, typeof window < "u" && (window.Huddle = ch);
//#endregion
export { ch as default };
