//#region \0rolldown/runtime.js
var e = Object.create, t = Object.defineProperty, n = Object.getOwnPropertyDescriptor, r = Object.getOwnPropertyNames, i = Object.getPrototypeOf, a = Object.prototype.hasOwnProperty, o = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), s = (e, n) => {
	let r = {};
	for (var i in e) t(r, i, {
		get: e[i],
		enumerable: !0
	});
	return n || t(r, Symbol.toStringTag, { value: "Module" }), r;
}, c = (e, i, o, s) => {
	if (i && typeof i == "object" || typeof i == "function") for (var c = r(i), l = 0, u = c.length, d; l < u; l++) d = c[l], !a.call(e, d) && d !== o && t(e, d, {
		get: ((e) => i[e]).bind(null, d),
		enumerable: !(s = n(i, d)) || s.enumerable
	});
	return e;
}, l = (n, r, a) => (a = n == null ? {} : e(i(n)), c(r || !n || !n.__esModule ? t(a, "default", {
	value: n,
	enumerable: !0
}) : a, n)), u = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.memo"), d = Symbol.for("react.lazy"), f = Symbol.for("react.activity"), p = Symbol.iterator;
	function m(e) {
		return typeof e != "object" || !e ? null : (e = p && e[p] || e["@@iterator"], typeof e == "function" ? e : null);
	}
	var h = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	}, g = Object.assign, _ = {};
	function v(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
		if (typeof e != "object" && typeof e != "function" && e != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, e, t, "setState");
	}, v.prototype.forceUpdate = function(e) {
		this.updater.enqueueForceUpdate(this, e, "forceUpdate");
	};
	function y() {}
	y.prototype = v.prototype;
	function b(e, t, n) {
		this.props = e, this.context = t, this.refs = _, this.updater = n || h;
	}
	var x = b.prototype = new y();
	x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
	var S = Array.isArray;
	function C() {}
	var w = {
		H: null,
		A: null,
		T: null,
		S: null
	}, T = Object.prototype.hasOwnProperty;
	function E(e, n, r) {
		var i = r.ref;
		return {
			$$typeof: t,
			type: e,
			key: n,
			ref: i === void 0 ? null : i,
			props: r
		};
	}
	function D(e, t) {
		return E(e.type, t, e.props);
	}
	function O(e) {
		return typeof e == "object" && !!e && e.$$typeof === t;
	}
	function k(e) {
		var t = {
			"=": "=0",
			":": "=2"
		};
		return "$" + e.replace(/[=:]/g, function(e) {
			return t[e];
		});
	}
	var ee = /\/+/g;
	function A(e, t) {
		return typeof e == "object" && e && e.key != null ? k("" + e.key) : t.toString(36);
	}
	function j(e) {
		switch (e.status) {
			case "fulfilled": return e.value;
			case "rejected": throw e.reason;
			default: switch (typeof e.status == "string" ? e.then(C, C) : (e.status = "pending", e.then(function(t) {
				e.status === "pending" && (e.status = "fulfilled", e.value = t);
			}, function(t) {
				e.status === "pending" && (e.status = "rejected", e.reason = t);
			})), e.status) {
				case "fulfilled": return e.value;
				case "rejected": throw e.reason;
			}
		}
		throw e;
	}
	function M(e, r, i, a, o) {
		var s = typeof e;
		(s === "undefined" || s === "boolean") && (e = null);
		var c = !1;
		if (e === null) c = !0;
		else switch (s) {
			case "bigint":
			case "string":
			case "number":
				c = !0;
				break;
			case "object": switch (e.$$typeof) {
				case t:
				case n:
					c = !0;
					break;
				case d: return c = e._init, M(c(e._payload), r, i, a, o);
			}
		}
		if (c) return o = o(e), c = a === "" ? "." + A(e, 0) : a, S(o) ? (i = "", c != null && (i = c.replace(ee, "$&/") + "/"), M(o, r, i, "", function(e) {
			return e;
		})) : o != null && (O(o) && (o = D(o, i + (o.key == null || e && e.key === o.key ? "" : ("" + o.key).replace(ee, "$&/") + "/") + c)), r.push(o)), 1;
		c = 0;
		var l = a === "" ? "." : a + ":";
		if (S(e)) for (var u = 0; u < e.length; u++) a = e[u], s = l + A(a, u), c += M(a, r, i, s, o);
		else if (u = m(e), typeof u == "function") for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + A(a, u++), c += M(a, r, i, s, o);
		else if (s === "object") {
			if (typeof e.then == "function") return M(j(e), r, i, a, o);
			throw r = String(e), Error("Objects are not valid as a React child (found: " + (r === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : r) + "). If you meant to render a collection of children, use an array instead.");
		}
		return c;
	}
	function te(e, t, n) {
		if (e == null) return e;
		var r = [], i = 0;
		return M(e, r, "", "", function(e) {
			return t.call(n, e, i++);
		}), r;
	}
	function ne(e) {
		if (e._status === -1) {
			var t = e._result;
			t = t(), t.then(function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 1, e._result = t);
			}, function(t) {
				(e._status === 0 || e._status === -1) && (e._status = 2, e._result = t);
			}), e._status === -1 && (e._status = 0, e._result = t);
		}
		if (e._status === 1) return e._result.default;
		throw e._result;
	}
	var N = typeof reportError == "function" ? reportError : function(e) {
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
	}, re = {
		map: te,
		forEach: function(e, t, n) {
			te(e, function() {
				t.apply(this, arguments);
			}, n);
		},
		count: function(e) {
			var t = 0;
			return te(e, function() {
				t++;
			}), t;
		},
		toArray: function(e) {
			return te(e, function(e) {
				return e;
			}) || [];
		},
		only: function(e) {
			if (!O(e)) throw Error("React.Children.only expected to receive a single React element child.");
			return e;
		}
	};
	e.Activity = f, e.Children = re, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(e) {
			return w.H.useMemoCache(e);
		}
	}, e.cache = function(e) {
		return function() {
			return e.apply(null, arguments);
		};
	}, e.cacheSignal = function() {
		return null;
	}, e.cloneElement = function(e, t, n) {
		if (e == null) throw Error("The argument must be a React element, but you passed " + e + ".");
		var r = g({}, e.props), i = e.key;
		if (t != null) for (a in t.key !== void 0 && (i = "" + t.key), t) !T.call(t, a) || a === "key" || a === "__self" || a === "__source" || a === "ref" && t.ref === void 0 || (r[a] = t[a]);
		var a = arguments.length - 2;
		if (a === 1) r.children = n;
		else if (1 < a) {
			for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
			r.children = o;
		}
		return E(e.type, i, r);
	}, e.createContext = function(e) {
		return e = {
			$$typeof: s,
			_currentValue: e,
			_currentValue2: e,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		}, e.Provider = e, e.Consumer = {
			$$typeof: o,
			_context: e
		}, e;
	}, e.createElement = function(e, t, n) {
		var r, i = {}, a = null;
		if (t != null) for (r in t.key !== void 0 && (a = "" + t.key), t) T.call(t, r) && r !== "key" && r !== "__self" && r !== "__source" && (i[r] = t[r]);
		var o = arguments.length - 2;
		if (o === 1) i.children = n;
		else if (1 < o) {
			for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
			i.children = s;
		}
		if (e && e.defaultProps) for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
		return E(e, a, i);
	}, e.createRef = function() {
		return { current: null };
	}, e.forwardRef = function(e) {
		return {
			$$typeof: c,
			render: e
		};
	}, e.isValidElement = O, e.lazy = function(e) {
		return {
			$$typeof: d,
			_payload: {
				_status: -1,
				_result: e
			},
			_init: ne
		};
	}, e.memo = function(e, t) {
		return {
			$$typeof: u,
			type: e,
			compare: t === void 0 ? null : t
		};
	}, e.startTransition = function(e) {
		var t = w.T, n = {};
		w.T = n;
		try {
			var r = e(), i = w.S;
			i !== null && i(n, r), typeof r == "object" && r && typeof r.then == "function" && r.then(C, N);
		} catch (e) {
			N(e);
		} finally {
			t !== null && n.types !== null && (t.types = n.types), w.T = t;
		}
	}, e.unstable_useCacheRefresh = function() {
		return w.H.useCacheRefresh();
	}, e.use = function(e) {
		return w.H.use(e);
	}, e.useActionState = function(e, t, n) {
		return w.H.useActionState(e, t, n);
	}, e.useCallback = function(e, t) {
		return w.H.useCallback(e, t);
	}, e.useContext = function(e) {
		return w.H.useContext(e);
	}, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
		return w.H.useDeferredValue(e, t);
	}, e.useEffect = function(e, t) {
		return w.H.useEffect(e, t);
	}, e.useEffectEvent = function(e) {
		return w.H.useEffectEvent(e);
	}, e.useId = function() {
		return w.H.useId();
	}, e.useImperativeHandle = function(e, t, n) {
		return w.H.useImperativeHandle(e, t, n);
	}, e.useInsertionEffect = function(e, t) {
		return w.H.useInsertionEffect(e, t);
	}, e.useLayoutEffect = function(e, t) {
		return w.H.useLayoutEffect(e, t);
	}, e.useMemo = function(e, t) {
		return w.H.useMemo(e, t);
	}, e.useOptimistic = function(e, t) {
		return w.H.useOptimistic(e, t);
	}, e.useReducer = function(e, t, n) {
		return w.H.useReducer(e, t, n);
	}, e.useRef = function(e) {
		return w.H.useRef(e);
	}, e.useState = function(e) {
		return w.H.useState(e);
	}, e.useSyncExternalStore = function(e, t, n) {
		return w.H.useSyncExternalStore(e, t, n);
	}, e.useTransition = function() {
		return w.H.useTransition();
	}, e.version = "19.2.6";
})), d = /* @__PURE__ */ o(((e, t) => {
	t.exports = u();
}));
//#endregion
//#region node_modules/axios/lib/helpers/bind.js
function f(e, t) {
	return function() {
		return e.apply(t, arguments);
	};
}
//#endregion
//#region node_modules/axios/lib/utils.js
var { toString: p } = Object.prototype, { getPrototypeOf: m } = Object, { iterator: h, toStringTag: g } = Symbol, _ = ((e) => (t) => {
	let n = p.call(t);
	return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(Object.create(null)), v = (e) => (e = e.toLowerCase(), (t) => _(t) === e), y = (e) => (t) => typeof t === e, { isArray: b } = Array, x = y("undefined");
function S(e) {
	return e !== null && !x(e) && e.constructor !== null && !x(e.constructor) && E(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
var C = v("ArrayBuffer");
function w(e) {
	let t;
	return t = typeof ArrayBuffer < "u" && ArrayBuffer.isView ? ArrayBuffer.isView(e) : e && e.buffer && C(e.buffer), t;
}
var T = y("string"), E = y("function"), D = y("number"), O = (e) => typeof e == "object" && !!e, k = (e) => e === !0 || e === !1, ee = (e) => {
	if (_(e) !== "object") return !1;
	let t = m(e);
	return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(g in e) && !(h in e);
}, A = (e) => {
	if (!O(e) || S(e)) return !1;
	try {
		return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
	} catch {
		return !1;
	}
}, j = v("Date"), M = v("File"), te = (e) => !!(e && e.uri !== void 0), ne = (e) => e && e.getParts !== void 0, N = v("Blob"), re = v("FileList"), ie = (e) => O(e) && E(e.pipe);
function ae() {
	return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
var oe = ae(), P = oe.FormData === void 0 ? void 0 : oe.FormData, F = (e) => {
	if (!e) return !1;
	if (P && e instanceof P) return !0;
	let t = m(e);
	if (!t || t === Object.prototype || !E(e.append)) return !1;
	let n = _(e);
	return n === "formdata" || n === "object" && E(e.toString) && e.toString() === "[object FormData]";
}, se = v("URLSearchParams"), [ce, I, le, ue] = [
	"ReadableStream",
	"Request",
	"Response",
	"Headers"
].map(v), de = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function fe(e, t, { allOwnKeys: n = !1 } = {}) {
	if (e == null) return;
	let r, i;
	if (typeof e != "object" && (e = [e]), b(e)) for (r = 0, i = e.length; r < i; r++) t.call(null, e[r], r, e);
	else {
		if (S(e)) return;
		let i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), a = i.length, o;
		for (r = 0; r < a; r++) o = i[r], t.call(null, e[o], o, e);
	}
}
function pe(e, t) {
	if (S(e)) return null;
	t = t.toLowerCase();
	let n = Object.keys(e), r = n.length, i;
	for (; r-- > 0;) if (i = n[r], t === i.toLowerCase()) return i;
	return null;
}
var me = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, he = (e) => !x(e) && e !== me;
function ge(...e) {
	let { caseless: t, skipUndefined: n } = he(this) && this || {}, r = {}, i = (e, i) => {
		if (i === "__proto__" || i === "constructor" || i === "prototype") return;
		let a = t && pe(r, i) || i, o = Oe(r, a) ? r[a] : void 0;
		ee(o) && ee(e) ? r[a] = ge(o, e) : ee(e) ? r[a] = ge({}, e) : b(e) ? r[a] = e.slice() : (!n || !x(e)) && (r[a] = e);
	};
	for (let t = 0, n = e.length; t < n; t++) e[t] && fe(e[t], i);
	return r;
}
var _e = (e, t, n, { allOwnKeys: r } = {}) => (fe(t, (t, r) => {
	n && E(t) ? Object.defineProperty(e, r, {
		__proto__: null,
		value: f(t, n),
		writable: !0,
		enumerable: !0,
		configurable: !0
	}) : Object.defineProperty(e, r, {
		__proto__: null,
		value: t,
		writable: !0,
		enumerable: !0,
		configurable: !0
	});
}, { allOwnKeys: r }), e), ve = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), ye = (e, t, n, r) => {
	e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
		__proto__: null,
		value: e,
		writable: !0,
		enumerable: !1,
		configurable: !0
	}), Object.defineProperty(e, "super", {
		__proto__: null,
		value: t.prototype
	}), n && Object.assign(e.prototype, n);
}, be = (e, t, n, r) => {
	let i, a, o, s = {};
	if (t ||= {}, e == null) return t;
	do {
		for (i = Object.getOwnPropertyNames(e), a = i.length; a-- > 0;) o = i[a], (!r || r(o, e, t)) && !s[o] && (t[o] = e[o], s[o] = !0);
		e = n !== !1 && m(e);
	} while (e && (!n || n(e, t)) && e !== Object.prototype);
	return t;
}, xe = (e, t, n) => {
	e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
	let r = e.indexOf(t, n);
	return r !== -1 && r === n;
}, Se = (e) => {
	if (!e) return null;
	if (b(e)) return e;
	let t = e.length;
	if (!D(t)) return null;
	let n = Array(t);
	for (; t-- > 0;) n[t] = e[t];
	return n;
}, Ce = ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && m(Uint8Array)), we = (e, t) => {
	let n = (e && e[h]).call(e), r;
	for (; (r = n.next()) && !r.done;) {
		let n = r.value;
		t.call(e, n[0], n[1]);
	}
}, Te = (e, t) => {
	let n, r = [];
	for (; (n = e.exec(t)) !== null;) r.push(n);
	return r;
}, Ee = v("HTMLFormElement"), De = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(e, t, n) {
	return t.toUpperCase() + n;
}), Oe = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), ke = v("RegExp"), Ae = (e, t) => {
	let n = Object.getOwnPropertyDescriptors(e), r = {};
	fe(n, (n, i) => {
		let a;
		(a = t(n, i, e)) !== !1 && (r[i] = a || n);
	}), Object.defineProperties(e, r);
}, je = (e) => {
	Ae(e, (t, n) => {
		if (E(e) && [
			"arguments",
			"caller",
			"callee"
		].includes(n)) return !1;
		let r = e[n];
		if (E(r)) {
			if (t.enumerable = !1, "writable" in t) {
				t.writable = !1;
				return;
			}
			t.set ||= () => {
				throw Error("Can not rewrite read-only method '" + n + "'");
			};
		}
	});
}, Me = (e, t) => {
	let n = {}, r = (e) => {
		e.forEach((e) => {
			n[e] = !0;
		});
	};
	return b(e) ? r(e) : r(String(e).split(t)), n;
}, Ne = () => {}, Pe = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Fe(e) {
	return !!(e && E(e.append) && e[g] === "FormData" && e[h]);
}
var Ie = (e) => {
	let t = /* @__PURE__ */ new WeakSet(), n = (e) => {
		if (O(e)) {
			if (t.has(e)) return;
			if (S(e)) return e;
			if (!("toJSON" in e)) {
				t.add(e);
				let r = b(e) ? [] : {};
				return fe(e, (e, t) => {
					let i = n(e);
					!x(i) && (r[t] = i);
				}), t.delete(e), r;
			}
		}
		return e;
	};
	return n(e);
}, Le = v("AsyncFunction"), Re = (e) => e && (O(e) || E(e)) && E(e.then) && E(e.catch), ze = ((e, t) => e ? setImmediate : t ? ((e, t) => (me.addEventListener("message", ({ source: n, data: r }) => {
	n === me && r === e && t.length && t.shift()();
}, !1), (n) => {
	t.push(n), me.postMessage(e, "*");
}))(`axios@${Math.random()}`, []) : (e) => setTimeout(e))(typeof setImmediate == "function", E(me.postMessage)), L = {
	isArray: b,
	isArrayBuffer: C,
	isBuffer: S,
	isFormData: F,
	isArrayBufferView: w,
	isString: T,
	isNumber: D,
	isBoolean: k,
	isObject: O,
	isPlainObject: ee,
	isEmptyObject: A,
	isReadableStream: ce,
	isRequest: I,
	isResponse: le,
	isHeaders: ue,
	isUndefined: x,
	isDate: j,
	isFile: M,
	isReactNativeBlob: te,
	isReactNative: ne,
	isBlob: N,
	isRegExp: ke,
	isFunction: E,
	isStream: ie,
	isURLSearchParams: se,
	isTypedArray: Ce,
	isFileList: re,
	forEach: fe,
	merge: ge,
	extend: _e,
	trim: de,
	stripBOM: ve,
	inherits: ye,
	toFlatObject: be,
	kindOf: _,
	kindOfTest: v,
	endsWith: xe,
	toArray: Se,
	forEachEntry: we,
	matchAll: Te,
	isHTMLForm: Ee,
	hasOwnProperty: Oe,
	hasOwnProp: Oe,
	reduceDescriptors: Ae,
	freezeMethods: je,
	toObjectSet: Me,
	toCamelCase: De,
	noop: Ne,
	toFiniteNumber: Pe,
	findKey: pe,
	global: me,
	isContextDefined: he,
	isSpecCompliantForm: Fe,
	toJSONObject: Ie,
	isAsyncFn: Le,
	isThenable: Re,
	setImmediate: ze,
	asap: typeof queueMicrotask < "u" ? queueMicrotask.bind(me) : typeof process < "u" && process.nextTick || ze,
	isIterable: (e) => e != null && E(e[h])
}, Be = L.toObjectSet([
	"age",
	"authorization",
	"content-length",
	"content-type",
	"etag",
	"expires",
	"from",
	"host",
	"if-modified-since",
	"if-unmodified-since",
	"last-modified",
	"location",
	"max-forwards",
	"proxy-authorization",
	"referer",
	"retry-after",
	"user-agent"
]), Ve = (e) => {
	let t = {}, n, r, i;
	return e && e.split("\n").forEach(function(e) {
		i = e.indexOf(":"), n = e.substring(0, i).trim().toLowerCase(), r = e.substring(i + 1).trim(), !(!n || t[n] && Be[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
	}), t;
};
//#endregion
//#region node_modules/axios/lib/helpers/sanitizeHeaderValue.js
function He(e) {
	let t = 0, n = e.length;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n !== 9 && n !== 32) break;
		t += 1;
	}
	for (; n > t;) {
		let t = e.charCodeAt(n - 1);
		if (t !== 9 && t !== 32) break;
		--n;
	}
	return t === 0 && n === e.length ? e : e.slice(t, n);
}
var Ue = /* @__PURE__ */ RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+", "g"), We = /* @__PURE__ */ RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+", "g");
function Ge(e, t) {
	return L.isArray(e) ? e.map((e) => Ge(e, t)) : He(String(e).replace(t, ""));
}
var Ke = (e) => Ge(e, Ue), qe = (e) => Ge(e, We);
function Je(e) {
	let t = Object.create(null);
	return L.forEach(e.toJSON(), (e, n) => {
		t[n] = qe(e);
	}), t;
}
//#endregion
//#region node_modules/axios/lib/core/AxiosHeaders.js
var Ye = Symbol("internals");
function Xe(e) {
	return e && String(e).trim().toLowerCase();
}
function Ze(e) {
	return e === !1 || e == null ? e : L.isArray(e) ? e.map(Ze) : Ke(String(e));
}
function Qe(e) {
	let t = Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g, r;
	for (; r = n.exec(e);) t[r[1]] = r[2];
	return t;
}
var $e = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function et(e, t, n, r, i) {
	if (L.isFunction(r)) return r.call(this, t, n);
	if (i && (t = n), L.isString(t)) {
		if (L.isString(r)) return t.indexOf(r) !== -1;
		if (L.isRegExp(r)) return r.test(t);
	}
}
function tt(e) {
	return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, t, n) => t.toUpperCase() + n);
}
function nt(e, t) {
	let n = L.toCamelCase(" " + t);
	[
		"get",
		"set",
		"has"
	].forEach((r) => {
		Object.defineProperty(e, r + n, {
			__proto__: null,
			value: function(e, n, i) {
				return this[r].call(this, t, e, n, i);
			},
			configurable: !0
		});
	});
}
var R = class {
	constructor(e) {
		e && this.set(e);
	}
	set(e, t, n) {
		let r = this;
		function i(e, t, n) {
			let i = Xe(t);
			if (!i) throw Error("header name must be a non-empty string");
			let a = L.findKey(r, i);
			(!a || r[a] === void 0 || n === !0 || n === void 0 && r[a] !== !1) && (r[a || t] = Ze(e));
		}
		let a = (e, t) => L.forEach(e, (e, n) => i(e, n, t));
		if (L.isPlainObject(e) || e instanceof this.constructor) a(e, t);
		else if (L.isString(e) && (e = e.trim()) && !$e(e)) a(Ve(e), t);
		else if (L.isObject(e) && L.isIterable(e)) {
			let n = {}, r, i;
			for (let t of e) {
				if (!L.isArray(t)) throw TypeError("Object iterator must return a key-value pair");
				n[i = t[0]] = (r = n[i]) ? L.isArray(r) ? [...r, t[1]] : [r, t[1]] : t[1];
			}
			a(n, t);
		} else e != null && i(t, e, n);
		return this;
	}
	get(e, t) {
		if (e = Xe(e), e) {
			let n = L.findKey(this, e);
			if (n) {
				let e = this[n];
				if (!t) return e;
				if (t === !0) return Qe(e);
				if (L.isFunction(t)) return t.call(this, e, n);
				if (L.isRegExp(t)) return t.exec(e);
				throw TypeError("parser must be boolean|regexp|function");
			}
		}
	}
	has(e, t) {
		if (e = Xe(e), e) {
			let n = L.findKey(this, e);
			return !!(n && this[n] !== void 0 && (!t || et(this, this[n], n, t)));
		}
		return !1;
	}
	delete(e, t) {
		let n = this, r = !1;
		function i(e) {
			if (e = Xe(e), e) {
				let i = L.findKey(n, e);
				i && (!t || et(n, n[i], i, t)) && (delete n[i], r = !0);
			}
		}
		return L.isArray(e) ? e.forEach(i) : i(e), r;
	}
	clear(e) {
		let t = Object.keys(this), n = t.length, r = !1;
		for (; n--;) {
			let i = t[n];
			(!e || et(this, this[i], i, e, !0)) && (delete this[i], r = !0);
		}
		return r;
	}
	normalize(e) {
		let t = this, n = {};
		return L.forEach(this, (r, i) => {
			let a = L.findKey(n, i);
			if (a) {
				t[a] = Ze(r), delete t[i];
				return;
			}
			let o = e ? tt(i) : String(i).trim();
			o !== i && delete t[i], t[o] = Ze(r), n[o] = !0;
		}), this;
	}
	concat(...e) {
		return this.constructor.concat(this, ...e);
	}
	toJSON(e) {
		let t = Object.create(null);
		return L.forEach(this, (n, r) => {
			n != null && n !== !1 && (t[r] = e && L.isArray(n) ? n.join(", ") : n);
		}), t;
	}
	[Symbol.iterator]() {
		return Object.entries(this.toJSON())[Symbol.iterator]();
	}
	toString() {
		return Object.entries(this.toJSON()).map(([e, t]) => e + ": " + t).join("\n");
	}
	getSetCookie() {
		return this.get("set-cookie") || [];
	}
	get [Symbol.toStringTag]() {
		return "AxiosHeaders";
	}
	static from(e) {
		return e instanceof this ? e : new this(e);
	}
	static concat(e, ...t) {
		let n = new this(e);
		return t.forEach((e) => n.set(e)), n;
	}
	static accessor(e) {
		let t = (this[Ye] = this[Ye] = { accessors: {} }).accessors, n = this.prototype;
		function r(e) {
			let r = Xe(e);
			t[r] || (nt(n, e), t[r] = !0);
		}
		return L.isArray(e) ? e.forEach(r) : r(e), this;
	}
};
R.accessor([
	"Content-Type",
	"Content-Length",
	"Accept",
	"Accept-Encoding",
	"User-Agent",
	"Authorization"
]), L.reduceDescriptors(R.prototype, ({ value: e }, t) => {
	let n = t[0].toUpperCase() + t.slice(1);
	return {
		get: () => e,
		set(e) {
			this[n] = e;
		}
	};
}), L.freezeMethods(R);
//#endregion
//#region node_modules/axios/lib/core/AxiosError.js
var rt = "[REDACTED ****]";
function it(e) {
	if (L.hasOwnProp(e, "toJSON")) return !0;
	let t = Object.getPrototypeOf(e);
	for (; t && t !== Object.prototype;) {
		if (L.hasOwnProp(t, "toJSON")) return !0;
		t = Object.getPrototypeOf(t);
	}
	return !1;
}
function at(e, t) {
	let n = new Set(t.map((e) => String(e).toLowerCase())), r = [], i = (e) => {
		if (typeof e != "object" || !e || L.isBuffer(e)) return e;
		if (r.indexOf(e) !== -1) return;
		e instanceof R && (e = e.toJSON()), r.push(e);
		let t;
		if (L.isArray(e)) t = [], e.forEach((e, n) => {
			let r = i(e);
			L.isUndefined(r) || (t[n] = r);
		});
		else {
			if (!L.isPlainObject(e) && it(e)) return r.pop(), e;
			t = Object.create(null);
			for (let [r, a] of Object.entries(e)) {
				let e = n.has(r.toLowerCase()) ? rt : i(a);
				L.isUndefined(e) || (t[r] = e);
			}
		}
		return r.pop(), t;
	};
	return i(e);
}
var z = class e extends Error {
	static from(t, n, r, i, a, o) {
		let s = new e(t.message, n || t.code, r, i, a);
		return s.cause = t, s.name = t.name, t.status != null && s.status == null && (s.status = t.status), o && Object.assign(s, o), s;
	}
	constructor(e, t, n, r, i) {
		super(e), Object.defineProperty(this, "message", {
			__proto__: null,
			value: e,
			enumerable: !0,
			writable: !0,
			configurable: !0
		}), this.name = "AxiosError", this.isAxiosError = !0, t && (this.code = t), n && (this.config = n), r && (this.request = r), i && (this.response = i, this.status = i.status);
	}
	toJSON() {
		let e = this.config, t = e && L.hasOwnProp(e, "redact") ? e.redact : void 0, n = L.isArray(t) && t.length > 0 ? at(e, t) : L.toJSONObject(e);
		return {
			message: this.message,
			name: this.name,
			description: this.description,
			number: this.number,
			fileName: this.fileName,
			lineNumber: this.lineNumber,
			columnNumber: this.columnNumber,
			stack: this.stack,
			config: n,
			code: this.code,
			status: this.status
		};
	}
};
z.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE", z.ERR_BAD_OPTION = "ERR_BAD_OPTION", z.ECONNABORTED = "ECONNABORTED", z.ETIMEDOUT = "ETIMEDOUT", z.ECONNREFUSED = "ECONNREFUSED", z.ERR_NETWORK = "ERR_NETWORK", z.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS", z.ERR_DEPRECATED = "ERR_DEPRECATED", z.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE", z.ERR_BAD_REQUEST = "ERR_BAD_REQUEST", z.ERR_CANCELED = "ERR_CANCELED", z.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT", z.ERR_INVALID_URL = "ERR_INVALID_URL", z.ERR_FORM_DATA_DEPTH_EXCEEDED = "ERR_FORM_DATA_DEPTH_EXCEEDED";
//#endregion
//#region node_modules/axios/lib/helpers/toFormData.js
function ot(e) {
	return L.isPlainObject(e) || L.isArray(e);
}
function st(e) {
	return L.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ct(e, t, n) {
	return e ? e.concat(t).map(function(e, t) {
		return e = st(e), !n && t ? "[" + e + "]" : e;
	}).join(n ? "." : "") : t;
}
function lt(e) {
	return L.isArray(e) && !e.some(ot);
}
var ut = L.toFlatObject(L, {}, null, function(e) {
	return /^is[A-Z]/.test(e);
});
function dt(e, t, n) {
	if (!L.isObject(e)) throw TypeError("target must be an object");
	t ||= new FormData(), n = L.toFlatObject(n, {
		metaTokens: !0,
		dots: !1,
		indexes: !1
	}, !1, function(e, t) {
		return !L.isUndefined(t[e]);
	});
	let r = n.metaTokens, i = n.visitor || d, a = n.dots, o = n.indexes, s = n.Blob || typeof Blob < "u" && Blob, c = n.maxDepth === void 0 ? 100 : n.maxDepth, l = s && L.isSpecCompliantForm(t);
	if (!L.isFunction(i)) throw TypeError("visitor must be a function");
	function u(e) {
		if (e === null) return "";
		if (L.isDate(e)) return e.toISOString();
		if (L.isBoolean(e)) return e.toString();
		if (!l && L.isBlob(e)) throw new z("Blob is not supported. Use a Buffer instead.");
		return L.isArrayBuffer(e) || L.isTypedArray(e) ? l && typeof Blob == "function" ? new Blob([e]) : Buffer.from(e) : e;
	}
	function d(e, n, i) {
		let s = e;
		if (L.isReactNative(t) && L.isReactNativeBlob(e)) return t.append(ct(i, n, a), u(e)), !1;
		if (e && !i && typeof e == "object") {
			if (L.endsWith(n, "{}")) n = r ? n : n.slice(0, -2), e = JSON.stringify(e);
			else if (L.isArray(e) && lt(e) || (L.isFileList(e) || L.endsWith(n, "[]")) && (s = L.toArray(e))) return n = st(n), s.forEach(function(e, r) {
				!(L.isUndefined(e) || e === null) && t.append(o === !0 ? ct([n], r, a) : o === null ? n : n + "[]", u(e));
			}), !1;
		}
		return ot(e) ? !0 : (t.append(ct(i, n, a), u(e)), !1);
	}
	let f = [], p = Object.assign(ut, {
		defaultVisitor: d,
		convertValue: u,
		isVisitable: ot
	});
	function m(e, n, r = 0) {
		if (!L.isUndefined(e)) {
			if (r > c) throw new z("Object is too deeply nested (" + r + " levels). Max depth: " + c, z.ERR_FORM_DATA_DEPTH_EXCEEDED);
			if (f.indexOf(e) !== -1) throw Error("Circular reference detected in " + n.join("."));
			f.push(e), L.forEach(e, function(e, a) {
				(!(L.isUndefined(e) || e === null) && i.call(t, e, L.isString(a) ? a.trim() : a, n, p)) === !0 && m(e, n ? n.concat(a) : [a], r + 1);
			}), f.pop();
		}
	}
	if (!L.isObject(e)) throw TypeError("data must be an object");
	return m(e), t;
}
//#endregion
//#region node_modules/axios/lib/helpers/AxiosURLSearchParams.js
function ft(e) {
	let t = {
		"!": "%21",
		"'": "%27",
		"(": "%28",
		")": "%29",
		"~": "%7E",
		"%20": "+"
	};
	return encodeURIComponent(e).replace(/[!'()~]|%20/g, function(e) {
		return t[e];
	});
}
function pt(e, t) {
	this._pairs = [], e && dt(e, this, t);
}
var mt = pt.prototype;
mt.append = function(e, t) {
	this._pairs.push([e, t]);
}, mt.toString = function(e) {
	let t = e ? function(t) {
		return e.call(this, t, ft);
	} : ft;
	return this._pairs.map(function(e) {
		return t(e[0]) + "=" + t(e[1]);
	}, "").join("&");
};
//#endregion
//#region node_modules/axios/lib/helpers/buildURL.js
function ht(e) {
	return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function gt(e, t, n) {
	if (!t) return e;
	let r = n && n.encode || ht, i = L.isFunction(n) ? { serialize: n } : n, a = i && i.serialize, o;
	if (o = a ? a(t, i) : L.isURLSearchParams(t) ? t.toString() : new pt(t, i).toString(r), o) {
		let t = e.indexOf("#");
		t !== -1 && (e = e.slice(0, t)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
	}
	return e;
}
//#endregion
//#region node_modules/axios/lib/core/InterceptorManager.js
var _t = class {
	constructor() {
		this.handlers = [];
	}
	use(e, t, n) {
		return this.handlers.push({
			fulfilled: e,
			rejected: t,
			synchronous: n ? n.synchronous : !1,
			runWhen: n ? n.runWhen : null
		}), this.handlers.length - 1;
	}
	eject(e) {
		this.handlers[e] && (this.handlers[e] = null);
	}
	clear() {
		this.handlers &&= [];
	}
	forEach(e) {
		L.forEach(this.handlers, function(t) {
			t !== null && e(t);
		});
	}
}, vt = {
	silentJSONParsing: !0,
	forcedJSONParsing: !0,
	clarifyTimeoutError: !1,
	legacyInterceptorReqResOrdering: !0
}, yt = {
	isBrowser: !0,
	classes: {
		URLSearchParams: typeof URLSearchParams < "u" ? URLSearchParams : pt,
		FormData: typeof FormData < "u" ? FormData : null,
		Blob: typeof Blob < "u" ? Blob : null
	},
	protocols: [
		"http",
		"https",
		"file",
		"blob",
		"url",
		"data"
	]
}, bt = /* @__PURE__ */ s({
	hasBrowserEnv: () => xt,
	hasStandardBrowserEnv: () => Ct,
	hasStandardBrowserWebWorkerEnv: () => wt,
	navigator: () => St,
	origin: () => Tt
}), xt = typeof window < "u" && typeof document < "u", St = typeof navigator == "object" && navigator || void 0, Ct = xt && (!St || [
	"ReactNative",
	"NativeScript",
	"NS"
].indexOf(St.product) < 0), wt = typeof WorkerGlobalScope < "u" && self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Tt = xt && window.location.href || "http://localhost", B = {
	...bt,
	...yt
};
//#endregion
//#region node_modules/axios/lib/helpers/toURLEncodedForm.js
function Et(e, t) {
	return dt(e, new B.classes.URLSearchParams(), {
		visitor: function(e, t, n, r) {
			return B.isNode && L.isBuffer(e) ? (this.append(t, e.toString("base64")), !1) : r.defaultVisitor.apply(this, arguments);
		},
		...t
	});
}
//#endregion
//#region node_modules/axios/lib/helpers/formDataToJSON.js
function Dt(e) {
	return L.matchAll(/\w+|\[(\w*)]/g, e).map((e) => e[0] === "[]" ? "" : e[1] || e[0]);
}
function Ot(e) {
	let t = {}, n = Object.keys(e), r, i = n.length, a;
	for (r = 0; r < i; r++) a = n[r], t[a] = e[a];
	return t;
}
function kt(e) {
	function t(e, n, r, i) {
		let a = e[i++];
		if (a === "__proto__") return !0;
		let o = Number.isFinite(+a), s = i >= e.length;
		return a = !a && L.isArray(r) ? r.length : a, s ? (L.hasOwnProp(r, a) ? r[a] = L.isArray(r[a]) ? r[a].concat(n) : [r[a], n] : r[a] = n, !o) : ((!L.hasOwnProp(r, a) || !L.isObject(r[a])) && (r[a] = []), t(e, n, r[a], i) && L.isArray(r[a]) && (r[a] = Ot(r[a])), !o);
	}
	if (L.isFormData(e) && L.isFunction(e.entries)) {
		let n = {};
		return L.forEachEntry(e, (e, r) => {
			t(Dt(e), r, n, 0);
		}), n;
	}
	return null;
}
//#endregion
//#region node_modules/axios/lib/defaults/index.js
var At = (e, t) => e != null && L.hasOwnProp(e, t) ? e[t] : void 0;
function jt(e, t, n) {
	if (L.isString(e)) try {
		return (t || JSON.parse)(e), L.trim(e);
	} catch (e) {
		if (e.name !== "SyntaxError") throw e;
	}
	return (n || JSON.stringify)(e);
}
var Mt = {
	transitional: vt,
	adapter: [
		"xhr",
		"http",
		"fetch"
	],
	transformRequest: [function(e, t) {
		let n = t.getContentType() || "", r = n.indexOf("application/json") > -1, i = L.isObject(e);
		if (i && L.isHTMLForm(e) && (e = new FormData(e)), L.isFormData(e)) return r ? JSON.stringify(kt(e)) : e;
		if (L.isArrayBuffer(e) || L.isBuffer(e) || L.isStream(e) || L.isFile(e) || L.isBlob(e) || L.isReadableStream(e)) return e;
		if (L.isArrayBufferView(e)) return e.buffer;
		if (L.isURLSearchParams(e)) return t.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
		let a;
		if (i) {
			let t = At(this, "formSerializer");
			if (n.indexOf("application/x-www-form-urlencoded") > -1) return Et(e, t).toString();
			if ((a = L.isFileList(e)) || n.indexOf("multipart/form-data") > -1) {
				let n = At(this, "env"), r = n && n.FormData;
				return dt(a ? { "files[]": e } : e, r && new r(), t);
			}
		}
		return i || r ? (t.setContentType("application/json", !1), jt(e)) : e;
	}],
	transformResponse: [function(e) {
		let t = At(this, "transitional") || Mt.transitional, n = t && t.forcedJSONParsing, r = At(this, "responseType"), i = r === "json";
		if (L.isResponse(e) || L.isReadableStream(e)) return e;
		if (e && L.isString(e) && (n && !r || i)) {
			let n = !(t && t.silentJSONParsing) && i;
			try {
				return JSON.parse(e, At(this, "parseReviver"));
			} catch (e) {
				if (n) throw e.name === "SyntaxError" ? z.from(e, z.ERR_BAD_RESPONSE, this, null, At(this, "response")) : e;
			}
		}
		return e;
	}],
	timeout: 0,
	xsrfCookieName: "XSRF-TOKEN",
	xsrfHeaderName: "X-XSRF-TOKEN",
	maxContentLength: -1,
	maxBodyLength: -1,
	env: {
		FormData: B.classes.FormData,
		Blob: B.classes.Blob
	},
	validateStatus: function(e) {
		return e >= 200 && e < 300;
	},
	headers: { common: {
		Accept: "application/json, text/plain, */*",
		"Content-Type": void 0
	} }
};
L.forEach([
	"delete",
	"get",
	"head",
	"post",
	"put",
	"patch",
	"query"
], (e) => {
	Mt.headers[e] = {};
});
//#endregion
//#region node_modules/axios/lib/core/transformData.js
function Nt(e, t) {
	let n = this || Mt, r = t || n, i = R.from(r.headers), a = r.data;
	return L.forEach(e, function(e) {
		a = e.call(n, a, i.normalize(), t ? t.status : void 0);
	}), i.normalize(), a;
}
//#endregion
//#region node_modules/axios/lib/cancel/isCancel.js
function Pt(e) {
	return !!(e && e.__CANCEL__);
}
//#endregion
//#region node_modules/axios/lib/cancel/CanceledError.js
var Ft = class extends z {
	constructor(e, t, n) {
		super(e ?? "canceled", z.ERR_CANCELED, t, n), this.name = "CanceledError", this.__CANCEL__ = !0;
	}
};
//#endregion
//#region node_modules/axios/lib/core/settle.js
function It(e, t, n) {
	let r = n.config.validateStatus;
	!n.status || !r || r(n.status) ? e(n) : t(new z("Request failed with status code " + n.status, n.status >= 400 && n.status < 500 ? z.ERR_BAD_REQUEST : z.ERR_BAD_RESPONSE, n.config, n.request, n));
}
//#endregion
//#region node_modules/axios/lib/helpers/parseProtocol.js
function Lt(e) {
	let t = /^([-+\w]{1,25}):(?:\/\/)?/.exec(e);
	return t && t[1] || "";
}
//#endregion
//#region node_modules/axios/lib/helpers/speedometer.js
function Rt(e, t) {
	e ||= 10;
	let n = Array(e), r = Array(e), i = 0, a = 0, o;
	return t = t === void 0 ? 1e3 : t, function(s) {
		let c = Date.now(), l = r[a];
		o ||= c, n[i] = s, r[i] = c;
		let u = a, d = 0;
		for (; u !== i;) d += n[u++], u %= e;
		if (i = (i + 1) % e, i === a && (a = (a + 1) % e), c - o < t) return;
		let f = l && c - l;
		return f ? Math.round(d * 1e3 / f) : void 0;
	};
}
//#endregion
//#region node_modules/axios/lib/helpers/throttle.js
function zt(e, t) {
	let n = 0, r = 1e3 / t, i, a, o = (t, r = Date.now()) => {
		n = r, i = null, a &&= (clearTimeout(a), null), e(...t);
	};
	return [(...e) => {
		let t = Date.now(), s = t - n;
		s >= r ? o(e, t) : (i = e, a ||= setTimeout(() => {
			a = null, o(i);
		}, r - s));
	}, () => i && o(i)];
}
//#endregion
//#region node_modules/axios/lib/helpers/progressEventReducer.js
var Bt = (e, t, n = 3) => {
	let r = 0, i = Rt(50, 250);
	return zt((n) => {
		if (!n || typeof n.loaded != "number") return;
		let a = n.loaded, o = n.lengthComputable ? n.total : void 0, s = o == null ? a : Math.min(a, o), c = Math.max(0, s - r), l = i(c);
		r = Math.max(r, s), e({
			loaded: s,
			total: o,
			progress: o ? s / o : void 0,
			bytes: c,
			rate: l || void 0,
			estimated: l && o ? (o - s) / l : void 0,
			event: n,
			lengthComputable: o != null,
			[t ? "download" : "upload"]: !0
		});
	}, n);
}, Vt = (e, t) => {
	let n = e != null;
	return [(r) => t[0]({
		lengthComputable: n,
		total: e,
		loaded: r
	}), t[1]];
}, Ht = (e) => (...t) => L.asap(() => e(...t)), Ut = B.hasStandardBrowserEnv ? ((e, t) => (n) => (n = new URL(n, B.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(new URL(B.origin), B.navigator && /(msie|trident)/i.test(B.navigator.userAgent)) : () => !0, Wt = B.hasStandardBrowserEnv ? {
	write(e, t, n, r, i, a, o) {
		if (typeof document > "u") return;
		let s = [`${e}=${encodeURIComponent(t)}`];
		L.isNumber(n) && s.push(`expires=${new Date(n).toUTCString()}`), L.isString(r) && s.push(`path=${r}`), L.isString(i) && s.push(`domain=${i}`), a === !0 && s.push("secure"), L.isString(o) && s.push(`SameSite=${o}`), document.cookie = s.join("; ");
	},
	read(e) {
		if (typeof document > "u") return null;
		let t = document.cookie.split(";");
		for (let n = 0; n < t.length; n++) {
			let r = t[n].replace(/^\s+/, ""), i = r.indexOf("=");
			if (i !== -1 && r.slice(0, i) === e) return decodeURIComponent(r.slice(i + 1));
		}
		return null;
	},
	remove(e) {
		this.write(e, "", Date.now() - 864e5, "/");
	}
} : {
	write() {},
	read() {
		return null;
	},
	remove() {}
};
//#endregion
//#region node_modules/axios/lib/helpers/isAbsoluteURL.js
function Gt(e) {
	return typeof e == "string" ? /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e) : !1;
}
//#endregion
//#region node_modules/axios/lib/helpers/combineURLs.js
function Kt(e, t) {
	return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
//#endregion
//#region node_modules/axios/lib/core/buildFullPath.js
function qt(e, t, n) {
	let r = !Gt(t);
	return e && (r || n === !1) ? Kt(e, t) : t;
}
//#endregion
//#region node_modules/axios/lib/core/mergeConfig.js
var Jt = (e) => e instanceof R ? { ...e } : e;
function Yt(e, t) {
	t ||= {};
	let n = Object.create(null);
	Object.defineProperty(n, "hasOwnProperty", {
		__proto__: null,
		value: Object.prototype.hasOwnProperty,
		enumerable: !1,
		writable: !0,
		configurable: !0
	});
	function r(e, t, n, r) {
		return L.isPlainObject(e) && L.isPlainObject(t) ? L.merge.call({ caseless: r }, e, t) : L.isPlainObject(t) ? L.merge({}, t) : L.isArray(t) ? t.slice() : t;
	}
	function i(e, t, n, i) {
		if (!L.isUndefined(t)) return r(e, t, n, i);
		if (!L.isUndefined(e)) return r(void 0, e, n, i);
	}
	function a(e, t) {
		if (!L.isUndefined(t)) return r(void 0, t);
	}
	function o(e, t) {
		if (!L.isUndefined(t)) return r(void 0, t);
		if (!L.isUndefined(e)) return r(void 0, e);
	}
	function s(n, i, a) {
		if (L.hasOwnProp(t, a)) return r(n, i);
		if (L.hasOwnProp(e, a)) return r(void 0, n);
	}
	let c = {
		url: a,
		method: a,
		data: a,
		baseURL: o,
		transformRequest: o,
		transformResponse: o,
		paramsSerializer: o,
		timeout: o,
		timeoutMessage: o,
		withCredentials: o,
		withXSRFToken: o,
		adapter: o,
		responseType: o,
		xsrfCookieName: o,
		xsrfHeaderName: o,
		onUploadProgress: o,
		onDownloadProgress: o,
		decompress: o,
		maxContentLength: o,
		maxBodyLength: o,
		beforeRedirect: o,
		transport: o,
		httpAgent: o,
		httpsAgent: o,
		cancelToken: o,
		socketPath: o,
		allowedSocketPaths: o,
		responseEncoding: o,
		validateStatus: s,
		headers: (e, t, n) => i(Jt(e), Jt(t), n, !0)
	};
	return L.forEach(Object.keys({
		...e,
		...t
	}), function(r) {
		if (r === "__proto__" || r === "constructor" || r === "prototype") return;
		let a = L.hasOwnProp(c, r) ? c[r] : i, o = a(L.hasOwnProp(e, r) ? e[r] : void 0, L.hasOwnProp(t, r) ? t[r] : void 0, r);
		L.isUndefined(o) && a !== s || (n[r] = o);
	}), n;
}
//#endregion
//#region node_modules/axios/lib/helpers/resolveConfig.js
var Xt = ["content-type", "content-length"];
function Zt(e, t, n) {
	if (n !== "content-only") {
		e.set(t);
		return;
	}
	Object.entries(t).forEach(([t, n]) => {
		Xt.includes(t.toLowerCase()) && e.set(t, n);
	});
}
var Qt = (e) => encodeURIComponent(e).replace(/%([0-9A-F]{2})/gi, (e, t) => String.fromCharCode(parseInt(t, 16))), $t = (e) => {
	let t = Yt({}, e), n = (e) => L.hasOwnProp(t, e) ? t[e] : void 0, r = n("data"), i = n("withXSRFToken"), a = n("xsrfHeaderName"), o = n("xsrfCookieName"), s = n("headers"), c = n("auth"), l = n("baseURL"), u = n("allowAbsoluteUrls"), d = n("url");
	if (t.headers = s = R.from(s), t.url = gt(qt(l, d, u), e.params, e.paramsSerializer), c && s.set("Authorization", "Basic " + btoa((c.username || "") + ":" + (c.password ? Qt(c.password) : ""))), L.isFormData(r) && (B.hasStandardBrowserEnv || B.hasStandardBrowserWebWorkerEnv ? s.setContentType(void 0) : L.isFunction(r.getHeaders) && Zt(s, r.getHeaders(), n("formDataHeaderPolicy"))), B.hasStandardBrowserEnv && (L.isFunction(i) && (i = i(t)), i === !0 || i == null && Ut(t.url))) {
		let e = a && o && Wt.read(o);
		e && s.set(a, e);
	}
	return t;
}, en = typeof XMLHttpRequest < "u" && function(e) {
	return new Promise(function(t, n) {
		let r = $t(e), i = r.data, a = R.from(r.headers).normalize(), { responseType: o, onUploadProgress: s, onDownloadProgress: c } = r, l, u, d, f, p;
		function m() {
			f && f(), p && p(), r.cancelToken && r.cancelToken.unsubscribe(l), r.signal && r.signal.removeEventListener("abort", l);
		}
		let h = new XMLHttpRequest();
		h.open(r.method.toUpperCase(), r.url, !0), h.timeout = r.timeout;
		function g() {
			if (!h) return;
			let r = R.from("getAllResponseHeaders" in h && h.getAllResponseHeaders());
			It(function(e) {
				t(e), m();
			}, function(e) {
				n(e), m();
			}, {
				data: !o || o === "text" || o === "json" ? h.responseText : h.response,
				status: h.status,
				statusText: h.statusText,
				headers: r,
				config: e,
				request: h
			}), h = null;
		}
		"onloadend" in h ? h.onloadend = g : h.onreadystatechange = function() {
			!h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.startsWith("file:")) || setTimeout(g);
		}, h.onabort = function() {
			h &&= (n(new z("Request aborted", z.ECONNABORTED, e, h)), m(), null);
		}, h.onerror = function(t) {
			let r = new z(t && t.message ? t.message : "Network Error", z.ERR_NETWORK, e, h);
			r.event = t || null, n(r), m(), h = null;
		}, h.ontimeout = function() {
			let t = r.timeout ? "timeout of " + r.timeout + "ms exceeded" : "timeout exceeded", i = r.transitional || vt;
			r.timeoutErrorMessage && (t = r.timeoutErrorMessage), n(new z(t, i.clarifyTimeoutError ? z.ETIMEDOUT : z.ECONNABORTED, e, h)), m(), h = null;
		}, i === void 0 && a.setContentType(null), "setRequestHeader" in h && L.forEach(Je(a), function(e, t) {
			h.setRequestHeader(t, e);
		}), L.isUndefined(r.withCredentials) || (h.withCredentials = !!r.withCredentials), o && o !== "json" && (h.responseType = r.responseType), c && ([d, p] = Bt(c, !0), h.addEventListener("progress", d)), s && h.upload && ([u, f] = Bt(s), h.upload.addEventListener("progress", u), h.upload.addEventListener("loadend", f)), (r.cancelToken || r.signal) && (l = (t) => {
			h &&= (n(!t || t.type ? new Ft(null, e, h) : t), h.abort(), m(), null);
		}, r.cancelToken && r.cancelToken.subscribe(l), r.signal && (r.signal.aborted ? l() : r.signal.addEventListener("abort", l)));
		let _ = Lt(r.url);
		if (_ && !B.protocols.includes(_)) {
			n(new z("Unsupported protocol " + _ + ":", z.ERR_BAD_REQUEST, e));
			return;
		}
		h.send(i || null);
	});
}, tn = (e, t) => {
	if (e = e ? e.filter(Boolean) : [], !t && !e.length) return;
	let n = new AbortController(), r = !1, i = function(e) {
		if (!r) {
			r = !0, o();
			let t = e instanceof Error ? e : this.reason;
			n.abort(t instanceof z ? t : new Ft(t instanceof Error ? t.message : t));
		}
	}, a = t && setTimeout(() => {
		a = null, i(new z(`timeout of ${t}ms exceeded`, z.ETIMEDOUT));
	}, t), o = () => {
		e &&= (a && clearTimeout(a), a = null, e.forEach((e) => {
			e.unsubscribe ? e.unsubscribe(i) : e.removeEventListener("abort", i);
		}), null);
	};
	e.forEach((e) => e.addEventListener("abort", i));
	let { signal: s } = n;
	return s.unsubscribe = () => L.asap(o), s;
}, nn = function* (e, t) {
	let n = e.byteLength;
	if (!t || n < t) {
		yield e;
		return;
	}
	let r = 0, i;
	for (; r < n;) i = r + t, yield e.slice(r, i), r = i;
}, rn = async function* (e, t) {
	for await (let n of an(e)) yield* nn(n, t);
}, an = async function* (e) {
	if (e[Symbol.asyncIterator]) {
		yield* e;
		return;
	}
	let t = e.getReader();
	try {
		for (;;) {
			let { done: e, value: n } = await t.read();
			if (e) break;
			yield n;
		}
	} finally {
		await t.cancel();
	}
}, on = (e, t, n, r) => {
	let i = rn(e, t), a = 0, o, s = (e) => {
		o || (o = !0, r && r(e));
	};
	return new ReadableStream({
		async pull(e) {
			try {
				let { done: t, value: r } = await i.next();
				if (t) {
					s(), e.close();
					return;
				}
				let o = r.byteLength;
				n && n(a += o), e.enqueue(new Uint8Array(r));
			} catch (e) {
				throw s(e), e;
			}
		},
		cancel(e) {
			return s(e), i.return();
		}
	}, { highWaterMark: 2 });
};
//#endregion
//#region node_modules/axios/lib/helpers/estimateDataURLDecodedBytes.js
function sn(e) {
	if (!e || typeof e != "string" || !e.startsWith("data:")) return 0;
	let t = e.indexOf(",");
	if (t < 0) return 0;
	let n = e.slice(5, t), r = e.slice(t + 1);
	if (/;base64/i.test(n)) {
		let e = r.length, t = r.length;
		for (let n = 0; n < t; n++) if (r.charCodeAt(n) === 37 && n + 2 < t) {
			let t = r.charCodeAt(n + 1), i = r.charCodeAt(n + 2);
			(t >= 48 && t <= 57 || t >= 65 && t <= 70 || t >= 97 && t <= 102) && (i >= 48 && i <= 57 || i >= 65 && i <= 70 || i >= 97 && i <= 102) && (e -= 2, n += 2);
		}
		let n = 0, i = t - 1, a = (e) => e >= 2 && r.charCodeAt(e - 2) === 37 && r.charCodeAt(e - 1) === 51 && (r.charCodeAt(e) === 68 || r.charCodeAt(e) === 100);
		i >= 0 && (r.charCodeAt(i) === 61 ? (n++, i--) : a(i) && (n++, i -= 3)), n === 1 && i >= 0 && (r.charCodeAt(i) === 61 || a(i)) && n++;
		let o = Math.floor(e / 4) * 3 - (n || 0);
		return o > 0 ? o : 0;
	}
	if (typeof Buffer < "u" && typeof Buffer.byteLength == "function") return Buffer.byteLength(r, "utf8");
	let i = 0;
	for (let e = 0, t = r.length; e < t; e++) {
		let n = r.charCodeAt(e);
		if (n < 128) i += 1;
		else if (n < 2048) i += 2;
		else if (n >= 55296 && n <= 56319 && e + 1 < t) {
			let t = r.charCodeAt(e + 1);
			t >= 56320 && t <= 57343 ? (i += 4, e++) : i += 3;
		} else i += 3;
	}
	return i;
}
//#endregion
//#region node_modules/axios/lib/env/data.js
var cn = "1.16.1", ln = 64 * 1024, { isFunction: un } = L, dn = (e, ...t) => {
	try {
		return !!e(...t);
	} catch {
		return !1;
	}
}, fn = (e) => {
	let t = L.global !== void 0 && L.global !== null ? L.global : globalThis, { ReadableStream: n, TextEncoder: r } = t;
	e = L.merge.call({ skipUndefined: !0 }, {
		Request: t.Request,
		Response: t.Response
	}, e);
	let { fetch: i, Request: a, Response: o } = e, s = i ? un(i) : typeof fetch == "function", c = un(a), l = un(o);
	if (!s) return !1;
	let u = s && un(n), d = s && (typeof r == "function" ? ((e) => (t) => e.encode(t))(new r()) : async (e) => new Uint8Array(await new a(e).arrayBuffer())), f = c && u && dn(() => {
		let e = !1, t = new a(B.origin, {
			body: new n(),
			method: "POST",
			get duplex() {
				return e = !0, "half";
			}
		}), r = t.headers.has("Content-Type");
		return t.body != null && t.body.cancel(), e && !r;
	}), p = l && u && dn(() => L.isReadableStream(new o("").body)), m = { stream: p && ((e) => e.body) };
	s && [
		"text",
		"arrayBuffer",
		"blob",
		"formData",
		"stream"
	].forEach((e) => {
		!m[e] && (m[e] = (t, n) => {
			let r = t && t[e];
			if (r) return r.call(t);
			throw new z(`Response type '${e}' is not supported`, z.ERR_NOT_SUPPORT, n);
		});
	});
	let h = async (e) => {
		if (e == null) return 0;
		if (L.isBlob(e)) return e.size;
		if (L.isSpecCompliantForm(e)) return (await new a(B.origin, {
			method: "POST",
			body: e
		}).arrayBuffer()).byteLength;
		if (L.isArrayBufferView(e) || L.isArrayBuffer(e)) return e.byteLength;
		if (L.isURLSearchParams(e) && (e += ""), L.isString(e)) return (await d(e)).byteLength;
	}, g = async (e, t) => L.toFiniteNumber(e.getContentLength()) ?? h(t);
	return async (e) => {
		let { url: t, method: n, data: s, signal: l, cancelToken: u, timeout: d, onDownloadProgress: h, onUploadProgress: _, responseType: v, headers: y, withCredentials: b = "same-origin", fetchOptions: x, maxContentLength: S, maxBodyLength: C } = $t(e), w = L.isNumber(S) && S > -1, T = L.isNumber(C) && C > -1, E = i || fetch;
		v = v ? (v + "").toLowerCase() : "text";
		let D = tn([l, u && u.toAbortSignal()], d), O = null, k = D && D.unsubscribe && (() => {
			D.unsubscribe();
		}), ee;
		try {
			if (w && typeof t == "string" && t.startsWith("data:") && sn(t) > S) throw new z("maxContentLength size of " + S + " exceeded", z.ERR_BAD_RESPONSE, e, O);
			if (T && n !== "get" && n !== "head") {
				let t = await g(y, s);
				if (typeof t == "number" && isFinite(t) && t > C) throw new z("Request body larger than maxBodyLength limit", z.ERR_BAD_REQUEST, e, O);
			}
			if (_ && f && n !== "get" && n !== "head" && (ee = await g(y, s)) !== 0) {
				let e = new a(t, {
					method: "POST",
					body: s,
					duplex: "half"
				}), n;
				if (L.isFormData(s) && (n = e.headers.get("content-type")) && y.setContentType(n), e.body) {
					let [t, n] = Vt(ee, Bt(Ht(_)));
					s = on(e.body, ln, t, n);
				}
			}
			L.isString(b) || (b = b ? "include" : "omit");
			let i = c && "credentials" in a.prototype;
			if (L.isFormData(s)) {
				let e = y.getContentType();
				e && /^multipart\/form-data/i.test(e) && !/boundary=/i.test(e) && y.delete("content-type");
			}
			y.set("User-Agent", "axios/" + cn, !1);
			let l = {
				...x,
				signal: D,
				method: n.toUpperCase(),
				headers: Je(y.normalize()),
				body: s,
				duplex: "half",
				credentials: i ? b : void 0
			};
			O = c && new a(t, l);
			let u = await (c ? E(O, x) : E(t, l));
			if (w) {
				let t = L.toFiniteNumber(u.headers.get("content-length"));
				if (t != null && t > S) throw new z("maxContentLength size of " + S + " exceeded", z.ERR_BAD_RESPONSE, e, O);
			}
			let d = p && (v === "stream" || v === "response");
			if (p && u.body && (h || w || d && k)) {
				let t = {};
				[
					"status",
					"statusText",
					"headers"
				].forEach((e) => {
					t[e] = u[e];
				});
				let n = L.toFiniteNumber(u.headers.get("content-length")), [r, i] = h && Vt(n, Bt(Ht(h), !0)) || [], a = 0;
				u = new o(on(u.body, ln, (t) => {
					if (w && (a = t, a > S)) throw new z("maxContentLength size of " + S + " exceeded", z.ERR_BAD_RESPONSE, e, O);
					r && r(t);
				}, () => {
					i && i(), k && k();
				}), t);
			}
			v ||= "text";
			let A = await m[L.findKey(m, v) || "text"](u, e);
			if (w && !p && !d) {
				let t;
				if (A != null && (typeof A.byteLength == "number" ? t = A.byteLength : typeof A.size == "number" ? t = A.size : typeof A == "string" && (t = typeof r == "function" ? new r().encode(A).byteLength : A.length)), typeof t == "number" && t > S) throw new z("maxContentLength size of " + S + " exceeded", z.ERR_BAD_RESPONSE, e, O);
			}
			return !d && k && k(), await new Promise((t, n) => {
				It(t, n, {
					data: A,
					headers: R.from(u.headers),
					status: u.status,
					statusText: u.statusText,
					config: e,
					request: O
				});
			});
		} catch (t) {
			if (k && k(), D && D.aborted && D.reason instanceof z) {
				let n = D.reason;
				throw n.config = e, O && (n.request = O), t !== n && (n.cause = t), n;
			}
			throw t && t.name === "TypeError" && /Load failed|fetch/i.test(t.message) ? Object.assign(new z("Network Error", z.ERR_NETWORK, e, O, t && t.response), { cause: t.cause || t }) : z.from(t, t && t.code, e, O, t && t.response);
		}
	};
}, pn = /* @__PURE__ */ new Map(), mn = (e) => {
	let t = e && e.env || {}, { fetch: n, Request: r, Response: i } = t, a = [
		r,
		i,
		n
	], o = a.length, s, c, l = pn;
	for (; o--;) s = a[o], c = l.get(s), c === void 0 && l.set(s, c = o ? /* @__PURE__ */ new Map() : fn(t)), l = c;
	return c;
};
mn();
//#endregion
//#region node_modules/axios/lib/adapters/adapters.js
var hn = {
	http: null,
	xhr: en,
	fetch: { get: mn }
};
L.forEach(hn, (e, t) => {
	if (e) {
		try {
			Object.defineProperty(e, "name", {
				__proto__: null,
				value: t
			});
		} catch {}
		Object.defineProperty(e, "adapterName", {
			__proto__: null,
			value: t
		});
	}
});
var gn = (e) => `- ${e}`, _n = (e) => L.isFunction(e) || e === null || e === !1;
function vn(e, t) {
	e = L.isArray(e) ? e : [e];
	let { length: n } = e, r, i, a = {};
	for (let o = 0; o < n; o++) {
		r = e[o];
		let n;
		if (i = r, !_n(r) && (i = hn[(n = String(r)).toLowerCase()], i === void 0)) throw new z(`Unknown adapter '${n}'`);
		if (i && (L.isFunction(i) || (i = i.get(t)))) break;
		a[n || "#" + o] = i;
	}
	if (!i) {
		let e = Object.entries(a).map(([e, t]) => `adapter ${e} ` + (t === !1 ? "is not supported by the environment" : "is not available in the build"));
		throw new z("There is no suitable adapter to dispatch the request " + (n ? e.length > 1 ? "since :\n" + e.map(gn).join("\n") : " " + gn(e[0]) : "as no adapter specified"), "ERR_NOT_SUPPORT");
	}
	return i;
}
var yn = {
	getAdapter: vn,
	adapters: hn
};
//#endregion
//#region node_modules/axios/lib/core/dispatchRequest.js
function bn(e) {
	if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted) throw new Ft(null, e);
}
function xn(e) {
	return bn(e), e.headers = R.from(e.headers), e.data = Nt.call(e, e.transformRequest), [
		"post",
		"put",
		"patch"
	].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), yn.getAdapter(e.adapter || Mt.adapter, e)(e).then(function(t) {
		bn(e), e.response = t;
		try {
			t.data = Nt.call(e, e.transformResponse, t);
		} finally {
			delete e.response;
		}
		return t.headers = R.from(t.headers), t;
	}, function(t) {
		if (!Pt(t) && (bn(e), t && t.response)) {
			e.response = t.response;
			try {
				t.response.data = Nt.call(e, e.transformResponse, t.response);
			} finally {
				delete e.response;
			}
			t.response.headers = R.from(t.response.headers);
		}
		return Promise.reject(t);
	});
}
//#endregion
//#region node_modules/axios/lib/helpers/validator.js
var Sn = {};
[
	"object",
	"boolean",
	"number",
	"function",
	"string",
	"symbol"
].forEach((e, t) => {
	Sn[e] = function(n) {
		return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
	};
});
var Cn = {};
Sn.transitional = function(e, t, n) {
	function r(e, t) {
		return "[Axios v" + cn + "] Transitional option '" + e + "'" + t + (n ? ". " + n : "");
	}
	return (n, i, a) => {
		if (e === !1) throw new z(r(i, " has been removed" + (t ? " in " + t : "")), z.ERR_DEPRECATED);
		return t && !Cn[i] && (Cn[i] = !0, console.warn(r(i, " has been deprecated since v" + t + " and will be removed in the near future"))), e ? e(n, i, a) : !0;
	};
}, Sn.spelling = function(e) {
	return (t, n) => (console.warn(`${n} is likely a misspelling of ${e}`), !0);
};
function wn(e, t, n) {
	if (typeof e != "object") throw new z("options must be an object", z.ERR_BAD_OPTION_VALUE);
	let r = Object.keys(e), i = r.length;
	for (; i-- > 0;) {
		let a = r[i], o = Object.prototype.hasOwnProperty.call(t, a) ? t[a] : void 0;
		if (o) {
			let t = e[a], n = t === void 0 || o(t, a, e);
			if (n !== !0) throw new z("option " + a + " must be " + n, z.ERR_BAD_OPTION_VALUE);
			continue;
		}
		if (n !== !0) throw new z("Unknown option " + a, z.ERR_BAD_OPTION);
	}
}
var Tn = {
	assertOptions: wn,
	validators: Sn
}, V = Tn.validators, En = class {
	constructor(e) {
		this.defaults = e || {}, this.interceptors = {
			request: new _t(),
			response: new _t()
		};
	}
	async request(e, t) {
		try {
			return await this._request(e, t);
		} catch (e) {
			if (e instanceof Error) {
				let t = {};
				Error.captureStackTrace ? Error.captureStackTrace(t) : t = /* @__PURE__ */ Error();
				let n = (() => {
					if (!t.stack) return "";
					let e = t.stack.indexOf("\n");
					return e === -1 ? "" : t.stack.slice(e + 1);
				})();
				try {
					if (!e.stack) e.stack = n;
					else if (n) {
						let t = n.indexOf("\n"), r = t === -1 ? -1 : n.indexOf("\n", t + 1), i = r === -1 ? "" : n.slice(r + 1);
						String(e.stack).endsWith(i) || (e.stack += "\n" + n);
					}
				} catch {}
			}
			throw e;
		}
	}
	_request(e, t) {
		typeof e == "string" ? (t ||= {}, t.url = e) : t = e || {}, t = Yt(this.defaults, t);
		let { transitional: n, paramsSerializer: r, headers: i } = t;
		n !== void 0 && Tn.assertOptions(n, {
			silentJSONParsing: V.transitional(V.boolean),
			forcedJSONParsing: V.transitional(V.boolean),
			clarifyTimeoutError: V.transitional(V.boolean),
			legacyInterceptorReqResOrdering: V.transitional(V.boolean)
		}, !1), r != null && (L.isFunction(r) ? t.paramsSerializer = { serialize: r } : Tn.assertOptions(r, {
			encode: V.function,
			serialize: V.function
		}, !0)), t.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls === void 0 ? t.allowAbsoluteUrls = !0 : t.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls), Tn.assertOptions(t, {
			baseUrl: V.spelling("baseURL"),
			withXsrfToken: V.spelling("withXSRFToken")
		}, !0), t.method = (t.method || this.defaults.method || "get").toLowerCase();
		let a = i && L.merge(i.common, i[t.method]);
		i && L.forEach([
			"delete",
			"get",
			"head",
			"post",
			"put",
			"patch",
			"query",
			"common"
		], (e) => {
			delete i[e];
		}), t.headers = R.concat(a, i);
		let o = [], s = !0;
		this.interceptors.request.forEach(function(e) {
			if (typeof e.runWhen == "function" && e.runWhen(t) === !1) return;
			s &&= e.synchronous;
			let n = t.transitional || vt;
			n && n.legacyInterceptorReqResOrdering ? o.unshift(e.fulfilled, e.rejected) : o.push(e.fulfilled, e.rejected);
		});
		let c = [];
		this.interceptors.response.forEach(function(e) {
			c.push(e.fulfilled, e.rejected);
		});
		let l, u = 0, d;
		if (!s) {
			let e = [xn.bind(this), void 0];
			for (e.unshift(...o), e.push(...c), d = e.length, l = Promise.resolve(t); u < d;) l = l.then(e[u++], e[u++]);
			return l;
		}
		d = o.length;
		let f = t;
		for (; u < d;) {
			let e = o[u++], t = o[u++];
			try {
				f = e(f);
			} catch (e) {
				t.call(this, e);
				break;
			}
		}
		try {
			l = xn.call(this, f);
		} catch (e) {
			return Promise.reject(e);
		}
		for (u = 0, d = c.length; u < d;) l = l.then(c[u++], c[u++]);
		return l;
	}
	getUri(e) {
		return e = Yt(this.defaults, e), gt(qt(e.baseURL, e.url, e.allowAbsoluteUrls), e.params, e.paramsSerializer);
	}
};
L.forEach([
	"delete",
	"get",
	"head",
	"options"
], function(e) {
	En.prototype[e] = function(t, n) {
		return this.request(Yt(n || {}, {
			method: e,
			url: t,
			data: (n || {}).data
		}));
	};
}), L.forEach([
	"post",
	"put",
	"patch",
	"query"
], function(e) {
	function t(t) {
		return function(n, r, i) {
			return this.request(Yt(i || {}, {
				method: e,
				headers: t ? { "Content-Type": "multipart/form-data" } : {},
				url: n,
				data: r
			}));
		};
	}
	En.prototype[e] = t(), e !== "query" && (En.prototype[e + "Form"] = t(!0));
});
//#endregion
//#region node_modules/axios/lib/cancel/CancelToken.js
var Dn = class e {
	constructor(e) {
		if (typeof e != "function") throw TypeError("executor must be a function.");
		let t;
		this.promise = new Promise(function(e) {
			t = e;
		});
		let n = this;
		this.promise.then((e) => {
			if (!n._listeners) return;
			let t = n._listeners.length;
			for (; t-- > 0;) n._listeners[t](e);
			n._listeners = null;
		}), this.promise.then = (e) => {
			let t, r = new Promise((e) => {
				n.subscribe(e), t = e;
			}).then(e);
			return r.cancel = function() {
				n.unsubscribe(t);
			}, r;
		}, e(function(e, r, i) {
			n.reason || (n.reason = new Ft(e, r, i), t(n.reason));
		});
	}
	throwIfRequested() {
		if (this.reason) throw this.reason;
	}
	subscribe(e) {
		if (this.reason) {
			e(this.reason);
			return;
		}
		this._listeners ? this._listeners.push(e) : this._listeners = [e];
	}
	unsubscribe(e) {
		if (!this._listeners) return;
		let t = this._listeners.indexOf(e);
		t !== -1 && this._listeners.splice(t, 1);
	}
	toAbortSignal() {
		let e = new AbortController(), t = (t) => {
			e.abort(t);
		};
		return this.subscribe(t), e.signal.unsubscribe = () => this.unsubscribe(t), e.signal;
	}
	static source() {
		let t;
		return {
			token: new e(function(e) {
				t = e;
			}),
			cancel: t
		};
	}
};
//#endregion
//#region node_modules/axios/lib/helpers/spread.js
function On(e) {
	return function(t) {
		return e.apply(null, t);
	};
}
//#endregion
//#region node_modules/axios/lib/helpers/isAxiosError.js
function kn(e) {
	return L.isObject(e) && e.isAxiosError === !0;
}
//#endregion
//#region node_modules/axios/lib/helpers/HttpStatusCode.js
var An = {
	Continue: 100,
	SwitchingProtocols: 101,
	Processing: 102,
	EarlyHints: 103,
	Ok: 200,
	Created: 201,
	Accepted: 202,
	NonAuthoritativeInformation: 203,
	NoContent: 204,
	ResetContent: 205,
	PartialContent: 206,
	MultiStatus: 207,
	AlreadyReported: 208,
	ImUsed: 226,
	MultipleChoices: 300,
	MovedPermanently: 301,
	Found: 302,
	SeeOther: 303,
	NotModified: 304,
	UseProxy: 305,
	Unused: 306,
	TemporaryRedirect: 307,
	PermanentRedirect: 308,
	BadRequest: 400,
	Unauthorized: 401,
	PaymentRequired: 402,
	Forbidden: 403,
	NotFound: 404,
	MethodNotAllowed: 405,
	NotAcceptable: 406,
	ProxyAuthenticationRequired: 407,
	RequestTimeout: 408,
	Conflict: 409,
	Gone: 410,
	LengthRequired: 411,
	PreconditionFailed: 412,
	PayloadTooLarge: 413,
	UriTooLong: 414,
	UnsupportedMediaType: 415,
	RangeNotSatisfiable: 416,
	ExpectationFailed: 417,
	ImATeapot: 418,
	MisdirectedRequest: 421,
	UnprocessableEntity: 422,
	Locked: 423,
	FailedDependency: 424,
	TooEarly: 425,
	UpgradeRequired: 426,
	PreconditionRequired: 428,
	TooManyRequests: 429,
	RequestHeaderFieldsTooLarge: 431,
	UnavailableForLegalReasons: 451,
	InternalServerError: 500,
	NotImplemented: 501,
	BadGateway: 502,
	ServiceUnavailable: 503,
	GatewayTimeout: 504,
	HttpVersionNotSupported: 505,
	VariantAlsoNegotiates: 506,
	InsufficientStorage: 507,
	LoopDetected: 508,
	NotExtended: 510,
	NetworkAuthenticationRequired: 511,
	WebServerIsDown: 521,
	ConnectionTimedOut: 522,
	OriginIsUnreachable: 523,
	TimeoutOccurred: 524,
	SslHandshakeFailed: 525,
	InvalidSslCertificate: 526
};
Object.entries(An).forEach(([e, t]) => {
	An[t] = e;
});
//#endregion
//#region node_modules/axios/lib/axios.js
function jn(e) {
	let t = new En(e), n = f(En.prototype.request, t);
	return L.extend(n, En.prototype, t, { allOwnKeys: !0 }), L.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(t) {
		return jn(Yt(e, t));
	}, n;
}
var H = jn(Mt);
H.Axios = En, H.CanceledError = Ft, H.CancelToken = Dn, H.isCancel = Pt, H.VERSION = cn, H.toFormData = dt, H.AxiosError = z, H.Cancel = H.CanceledError, H.all = function(e) {
	return Promise.all(e);
}, H.spread = On, H.isAxiosError = kn, H.mergeConfig = Yt, H.AxiosHeaders = R, H.formToJSON = (e) => kt(L.isHTMLForm(e) ? new FormData(e) : e), H.getAdapter = yn.getAdapter, H.HttpStatusCode = An, H.default = H;
//#endregion
//#region src/services/api.js
var U = {
	enabled: !1,
	apiBaseUrl: "",
	wsUrl: "",
	livekitUrl: "",
	publicKey: "",
	sessionToken: "",
	refreshSession: null
};
function Mn({ apiBaseUrl: e = "", wsUrl: t = "", livekitUrl: n = "", publicKey: r = "", sessionToken: i = "", refreshSession: a = U.refreshSession } = {}) {
	let o = e ? e.replace(/\/$/, "") : "", s = t ? t.replace(/\/$/, "") : "", c = n ? n.replace(/\/$/, "") : "";
	U = {
		enabled: !!(r || i),
		apiBaseUrl: o,
		wsUrl: s,
		livekitUrl: c,
		publicKey: r,
		sessionToken: i,
		refreshSession: a
	}, o && (Pn.defaults.baseURL = o, In.defaults.baseURL = o);
}
function Nn() {
	return U;
}
var Pn = H.create({
	baseURL: "",
	headers: {
		"Content-Type": "application/json",
		"ngrok-skip-browser-warning": "true"
	}
});
Pn.interceptors.request.use((e) => {
	let t = localStorage.getItem("token");
	return t && (e.headers.Authorization = `Bearer ${t}`), e;
}, (e) => Promise.reject(e));
var Fn = (e) => {
	e.interceptors.response.use((e) => e, async (t) => {
		let n = t.config;
		if (t.response?.status === 401 && !n?._retry) {
			if (n._retry = !0, U.enabled) {
				if (typeof U.refreshSession == "function") try {
					let t = await U.refreshSession();
					if (t) return n.headers.Authorization = `Bearer ${t}`, e(n);
				} catch (e) {
					return Promise.reject(e);
				}
				return Promise.reject(t);
			}
			try {
				let t = localStorage.getItem("refresh");
				if (t) {
					let r = await H.post("/api/auth/refresh/", { refresh: t });
					if (r.data && r.data.access) return localStorage.setItem("token", r.data.access), n.headers.Authorization = `Bearer ${r.data.access}`, e(n);
				}
			} catch (e) {
				return U.enabled ? Promise.reject(e) : (localStorage.removeItem("token"), localStorage.removeItem("refresh"), window.location.href = "/login", Promise.reject(e));
			}
		}
		return Promise.reject(t);
	});
};
Fn(Pn);
var In = H.create({
	baseURL: "",
	headers: {
		"Content-Type": "application/json",
		"ngrok-skip-browser-warning": "true"
	}
}), Ln = null;
async function Rn() {
	let e = sessionStorage.getItem("huddle_session_token"), t = Number(sessionStorage.getItem("huddle_session_expires_at") || 0);
	return e && t > Date.now() + 3e4 ? e : (Ln ||= Pn.post("/api/auth/huddle-token/", {}).then((e) => {
		let t = e.data?.session_token, n = Number(e.data?.expires_in || 900);
		return t && (sessionStorage.setItem("huddle_session_token", t), sessionStorage.setItem("huddle_session_expires_at", String(Date.now() + n * 1e3))), t || null;
	}).catch(() => null).finally(() => {
		Ln = null;
	}), Ln);
}
In.interceptors.request.use(async (e) => {
	if (U.enabled) return U.publicKey && (e.headers["X-Api-Key"] = U.publicKey), U.sessionToken && (e.headers.Authorization = `Bearer ${U.sessionToken}`), e;
	let t = localStorage.getItem("token");
	if (t) {
		let n = await Rn();
		e.headers.Authorization = `Bearer ${n || t}`;
	}
	return e;
}, (e) => Promise.reject(e)), Fn(In);
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
var zn = /* @__PURE__ */ o(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.fragment");
	function r(e, n, r) {
		var i = null;
		if (r !== void 0 && (i = "" + r), n.key !== void 0 && (i = "" + n.key), "key" in n) for (var a in r = {}, n) a !== "key" && (r[a] = n[a]);
		else r = n;
		return n = r.ref, {
			$$typeof: t,
			type: e,
			key: i,
			ref: n === void 0 ? null : n,
			props: r
		};
	}
	e.Fragment = n, e.jsx = r, e.jsxs = r;
})), Bn = /* @__PURE__ */ o(((e, t) => {
	t.exports = zn();
})), W = /* @__PURE__ */ l(d(), 1);
function Vn(e) {
	return typeof e == "object" && !!e && "pathname" in e && "search" in e && "hash" in e && "state" in e && "key" in e;
}
function Hn(e = {}) {
	let { initialEntries: t = ["/"], initialIndex: n, v5Compat: r = !1 } = e, i;
	i = t.map((e, t) => u(e, typeof e == "string" ? null : e.state, t === 0 ? "default" : void 0, typeof e == "string" ? void 0 : e.mask));
	let a = c(n ?? i.length - 1), o = "POP", s = null;
	function c(e) {
		return Math.min(Math.max(e, 0), i.length - 1);
	}
	function l() {
		return i[a];
	}
	function u(e, t = null, n, r) {
		let a = Wn(i ? l().pathname : "/", e, t, n, r);
		return K(a.pathname.charAt(0) === "/", `relative pathnames are not supported in memory history: ${JSON.stringify(e)}`), a;
	}
	function d(e) {
		return typeof e == "string" ? e : Gn(e);
	}
	return {
		get index() {
			return a;
		},
		get action() {
			return o;
		},
		get location() {
			return l();
		},
		createHref: d,
		createURL(e) {
			return new URL(d(e), "http://localhost");
		},
		encodeLocation(e) {
			let t = typeof e == "string" ? Kn(e) : e;
			return {
				pathname: t.pathname || "",
				search: t.search || "",
				hash: t.hash || ""
			};
		},
		push(e, t) {
			o = "PUSH";
			let n = Vn(e) ? e : u(e, t);
			a += 1, i.splice(a, i.length, n), r && s && s({
				action: o,
				location: n,
				delta: 1
			});
		},
		replace(e, t) {
			o = "REPLACE";
			let n = Vn(e) ? e : u(e, t);
			i[a] = n, r && s && s({
				action: o,
				location: n,
				delta: 0
			});
		},
		go(e) {
			o = "POP";
			let t = c(a + e), n = i[t];
			a = t, s && s({
				action: o,
				location: n,
				delta: e
			});
		},
		listen(e) {
			return s = e, () => {
				s = null;
			};
		}
	};
}
function G(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function K(e, t) {
	if (!e) {
		typeof console < "u" && console.warn(t);
		try {
			throw Error(t);
		} catch {}
	}
}
function Un() {
	return Math.random().toString(36).substring(2, 10);
}
function Wn(e, t, n = null, r, i) {
	return {
		pathname: typeof e == "string" ? e : e.pathname,
		search: "",
		hash: "",
		...typeof t == "string" ? Kn(t) : t,
		state: n,
		key: t && t.key || r || Un(),
		mask: i
	};
}
function Gn({ pathname: e = "/", search: t = "", hash: n = "" }) {
	return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n), e;
}
function Kn(e) {
	let t = {};
	if (e) {
		let n = e.indexOf("#");
		n >= 0 && (t.hash = e.substring(n), e = e.substring(0, n));
		let r = e.indexOf("?");
		r >= 0 && (t.search = e.substring(r), e = e.substring(0, r)), e && (t.pathname = e);
	}
	return t;
}
function qn(e, t, n = "/") {
	return Jn(e, t, n, !1);
}
function Jn(e, t, n, r, i) {
	let a = pr((typeof t == "string" ? Kn(t) : t).pathname || "/", n);
	if (a == null) return null;
	let o = i ?? Xn(e), s = null, c = fr(a);
	for (let e = 0; s == null && e < o.length; ++e) s = lr(o[e], c, r);
	return s;
}
function Yn(e, t) {
	let { route: n, pathname: r, params: i } = e;
	return {
		id: n.id,
		pathname: r,
		params: i,
		data: t[n.id],
		loaderData: t[n.id],
		handle: n.handle
	};
}
function Xn(e) {
	let t = Zn(e);
	return $n(t), t;
}
function Zn(e, t = [], n = [], r = "", i = !1) {
	let a = (e, a, o = i, s) => {
		let c = {
			relativePath: s === void 0 ? e.path || "" : s,
			caseSensitive: e.caseSensitive === !0,
			childrenIndex: a,
			route: e
		};
		if (c.relativePath.startsWith("/")) {
			if (!c.relativePath.startsWith(r) && o) return;
			G(c.relativePath.startsWith(r), `Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), c.relativePath = c.relativePath.slice(r.length);
		}
		let l = Sr([r, c.relativePath]), u = n.concat(c);
		e.children && e.children.length > 0 && (G(e.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${l}".`), Zn(e.children, t, u, l, o)), !(e.path == null && !e.index) && t.push({
			path: l,
			score: sr(l, e.index),
			routesMeta: u
		});
	};
	return e.forEach((e, t) => {
		if (e.path === "" || !e.path?.includes("?")) a(e, t);
		else for (let n of Qn(e.path)) a(e, t, !0, n);
	}), t;
}
function Qn(e) {
	let t = e.split("/");
	if (t.length === 0) return [];
	let [n, ...r] = t, i = n.endsWith("?"), a = n.replace(/\?$/, "");
	if (r.length === 0) return i ? [a, ""] : [a];
	let o = Qn(r.join("/")), s = [];
	return s.push(...o.map((e) => e === "" ? a : [a, e].join("/"))), i && s.push(...o), s.map((t) => e.startsWith("/") && t === "" ? "/" : t);
}
function $n(e) {
	e.sort((e, t) => e.score === t.score ? cr(e.routesMeta.map((e) => e.childrenIndex), t.routesMeta.map((e) => e.childrenIndex)) : t.score - e.score);
}
var er = /^:[\w-]+$/, tr = 3, nr = 2, rr = 1, ir = 10, ar = -2, or = (e) => e === "*";
function sr(e, t) {
	let n = e.split("/"), r = n.length;
	return n.some(or) && (r += ar), t && (r += nr), n.filter((e) => !or(e)).reduce((e, t) => e + (er.test(t) ? tr : t === "" ? rr : ir), r);
}
function cr(e, t) {
	return e.length === t.length && e.slice(0, -1).every((e, n) => e === t[n]) ? e[e.length - 1] - t[t.length - 1] : 0;
}
function lr(e, t, n = !1) {
	let { routesMeta: r } = e, i = {}, a = "/", o = [];
	for (let e = 0; e < r.length; ++e) {
		let s = r[e], c = e === r.length - 1, l = a === "/" ? t : t.slice(a.length) || "/", u = ur({
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: c
		}, l), d = s.route;
		if (!u && c && n && !r[r.length - 1].route.index && (u = ur({
			path: s.relativePath,
			caseSensitive: s.caseSensitive,
			end: !1
		}, l)), !u) return null;
		Object.assign(i, u.params), o.push({
			params: i,
			pathname: Sr([a, u.pathname]),
			pathnameBase: wr(Sr([a, u.pathnameBase])),
			route: d
		}), u.pathnameBase !== "/" && (a = Sr([a, u.pathnameBase]));
	}
	return o;
}
function ur(e, t) {
	typeof e == "string" && (e = {
		path: e,
		caseSensitive: !1,
		end: !0
	});
	let [n, r] = dr(e.path, e.caseSensitive, e.end), i = t.match(n);
	if (!i) return null;
	let a = i[0], o = a.replace(/(.)\/+$/, "$1"), s = i.slice(1);
	return {
		params: r.reduce((e, { paramName: t, isOptional: n }, r) => {
			if (t === "*") {
				let e = s[r] || "";
				o = a.slice(0, a.length - e.length).replace(/(.)\/+$/, "$1");
			}
			let i = s[r];
			return n && !i ? e[t] = void 0 : e[t] = (i || "").replace(/%2F/g, "/"), e;
		}, {}),
		pathname: a,
		pathnameBase: o,
		pattern: e
	};
}
function dr(e, t = !1, n = !0) {
	K(e === "*" || !e.endsWith("*") || e.endsWith("/*"), `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`);
	let r = [], i = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (e, t, n, i, a) => {
		if (r.push({
			paramName: t,
			isOptional: n != null
		}), n) {
			let t = a.charAt(i + e.length);
			return t && t !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
		}
		return "/([^\\/]+)";
	}).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
	return e.endsWith("*") ? (r.push({ paramName: "*" }), i += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? i += "\\/*$" : e !== "" && e !== "/" && (i += "(?:(?=\\/|$))"), [new RegExp(i, t ? void 0 : "i"), r];
}
function fr(e) {
	try {
		return e.split("/").map((e) => decodeURIComponent(e).replace(/\//g, "%2F")).join("/");
	} catch (t) {
		return K(!1, `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`), e;
	}
}
function pr(e, t) {
	if (t === "/") return e;
	if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
	let n = t.endsWith("/") ? t.length - 1 : t.length, r = e.charAt(n);
	return r && r !== "/" ? null : e.slice(n) || "/";
}
var mr = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
function hr(e, t = "/") {
	let { pathname: n, search: r = "", hash: i = "" } = typeof e == "string" ? Kn(e) : e, a;
	return n ? (n = xr(n), a = n.startsWith("/") ? gr(n.substring(1), "/") : gr(n, t)) : a = t, {
		pathname: a,
		search: Tr(r),
		hash: Er(i)
	};
}
function gr(e, t) {
	let n = Cr(t).split("/");
	return e.split("/").forEach((e) => {
		e === ".." ? n.length > 1 && n.pop() : e !== "." && n.push(e);
	}), n.length > 1 ? n.join("/") : "/";
}
function _r(e, t, n, r) {
	return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function vr(e) {
	return e.filter((e, t) => t === 0 || e.route.path && e.route.path.length > 0);
}
function yr(e) {
	let t = vr(e);
	return t.map((e, n) => n === t.length - 1 ? e.pathname : e.pathnameBase);
}
function br(e, t, n, r = !1) {
	let i;
	typeof e == "string" ? i = Kn(e) : (i = { ...e }, G(!i.pathname || !i.pathname.includes("?"), _r("?", "pathname", "search", i)), G(!i.pathname || !i.pathname.includes("#"), _r("#", "pathname", "hash", i)), G(!i.search || !i.search.includes("#"), _r("#", "search", "hash", i)));
	let a = e === "" || i.pathname === "", o = a ? "/" : i.pathname, s;
	if (o == null) s = n;
	else {
		let e = t.length - 1;
		if (!r && o.startsWith("..")) {
			let t = o.split("/");
			for (; t[0] === "..";) t.shift(), --e;
			i.pathname = t.join("/");
		}
		s = e >= 0 ? t[e] : "/";
	}
	let c = hr(i, s), l = o && o !== "/" && o.endsWith("/"), u = (a || o === ".") && n.endsWith("/");
	return !c.pathname.endsWith("/") && (l || u) && (c.pathname += "/"), c;
}
var xr = (e) => e.replace(/\/\/+/g, "/"), Sr = (e) => xr(e.join("/")), Cr = (e) => e.replace(/\/+$/, ""), wr = (e) => Cr(e).replace(/^\/*/, "/"), Tr = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, Er = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, Dr = class {
	constructor(e, t, n, r = !1) {
		this.status = e, this.statusText = t || "", this.internal = r, n instanceof Error ? (this.data = n.toString(), this.error = n) : this.data = n;
	}
};
function Or(e) {
	return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
function kr(e) {
	return Sr(e.map((e) => e.route.path).filter(Boolean)) || "/";
}
var Ar = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
function jr(e, t) {
	let n = e;
	if (typeof n != "string" || !mr.test(n)) return {
		absoluteURL: void 0,
		isExternal: !1,
		to: n
	};
	let r = n, i = !1;
	if (Ar) try {
		let e = new URL(window.location.href), r = n.startsWith("//") ? new URL(e.protocol + n) : new URL(n), a = pr(r.pathname, t);
		r.origin === e.origin && a != null ? n = a + r.search + r.hash : i = !0;
	} catch {
		K(!1, `<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`);
	}
	return {
		absoluteURL: r,
		isExternal: i,
		to: n
	};
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Mr = [
	"POST",
	"PUT",
	"PATCH",
	"DELETE"
];
new Set(Mr);
var Nr = ["GET", ...Mr];
new Set(Nr);
var Pr = W.createContext(null);
Pr.displayName = "DataRouter";
var Fr = W.createContext(null);
Fr.displayName = "DataRouterState";
var Ir = W.createContext(!1);
function Lr() {
	return W.useContext(Ir);
}
var Rr = W.createContext({ isTransitioning: !1 });
Rr.displayName = "ViewTransition";
var zr = W.createContext(/* @__PURE__ */ new Map());
zr.displayName = "Fetchers";
var Br = W.createContext(null);
Br.displayName = "Await";
var q = W.createContext(null);
q.displayName = "Navigation";
var Vr = W.createContext(null);
Vr.displayName = "Location";
var Hr = W.createContext({
	outlet: null,
	matches: [],
	isDataRoute: !1
});
Hr.displayName = "Route";
var Ur = W.createContext(null);
Ur.displayName = "RouteError";
var Wr = "REACT_ROUTER_ERROR", Gr = "REDIRECT", Kr = "ROUTE_ERROR_RESPONSE";
function qr(e) {
	if (e.startsWith(`${Wr}:${Gr}:{`)) try {
		let t = JSON.parse(e.slice(28));
		if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean") return t;
	} catch {}
}
function Jr(e) {
	if (e.startsWith(`${Wr}:${Kr}:{`)) try {
		let t = JSON.parse(e.slice(40));
		if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string") return new Dr(t.status, t.statusText, t.data);
	} catch {}
}
function Yr(e, { relative: t } = {}) {
	G(Xr(), "useHref() may be used only in the context of a <Router> component.");
	let { basename: n, navigator: r } = W.useContext(q), { hash: i, pathname: a, search: o } = ni(e, { relative: t }), s = a;
	return n !== "/" && (s = a === "/" ? n : Sr([n, a])), r.createHref({
		pathname: s,
		search: o,
		hash: i
	});
}
function Xr() {
	return W.useContext(Vr) != null;
}
function J() {
	return G(Xr(), "useLocation() may be used only in the context of a <Router> component."), W.useContext(Vr).location;
}
var Zr = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Qr(e) {
	W.useContext(q).static || W.useLayoutEffect(e);
}
function $r() {
	let { isDataRoute: e } = W.useContext(Hr);
	return e ? xi() : ei();
}
function ei() {
	G(Xr(), "useNavigate() may be used only in the context of a <Router> component.");
	let e = W.useContext(Pr), { basename: t, navigator: n } = W.useContext(q), { matches: r } = W.useContext(Hr), { pathname: i } = J(), a = JSON.stringify(yr(r)), o = W.useRef(!1);
	return Qr(() => {
		o.current = !0;
	}), W.useCallback((r, s = {}) => {
		if (K(o.current, Zr), !o.current) return;
		if (typeof r == "number") {
			n.go(r);
			return;
		}
		let c = br(r, JSON.parse(a), i, s.relative === "path");
		e == null && t !== "/" && (c.pathname = c.pathname === "/" ? t : Sr([t, c.pathname])), (s.replace ? n.replace : n.push)(c, s.state, s);
	}, [
		t,
		n,
		a,
		i,
		e
	]);
}
W.createContext(null);
function ti() {
	let { matches: e } = W.useContext(Hr);
	return e[e.length - 1]?.params ?? {};
}
function ni(e, { relative: t } = {}) {
	let { matches: n } = W.useContext(Hr), { pathname: r } = J(), i = JSON.stringify(yr(n));
	return W.useMemo(() => br(e, JSON.parse(i), r, t === "path"), [
		e,
		i,
		r,
		t
	]);
}
function ri(e, t) {
	return ii(e, t);
}
function ii(e, t, n) {
	G(Xr(), "useRoutes() may be used only in the context of a <Router> component.");
	let { navigator: r } = W.useContext(q), { matches: i } = W.useContext(Hr), a = i[i.length - 1], o = a ? a.params : {}, s = a ? a.pathname : "/", c = a ? a.pathnameBase : "/", l = a && a.route;
	{
		let e = l && l.path || "";
		Ci(s, !l || e.endsWith("*") || e.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e === "/" ? "*" : `${e}/*`}">.`);
	}
	let u = J(), d;
	if (t) {
		let e = typeof t == "string" ? Kn(t) : t;
		G(c === "/" || e.pathname?.startsWith(c), `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`), d = e;
	} else d = u;
	let f = d.pathname || "/", p = f;
	if (c !== "/") {
		let e = c.replace(/^\//, "").split("/");
		p = "/" + f.replace(/^\//, "").split("/").slice(e.length).join("/");
	}
	let m = n && n.state.matches.length ? n.state.matches.map((e) => Object.assign(e, { route: n.manifest[e.route.id] || e.route })) : qn(e, { pathname: p });
	K(l || m != null, `No routes matched location "${d.pathname}${d.search}${d.hash}" `), K(m == null || m[m.length - 1].route.element !== void 0 || m[m.length - 1].route.Component !== void 0 || m[m.length - 1].route.lazy !== void 0, `Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);
	let h = di(m && m.map((e) => Object.assign({}, e, {
		params: Object.assign({}, o, e.params),
		pathname: Sr([c, r.encodeLocation ? r.encodeLocation(e.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : e.pathname]),
		pathnameBase: e.pathnameBase === "/" ? c : Sr([c, r.encodeLocation ? r.encodeLocation(e.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : e.pathnameBase])
	})), i, n);
	return t && h ? /* @__PURE__ */ W.createElement(Vr.Provider, { value: {
		location: {
			pathname: "/",
			search: "",
			hash: "",
			state: null,
			key: "default",
			mask: void 0,
			...d
		},
		navigationType: "POP"
	} }, h) : h;
}
function ai() {
	let e = bi(), t = Or(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e), n = e instanceof Error ? e.stack : null, r = "rgba(200,200,200, 0.5)", i = {
		padding: "0.5rem",
		backgroundColor: r
	}, a = {
		padding: "2px 4px",
		backgroundColor: r
	}, o = null;
	return console.error("Error handled by React Router default ErrorBoundary:", e), o = /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ W.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ W.createElement("code", { style: a }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ W.createElement("code", { style: a }, "errorElement"), " prop on your route.")), /* @__PURE__ */ W.createElement(W.Fragment, null, /* @__PURE__ */ W.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ W.createElement("h3", { style: { fontStyle: "italic" } }, t), n ? /* @__PURE__ */ W.createElement("pre", { style: i }, n) : null, o);
}
var oi = /* @__PURE__ */ W.createElement(ai, null), si = class extends W.Component {
	constructor(e) {
		super(e), this.state = {
			location: e.location,
			revalidation: e.revalidation,
			error: e.error
		};
	}
	static getDerivedStateFromError(e) {
		return { error: e };
	}
	static getDerivedStateFromProps(e, t) {
		return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
			error: e.error,
			location: e.location,
			revalidation: e.revalidation
		} : {
			error: e.error === void 0 ? t.error : e.error,
			location: t.location,
			revalidation: e.revalidation || t.revalidation
		};
	}
	componentDidCatch(e, t) {
		this.props.onError ? this.props.onError(e, t) : console.error("React Router caught the following error during render", e);
	}
	render() {
		let e = this.state.error;
		if (this.context && typeof e == "object" && e && "digest" in e && typeof e.digest == "string") {
			let t = Jr(e.digest);
			t && (e = t);
		}
		let t = e === void 0 ? this.props.children : /* @__PURE__ */ W.createElement(Hr.Provider, { value: this.props.routeContext }, /* @__PURE__ */ W.createElement(Ur.Provider, {
			value: e,
			children: this.props.component
		}));
		return this.context ? /* @__PURE__ */ W.createElement(li, { error: e }, t) : t;
	}
};
si.contextType = Ir;
var ci = /* @__PURE__ */ new WeakMap();
function li({ children: e, error: t }) {
	let { basename: n } = W.useContext(q);
	if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
		let e = qr(t.digest);
		if (e) {
			let r = ci.get(t);
			if (r) throw r;
			let i = jr(e.location, n);
			if (Ar && !ci.get(t)) if (i.isExternal || e.reloadDocument) window.location.href = i.absoluteURL || i.to;
			else {
				let n = Promise.resolve().then(() => window.__reactRouterDataRouter.navigate(i.to, { replace: e.replace }));
				throw ci.set(t, n), n;
			}
			return /* @__PURE__ */ W.createElement("meta", {
				httpEquiv: "refresh",
				content: `0;url=${i.absoluteURL || i.to}`
			});
		}
	}
	return e;
}
function ui({ routeContext: e, match: t, children: n }) {
	let r = W.useContext(Pr);
	return r && r.static && r.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = t.route.id), /* @__PURE__ */ W.createElement(Hr.Provider, { value: e }, n);
}
function di(e, t = [], n) {
	let r = n?.state;
	if (e == null) {
		if (!r) return null;
		if (r.errors) e = r.matches;
		else if (t.length === 0 && !r.initialized && r.matches.length > 0) e = r.matches;
		else return null;
	}
	let i = e, a = r?.errors;
	if (a != null) {
		let e = i.findIndex((e) => e.route.id && a?.[e.route.id] !== void 0);
		G(e >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(a).join(",")}`), i = i.slice(0, Math.min(i.length, e + 1));
	}
	let o = !1, s = -1;
	if (n && r) {
		o = r.renderFallback;
		for (let e = 0; e < i.length; e++) {
			let t = i[e];
			if ((t.route.HydrateFallback || t.route.hydrateFallbackElement) && (s = e), t.route.id) {
				let { loaderData: e, errors: a } = r, c = t.route.loader && !e.hasOwnProperty(t.route.id) && (!a || a[t.route.id] === void 0);
				if (t.route.lazy || c) {
					n.isStatic && (o = !0), i = s >= 0 ? i.slice(0, s + 1) : [i[0]];
					break;
				}
			}
		}
	}
	let c = n?.onError, l = r && c ? (e, t) => {
		c(e, {
			location: r.location,
			params: r.matches?.[0]?.params ?? {},
			pattern: kr(r.matches),
			errorInfo: t
		});
	} : void 0;
	return i.reduceRight((e, n, c) => {
		let u, d = !1, f = null, p = null;
		r && (u = a && n.route.id ? a[n.route.id] : void 0, f = n.route.errorElement || oi, o && (s < 0 && c === 0 ? (Ci("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), d = !0, p = null) : s === c && (d = !0, p = n.route.hydrateFallbackElement || null)));
		let m = t.concat(i.slice(0, c + 1)), h = () => {
			let t;
			return t = u ? f : d ? p : n.route.Component ? /* @__PURE__ */ W.createElement(n.route.Component, null) : n.route.element ? n.route.element : e, /* @__PURE__ */ W.createElement(ui, {
				match: n,
				routeContext: {
					outlet: e,
					matches: m,
					isDataRoute: r != null
				},
				children: t
			});
		};
		return r && (n.route.ErrorBoundary || n.route.errorElement || c === 0) ? /* @__PURE__ */ W.createElement(si, {
			location: r.location,
			revalidation: r.revalidation,
			component: f,
			error: u,
			children: h(),
			routeContext: {
				outlet: null,
				matches: m,
				isDataRoute: !0
			},
			onError: l
		}) : h();
	}, null);
}
function fi(e) {
	return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function pi(e) {
	let t = W.useContext(Pr);
	return G(t, fi(e)), t;
}
function mi(e) {
	let t = W.useContext(Fr);
	return G(t, fi(e)), t;
}
function hi(e) {
	let t = W.useContext(Hr);
	return G(t, fi(e)), t;
}
function gi(e) {
	let t = hi(e), n = t.matches[t.matches.length - 1];
	return G(n.route.id, `${e} can only be used on routes that contain a unique "id"`), n.route.id;
}
function _i() {
	return gi("useRouteId");
}
function vi() {
	let e = mi("useNavigation");
	return W.useMemo(() => {
		let { matches: t, historyAction: n, ...r } = e.navigation;
		return r;
	}, [e.navigation]);
}
function yi() {
	let { matches: e, loaderData: t } = mi("useMatches");
	return W.useMemo(() => e.map((e) => Yn(e, t)), [e, t]);
}
function bi() {
	let e = W.useContext(Ur), t = mi("useRouteError"), n = gi("useRouteError");
	return e === void 0 ? t.errors?.[n] : e;
}
function xi() {
	let { router: e } = pi("useNavigate"), t = gi("useNavigate"), n = W.useRef(!1);
	return Qr(() => {
		n.current = !0;
	}), W.useCallback(async (r, i = {}) => {
		K(n.current, Zr), n.current && (typeof r == "number" ? await e.navigate(r) : await e.navigate(r, {
			fromRouteId: t,
			...i
		}));
	}, [e, t]);
}
var Si = {};
function Ci(e, t, n) {
	!t && !Si[e] && (Si[e] = !0, K(!1, n));
}
W.memo(wi);
function wi({ routes: e, manifest: t, future: n, state: r, isStatic: i, onError: a }) {
	return ii(e, void 0, {
		manifest: t,
		state: r,
		isStatic: i,
		onError: a,
		future: n
	});
}
function Ti({ basename: e, children: t, initialEntries: n, initialIndex: r, useTransitions: i }) {
	let a = W.useRef();
	a.current ??= Hn({
		initialEntries: n,
		initialIndex: r,
		v5Compat: !0
	});
	let o = a.current, [s, c] = W.useState({
		action: o.action,
		location: o.location
	}), l = W.useCallback((e) => {
		i === !1 ? c(e) : W.startTransition(() => c(e));
	}, [i]);
	return W.useLayoutEffect(() => o.listen(l), [o, l]), /* @__PURE__ */ W.createElement(Oi, {
		basename: e,
		children: t,
		location: s.location,
		navigationType: s.action,
		navigator: o,
		useTransitions: i
	});
}
function Ei({ to: e, replace: t, state: n, relative: r }) {
	G(Xr(), "<Navigate> may be used only in the context of a <Router> component.");
	let { static: i } = W.useContext(q);
	K(!i, "<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.");
	let { matches: a } = W.useContext(Hr), { pathname: o } = J(), s = $r(), c = br(e, yr(a), o, r === "path"), l = JSON.stringify(c);
	return W.useEffect(() => {
		s(JSON.parse(l), {
			replace: t,
			state: n,
			relative: r
		});
	}, [
		s,
		l,
		r,
		t,
		n
	]), null;
}
function Di(e) {
	G(!1, "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.");
}
function Oi({ basename: e = "/", children: t = null, location: n, navigationType: r = "POP", navigator: i, static: a = !1, useTransitions: o }) {
	G(!Xr(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
	let s = e.replace(/^\/*/, "/"), c = W.useMemo(() => ({
		basename: s,
		navigator: i,
		static: a,
		useTransitions: o,
		future: {}
	}), [
		s,
		i,
		a,
		o
	]);
	typeof n == "string" && (n = Kn(n));
	let { pathname: l = "/", search: u = "", hash: d = "", state: f = null, key: p = "default", mask: m } = n, h = W.useMemo(() => {
		let e = pr(l, s);
		return e == null ? null : {
			location: {
				pathname: e,
				search: u,
				hash: d,
				state: f,
				key: p,
				mask: m
			},
			navigationType: r
		};
	}, [
		s,
		l,
		u,
		d,
		f,
		p,
		r,
		m
	]);
	return K(h != null, `<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`), h == null ? null : /* @__PURE__ */ W.createElement(q.Provider, { value: c }, /* @__PURE__ */ W.createElement(Vr.Provider, {
		children: t,
		value: h
	}));
}
function ki({ children: e, location: t }) {
	return ri(Ai(e), t);
}
W.Component;
function Ai(e, t = []) {
	let n = [];
	return W.Children.forEach(e, (e, r) => {
		if (!W.isValidElement(e)) return;
		let i = [...t, r];
		if (e.type === W.Fragment) {
			n.push.apply(n, Ai(e.props.children, i));
			return;
		}
		G(e.type === Di, `[${typeof e.type == "string" ? e.type : e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`), G(!e.props.index || !e.props.children, "An index route cannot have child routes.");
		let a = {
			id: e.props.id || i.join("-"),
			caseSensitive: e.props.caseSensitive,
			element: e.props.element,
			Component: e.props.Component,
			index: e.props.index,
			path: e.props.path,
			middleware: e.props.middleware,
			loader: e.props.loader,
			action: e.props.action,
			hydrateFallbackElement: e.props.hydrateFallbackElement,
			HydrateFallback: e.props.HydrateFallback,
			errorElement: e.props.errorElement,
			ErrorBoundary: e.props.ErrorBoundary,
			hasErrorBoundary: e.props.hasErrorBoundary === !0 || e.props.ErrorBoundary != null || e.props.errorElement != null,
			shouldRevalidate: e.props.shouldRevalidate,
			handle: e.props.handle,
			lazy: e.props.lazy
		};
		e.props.children && (a.children = Ai(e.props.children, i)), n.push(a);
	}), n;
}
var ji = "get", Mi = "application/x-www-form-urlencoded";
function Ni(e) {
	return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function Pi(e) {
	return Ni(e) && e.tagName.toLowerCase() === "button";
}
function Fi(e) {
	return Ni(e) && e.tagName.toLowerCase() === "form";
}
function Ii(e) {
	return Ni(e) && e.tagName.toLowerCase() === "input";
}
function Li(e) {
	return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Ri(e, t) {
	return e.button === 0 && (!t || t === "_self") && !Li(e);
}
function zi(e = "") {
	return new URLSearchParams(typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams ? e : Object.keys(e).reduce((t, n) => {
		let r = e[n];
		return t.concat(Array.isArray(r) ? r.map((e) => [n, e]) : [[n, r]]);
	}, []));
}
function Bi(e, t) {
	let n = zi(e);
	return t && t.forEach((e, r) => {
		n.has(r) || t.getAll(r).forEach((e) => {
			n.append(r, e);
		});
	}), n;
}
var Vi = null;
function Hi() {
	if (Vi === null) try {
		new FormData(document.createElement("form"), 0), Vi = !1;
	} catch {
		Vi = !0;
	}
	return Vi;
}
var Ui = /* @__PURE__ */ new Set([
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
]);
function Wi(e) {
	return e != null && !Ui.has(e) ? (K(!1, `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Mi}"`), null) : e;
}
function Gi(e, t) {
	let n, r, i, a, o;
	if (Fi(e)) {
		let o = e.getAttribute("action");
		r = o ? pr(o, t) : null, n = e.getAttribute("method") || ji, i = Wi(e.getAttribute("enctype")) || Mi, a = new FormData(e);
	} else if (Pi(e) || Ii(e) && (e.type === "submit" || e.type === "image")) {
		let o = e.form;
		if (o == null) throw Error("Cannot submit a <button> or <input type=\"submit\"> without a <form>");
		let s = e.getAttribute("formaction") || o.getAttribute("action");
		if (r = s ? pr(s, t) : null, n = e.getAttribute("formmethod") || o.getAttribute("method") || ji, i = Wi(e.getAttribute("formenctype")) || Wi(o.getAttribute("enctype")) || Mi, a = new FormData(o, e), !Hi()) {
			let { name: t, type: n, value: r } = e;
			if (n === "image") {
				let e = t ? `${t}.` : "";
				a.append(`${e}x`, "0"), a.append(`${e}y`, "0");
			} else t && a.append(t, r);
		}
	} else if (Ni(e)) throw Error("Cannot submit element that is not <form>, <button>, or <input type=\"submit|image\">");
	else n = ji, r = null, i = Mi, o = e;
	return a && i === "text/plain" && (o = a, a = void 0), {
		action: r,
		method: n.toLowerCase(),
		encType: i,
		formData: a,
		body: o
	};
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Ki = {
	"&": "\\u0026",
	">": "\\u003e",
	"<": "\\u003c",
	"\u2028": "\\u2028",
	"\u2029": "\\u2029"
}, qi = /[&><\u2028\u2029]/g;
function Ji(e) {
	return e.replace(qi, (e) => Ki[e]);
}
function Yi(e, t) {
	if (e === !1 || e == null) throw Error(t);
}
function Xi(e, t, n, r) {
	let i = typeof e == "string" ? new URL(e, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : e;
	return n ? i.pathname.endsWith("/") ? i.pathname = `${i.pathname}_.${r}` : i.pathname = `${i.pathname}.${r}` : i.pathname === "/" ? i.pathname = `_root.${r}` : t && pr(i.pathname, t) === "/" ? i.pathname = `${Cr(t)}/_root.${r}` : i.pathname = `${Cr(i.pathname)}.${r}`, i;
}
async function Zi(e, t) {
	if (e.id in t) return t[e.id];
	try {
		let n = await import(
			/* @vite-ignore */
			/* webpackIgnore: true */
			e.module
);
		return t[e.id] = n, n;
	} catch (t) {
		return console.error(`Error loading route module \`${e.module}\`, reloading page...`), console.error(t), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {});
	}
}
function Qi(e) {
	return e != null && typeof e.page == "string";
}
function $i(e) {
	return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function ea(e, t, n) {
	return aa((await Promise.all(e.map(async (e) => {
		let r = t.routes[e.route.id];
		if (r) {
			let e = await Zi(r, n);
			return e.links ? e.links() : [];
		}
		return [];
	}))).flat(1).filter($i).filter((e) => e.rel === "stylesheet" || e.rel === "preload").map((e) => e.rel === "stylesheet" ? {
		...e,
		rel: "prefetch",
		as: "style"
	} : {
		...e,
		rel: "prefetch"
	}));
}
function ta(e, t, n, r, i, a) {
	let o = (e, t) => n[t] ? e.route.id !== n[t].route.id : !0, s = (e, t) => n[t].pathname !== e.pathname || n[t].route.path?.endsWith("*") && n[t].params["*"] !== e.params["*"];
	return a === "assets" ? t.filter((e, t) => o(e, t) || s(e, t)) : a === "data" ? t.filter((t, a) => {
		let c = r.routes[t.route.id];
		if (!c || !c.hasLoader) return !1;
		if (o(t, a) || s(t, a)) return !0;
		if (t.route.shouldRevalidate) {
			let r = t.route.shouldRevalidate({
				currentUrl: new URL(i.pathname + i.search + i.hash, window.origin),
				currentParams: n[0]?.params || {},
				nextUrl: new URL(e, window.origin),
				nextParams: t.params,
				defaultShouldRevalidate: !0
			});
			if (typeof r == "boolean") return r;
		}
		return !0;
	}) : [];
}
function na(e, t, { includeHydrateFallback: n } = {}) {
	return ra(e.map((e) => {
		let r = t.routes[e.route.id];
		if (!r) return [];
		let i = [r.module];
		return r.clientActionModule && (i = i.concat(r.clientActionModule)), r.clientLoaderModule && (i = i.concat(r.clientLoaderModule)), n && r.hydrateFallbackModule && (i = i.concat(r.hydrateFallbackModule)), r.imports && (i = i.concat(r.imports)), i;
	}).flat(1));
}
function ra(e) {
	return [...new Set(e)];
}
function ia(e) {
	let t = {}, n = Object.keys(e).sort();
	for (let r of n) t[r] = e[r];
	return t;
}
function aa(e, t) {
	let n = /* @__PURE__ */ new Set(), r = new Set(t);
	return e.reduce((e, i) => {
		if (t && !Qi(i) && i.as === "script" && i.href && r.has(i.href)) return e;
		let a = JSON.stringify(ia(i));
		return n.has(a) || (n.add(a), e.push({
			key: a,
			link: i
		})), e;
	}, []);
}
function oa() {
	let e = W.useContext(Pr);
	return Yi(e, "You must render this element inside a <DataRouterContext.Provider> element"), e;
}
function sa() {
	let e = W.useContext(Fr);
	return Yi(e, "You must render this element inside a <DataRouterStateContext.Provider> element"), e;
}
var ca = W.createContext(void 0);
ca.displayName = "FrameworkContext";
function la() {
	let e = W.useContext(ca);
	return Yi(e, "You must render this element inside a <HydratedRouter> element"), e;
}
function ua(e, t) {
	let n = W.useContext(ca), [r, i] = W.useState(!1), [a, o] = W.useState(!1), { onFocus: s, onBlur: c, onMouseEnter: l, onMouseLeave: u, onTouchStart: d } = t, f = W.useRef(null);
	W.useEffect(() => {
		if (e === "render" && o(!0), e === "viewport") {
			let e = new IntersectionObserver((e) => {
				e.forEach((e) => {
					o(e.isIntersecting);
				});
			}, { threshold: .5 });
			return f.current && e.observe(f.current), () => {
				e.disconnect();
			};
		}
	}, [e]), W.useEffect(() => {
		if (r) {
			let e = setTimeout(() => {
				o(!0);
			}, 100);
			return () => {
				clearTimeout(e);
			};
		}
	}, [r]);
	let p = () => {
		i(!0);
	}, m = () => {
		i(!1), o(!1);
	};
	return n ? e === "intent" ? [
		a,
		f,
		{
			onFocus: da(s, p),
			onBlur: da(c, m),
			onMouseEnter: da(l, p),
			onMouseLeave: da(u, m),
			onTouchStart: da(d, p)
		}
	] : [
		a,
		f,
		{}
	] : [
		!1,
		f,
		{}
	];
}
function da(e, t) {
	return (n) => {
		e && e(n), n.defaultPrevented || t(n);
	};
}
function fa({ page: e, ...t }) {
	let n = Lr(), { router: r } = oa(), i = W.useMemo(() => qn(r.routes, e, r.basename), [
		r.routes,
		e,
		r.basename
	]);
	return i ? n ? /* @__PURE__ */ W.createElement(ma, {
		page: e,
		matches: i,
		...t
	}) : /* @__PURE__ */ W.createElement(ha, {
		page: e,
		matches: i,
		...t
	}) : null;
}
function pa(e) {
	let { manifest: t, routeModules: n } = la(), [r, i] = W.useState([]);
	return W.useEffect(() => {
		let r = !1;
		return ea(e, t, n).then((e) => {
			r || i(e);
		}), () => {
			r = !0;
		};
	}, [
		e,
		t,
		n
	]), r;
}
function ma({ page: e, matches: t, ...n }) {
	let r = J(), { future: i } = la(), { basename: a } = oa(), o = W.useMemo(() => {
		if (e === r.pathname + r.search + r.hash) return [];
		let n = Xi(e, a, i.unstable_trailingSlashAwareDataRequests, "rsc"), o = !1, s = [];
		for (let e of t) typeof e.route.shouldRevalidate == "function" ? o = !0 : s.push(e.route.id);
		return o && s.length > 0 && n.searchParams.set("_routes", s.join(",")), [n.pathname + n.search];
	}, [
		a,
		i.unstable_trailingSlashAwareDataRequests,
		e,
		r,
		t
	]);
	return /* @__PURE__ */ W.createElement(W.Fragment, null, o.map((e) => /* @__PURE__ */ W.createElement("link", {
		key: e,
		rel: "prefetch",
		as: "fetch",
		href: e,
		...n
	})));
}
function ha({ page: e, matches: t, ...n }) {
	let r = J(), { future: i, manifest: a, routeModules: o } = la(), { basename: s } = oa(), { loaderData: c, matches: l } = sa(), u = W.useMemo(() => ta(e, t, l, a, r, "data"), [
		e,
		t,
		l,
		a,
		r
	]), d = W.useMemo(() => ta(e, t, l, a, r, "assets"), [
		e,
		t,
		l,
		a,
		r
	]), f = W.useMemo(() => {
		if (e === r.pathname + r.search + r.hash) return [];
		let n = /* @__PURE__ */ new Set(), l = !1;
		if (t.forEach((e) => {
			let t = a.routes[e.route.id];
			!t || !t.hasLoader || (!u.some((t) => t.route.id === e.route.id) && e.route.id in c && o[e.route.id]?.shouldRevalidate || t.hasClientLoader ? l = !0 : n.add(e.route.id));
		}), n.size === 0) return [];
		let d = Xi(e, s, i.unstable_trailingSlashAwareDataRequests, "data");
		return l && n.size > 0 && d.searchParams.set("_routes", t.filter((e) => n.has(e.route.id)).map((e) => e.route.id).join(",")), [d.pathname + d.search];
	}, [
		s,
		i.unstable_trailingSlashAwareDataRequests,
		c,
		r,
		a,
		u,
		t,
		e,
		o
	]), p = W.useMemo(() => na(d, a), [d, a]), m = pa(d);
	return /* @__PURE__ */ W.createElement(W.Fragment, null, f.map((e) => /* @__PURE__ */ W.createElement("link", {
		key: e,
		rel: "prefetch",
		as: "fetch",
		href: e,
		...n
	})), p.map((e) => /* @__PURE__ */ W.createElement("link", {
		key: e,
		rel: "modulepreload",
		href: e,
		...n
	})), m.map(({ key: e, link: t }) => /* @__PURE__ */ W.createElement("link", {
		key: e,
		nonce: n.nonce,
		...t,
		crossOrigin: t.crossOrigin ?? n.crossOrigin
	})));
}
function ga(...e) {
	return (t) => {
		e.forEach((e) => {
			typeof e == "function" ? e(t) : e != null && (e.current = t);
		});
	};
}
W.Component;
var _a = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0;
try {
	_a && (window.__reactRouterVersion = "7.15.1");
} catch {}
function va({ basename: e, children: t, history: n, useTransitions: r }) {
	let [i, a] = W.useState({
		action: n.action,
		location: n.location
	}), o = W.useCallback((e) => {
		r === !1 ? a(e) : W.startTransition(() => a(e));
	}, [r]);
	return W.useLayoutEffect(() => n.listen(o), [n, o]), /* @__PURE__ */ W.createElement(Oi, {
		basename: e,
		children: t,
		location: i.location,
		navigationType: i.action,
		navigator: n,
		useTransitions: r
	});
}
va.displayName = "unstable_HistoryRouter";
var ya = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i, ba = W.forwardRef(function({ onClick: e, discover: t = "render", prefetch: n = "none", relative: r, reloadDocument: i, replace: a, mask: o, state: s, target: c, to: l, preventScrollReset: u, viewTransition: d, defaultShouldRevalidate: f, ...p }, m) {
	let { basename: h, navigator: g, useTransitions: _ } = W.useContext(q), v = typeof l == "string" && ya.test(l), y = jr(l, h);
	l = y.to;
	let b = Yr(l, { relative: r }), x = J(), S = null;
	if (o) {
		let e = br(o, [], x.mask ? x.mask.pathname : "/", !0);
		h !== "/" && (e.pathname = e.pathname === "/" ? h : Sr([h, e.pathname])), S = g.createHref(e);
	}
	let [C, w, T] = ua(n, p), E = Da(l, {
		replace: a,
		mask: o,
		state: s,
		target: c,
		preventScrollReset: u,
		relative: r,
		viewTransition: d,
		defaultShouldRevalidate: f,
		useTransitions: _
	});
	function D(t) {
		e && e(t), t.defaultPrevented || E(t);
	}
	let O = !(y.isExternal || i), k = /* @__PURE__ */ W.createElement("a", {
		...p,
		...T,
		href: (O ? S : void 0) || y.absoluteURL || b,
		onClick: O ? D : e,
		ref: ga(m, w),
		target: c,
		"data-discover": !v && t === "render" ? "true" : void 0
	});
	return C && !v ? /* @__PURE__ */ W.createElement(W.Fragment, null, k, /* @__PURE__ */ W.createElement(fa, { page: b })) : k;
});
ba.displayName = "Link";
var xa = W.forwardRef(function({ "aria-current": e = "page", caseSensitive: t = !1, className: n = "", end: r = !1, style: i, to: a, viewTransition: o, children: s, ...c }, l) {
	let u = ni(a, { relative: c.relative }), d = J(), f = W.useContext(Fr), { navigator: p, basename: m } = W.useContext(q), h = f != null && Ra(u) && o === !0, g = p.encodeLocation ? p.encodeLocation(u).pathname : u.pathname, _ = d.pathname, v = f && f.navigation && f.navigation.location ? f.navigation.location.pathname : null;
	t || (_ = _.toLowerCase(), v = v ? v.toLowerCase() : null, g = g.toLowerCase()), v && m && (v = pr(v, m) || v);
	let y = g !== "/" && g.endsWith("/") ? g.length - 1 : g.length, b = _ === g || !r && _.startsWith(g) && _.charAt(y) === "/", x = v != null && (v === g || !r && v.startsWith(g) && v.charAt(g.length) === "/"), S = {
		isActive: b,
		isPending: x,
		isTransitioning: h
	}, C = b ? e : void 0, w;
	w = typeof n == "function" ? n(S) : [
		n,
		b ? "active" : null,
		x ? "pending" : null,
		h ? "transitioning" : null
	].filter(Boolean).join(" ");
	let T = typeof i == "function" ? i(S) : i;
	return /* @__PURE__ */ W.createElement(ba, {
		...c,
		"aria-current": C,
		className: w,
		ref: l,
		style: T,
		to: a,
		viewTransition: o
	}, typeof s == "function" ? s(S) : s);
});
xa.displayName = "NavLink";
var Sa = W.forwardRef(({ discover: e = "render", fetcherKey: t, navigate: n, reloadDocument: r, replace: i, state: a, method: o = ji, action: s, onSubmit: c, relative: l, preventScrollReset: u, viewTransition: d, defaultShouldRevalidate: f, ...p }, m) => {
	let { useTransitions: h } = W.useContext(q), g = ja(), _ = Ma(s, { relative: l }), v = o.toLowerCase() === "get" ? "get" : "post", y = typeof s == "string" && ya.test(s);
	return /* @__PURE__ */ W.createElement("form", {
		ref: m,
		method: v,
		action: _,
		onSubmit: r ? c : (e) => {
			if (c && c(e), e.defaultPrevented) return;
			e.preventDefault();
			let r = e.nativeEvent.submitter, s = r?.getAttribute("formmethod") || o, p = () => g(r || e.currentTarget, {
				fetcherKey: t,
				method: s,
				navigate: n,
				replace: i,
				state: a,
				relative: l,
				preventScrollReset: u,
				viewTransition: d,
				defaultShouldRevalidate: f
			});
			h && n !== !1 ? W.startTransition(() => p()) : p();
		},
		...p,
		"data-discover": !y && e === "render" ? "true" : void 0
	});
});
Sa.displayName = "Form";
function Ca({ getKey: e, storageKey: t, ...n }) {
	let r = W.useContext(ca), { basename: i } = W.useContext(q), a = J(), o = yi();
	Ia({
		getKey: e,
		storageKey: t
	});
	let s = W.useMemo(() => {
		if (!r || !e) return null;
		let t = Fa(a, o, i, e);
		return t === a.key ? null : t;
	}, []);
	if (!r || r.isSpaMode) return null;
	let c = ((e, t) => {
		if (!window.history.state || !window.history.state.key) {
			let e = Math.random().toString(32).slice(2);
			window.history.replaceState({ key: e }, "");
		}
		try {
			let n = JSON.parse(sessionStorage.getItem(e) || "{}")[t || window.history.state.key];
			typeof n == "number" && window.scrollTo(0, n);
		} catch (t) {
			console.error(t), sessionStorage.removeItem(e);
		}
	}).toString();
	return /* @__PURE__ */ W.createElement("script", {
		...n,
		suppressHydrationWarning: !0,
		dangerouslySetInnerHTML: { __html: `(${c})(${Ji(JSON.stringify(t || Na))}, ${Ji(JSON.stringify(s))})` }
	});
}
Ca.displayName = "ScrollRestoration";
function wa(e) {
	return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Ta(e) {
	let t = W.useContext(Pr);
	return G(t, wa(e)), t;
}
function Ea(e) {
	let t = W.useContext(Fr);
	return G(t, wa(e)), t;
}
function Da(e, { target: t, replace: n, mask: r, state: i, preventScrollReset: a, relative: o, viewTransition: s, defaultShouldRevalidate: c, useTransitions: l } = {}) {
	let u = $r(), d = J(), f = ni(e, { relative: o });
	return W.useCallback((p) => {
		if (Ri(p, t)) {
			p.preventDefault();
			let t = n === void 0 ? Gn(d) === Gn(f) : n, m = () => u(e, {
				replace: t,
				mask: r,
				state: i,
				preventScrollReset: a,
				relative: o,
				viewTransition: s,
				defaultShouldRevalidate: c
			});
			l ? W.startTransition(() => m()) : m();
		}
	}, [
		d,
		u,
		f,
		n,
		r,
		i,
		t,
		e,
		a,
		o,
		s,
		c,
		l
	]);
}
function Oa(e) {
	K(typeof URLSearchParams < "u", "You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");
	let t = W.useRef(zi(e)), n = W.useRef(!1), r = J(), i = W.useMemo(() => Bi(r.search, n.current ? null : t.current), [r.search]), a = $r();
	return [i, W.useCallback((e, t) => {
		let r = zi(typeof e == "function" ? e(new URLSearchParams(i)) : e);
		n.current = !0, a("?" + r, t);
	}, [a, i])];
}
var ka = 0, Aa = () => `__${String(++ka)}__`;
function ja() {
	let { router: e } = Ta("useSubmit"), { basename: t } = W.useContext(q), n = _i(), r = e.fetch, i = e.navigate;
	return W.useCallback(async (e, a = {}) => {
		let { action: o, method: s, encType: c, formData: l, body: u } = Gi(e, t);
		a.navigate === !1 ? await r(a.fetcherKey || Aa(), n, a.action || o, {
			defaultShouldRevalidate: a.defaultShouldRevalidate,
			preventScrollReset: a.preventScrollReset,
			formData: l,
			body: u,
			formMethod: a.method || s,
			formEncType: a.encType || c,
			flushSync: a.flushSync
		}) : await i(a.action || o, {
			defaultShouldRevalidate: a.defaultShouldRevalidate,
			preventScrollReset: a.preventScrollReset,
			formData: l,
			body: u,
			formMethod: a.method || s,
			formEncType: a.encType || c,
			replace: a.replace,
			state: a.state,
			fromRouteId: n,
			flushSync: a.flushSync,
			viewTransition: a.viewTransition
		});
	}, [
		r,
		i,
		t,
		n
	]);
}
function Ma(e, { relative: t } = {}) {
	let { basename: n } = W.useContext(q), r = W.useContext(Hr);
	G(r, "useFormAction must be used inside a RouteContext");
	let [i] = r.matches.slice(-1), a = { ...ni(e || ".", { relative: t }) }, o = J();
	if (e == null) {
		a.search = o.search;
		let e = new URLSearchParams(a.search), t = e.getAll("index");
		if (t.some((e) => e === "")) {
			e.delete("index"), t.filter((e) => e).forEach((t) => e.append("index", t));
			let n = e.toString();
			a.search = n ? `?${n}` : "";
		}
	}
	return (!e || e === ".") && i.route.index && (a.search = a.search ? a.search.replace(/^\?/, "?index&") : "?index"), n !== "/" && (a.pathname = a.pathname === "/" ? n : Sr([n, a.pathname])), Gn(a);
}
var Na = "react-router-scroll-positions", Pa = {};
function Fa(e, t, n, r) {
	let i = null;
	return r && (i = r(n === "/" ? e : {
		...e,
		pathname: pr(e.pathname, n) || e.pathname
	}, t)), i ??= e.key, i;
}
function Ia({ getKey: e, storageKey: t } = {}) {
	let { router: n } = Ta("useScrollRestoration"), { restoreScrollPosition: r, preventScrollReset: i } = Ea("useScrollRestoration"), { basename: a } = W.useContext(q), o = J(), s = yi(), c = vi();
	W.useEffect(() => (window.history.scrollRestoration = "manual", () => {
		window.history.scrollRestoration = "auto";
	}), []), La(W.useCallback(() => {
		if (c.state === "idle") {
			let t = Fa(o, s, a, e);
			Pa[t] = window.scrollY;
		}
		try {
			sessionStorage.setItem(t || Na, JSON.stringify(Pa));
		} catch (e) {
			K(!1, `Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`);
		}
		window.history.scrollRestoration = "auto";
	}, [
		c.state,
		e,
		a,
		o,
		s,
		t
	])), typeof document < "u" && (W.useLayoutEffect(() => {
		try {
			let e = sessionStorage.getItem(t || Na);
			e && (Pa = JSON.parse(e));
		} catch {}
	}, [t]), W.useLayoutEffect(() => {
		let t = n?.enableScrollRestoration(Pa, () => window.scrollY, e ? (t, n) => Fa(t, n, a, e) : void 0);
		return () => t && t();
	}, [
		n,
		a,
		e
	]), W.useLayoutEffect(() => {
		if (r !== !1) {
			if (typeof r == "number") {
				window.scrollTo(0, r);
				return;
			}
			try {
				if (o.hash) {
					let e = document.getElementById(decodeURIComponent(o.hash.slice(1)));
					if (e) {
						e.scrollIntoView();
						return;
					}
				}
			} catch {
				K(!1, `"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`);
			}
			i !== !0 && window.scrollTo(0, 0);
		}
	}, [
		o,
		r,
		i
	]));
}
function La(e, t) {
	let { capture: n } = t || {};
	W.useEffect(() => {
		let t = n == null ? void 0 : { capture: n };
		return window.addEventListener("pagehide", e, t), () => {
			window.removeEventListener("pagehide", e, t);
		};
	}, [e, n]);
}
function Ra(e, { relative: t } = {}) {
	let n = W.useContext(Rr);
	G(n != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
	let { basename: r } = Ta("useViewTransitionState"), i = ni(e, { relative: t });
	if (!n.isTransitioning) return !1;
	let a = pr(n.currentLocation.pathname, r) || n.currentLocation.pathname, o = pr(n.nextLocation.pathname, r) || n.nextLocation.pathname;
	return ur(i.pathname, o) != null || ur(i.pathname, a) != null;
}
//#endregion
//#region node_modules/goober/dist/goober.modern.js
var za = { data: "" }, Ba = (e) => {
	if (typeof window == "object") {
		let t = (e ? e.querySelector("#_goober") : window._goober) || Object.assign(document.createElement("style"), {
			innerHTML: " ",
			id: "_goober"
		});
		return t.nonce = window.__nonce__, t.parentNode || (e || document.head).appendChild(t), t.firstChild;
	}
	return e || za;
}, Va = /(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g, Ha = /\/\*[^]*?\*\/|  +/g, Ua = /\n+/g, Wa = (e, t) => {
	let n = "", r = "", i = "";
	for (let a in e) {
		let o = e[a];
		a[0] == "@" ? a[1] == "i" ? n = a + " " + o + ";" : r += a[1] == "f" ? Wa(o, a) : a + "{" + Wa(o, a[1] == "k" ? "" : t) + "}" : typeof o == "object" ? r += Wa(o, t ? t.replace(/([^,])+/g, (e) => a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g, (t) => /&/.test(t) ? t.replace(/&/g, e) : e ? e + " " + t : t)) : a) : o != null && (a = a[1] == "-" ? a : a.replace(/[A-Z]/g, "-$&").toLowerCase(), i += Wa.p ? Wa.p(a, o) : a + ":" + o + ";");
	}
	return n + (t && i ? t + "{" + i + "}" : i) + r;
}, Ga = {}, Ka = (e) => {
	if (typeof e == "object") {
		let t = "";
		for (let n in e) t += n + Ka(e[n]);
		return t;
	}
	return e;
}, qa = (e, t, n, r, i) => {
	let a = Ka(e), o = Ga[a] || (Ga[a] = ((e) => {
		let t = 0, n = 11;
		for (; t < e.length;) n = 101 * n + e.charCodeAt(t++) >>> 0;
		return "go" + n;
	})(a));
	if (!Ga[o]) {
		let t = a === e ? ((e) => {
			let t, n, r = [{}];
			for (; t = Va.exec(e.replace(Ha, ""));) t[4] ? r.shift() : t[3] ? (n = t[3].replace(Ua, " ").trim(), r.unshift(r[0][n] = r[0][n] || {})) : r[0][t[1]] = t[2].replace(Ua, " ").trim();
			return r[0];
		})(e) : e;
		Ga[o] = Wa(i ? { ["@keyframes " + o]: t } : t, n ? "" : "." + o);
	}
	let s = n && Ga.g;
	return n && (Ga.g = Ga[o]), ((e, t, n, r) => {
		r ? t.data = t.data.replace(r, e) : t.data.indexOf(e) === -1 && (t.data = n ? e + t.data : t.data + e);
	})(Ga[o], t, r, s), o;
}, Ja = (e, t, n) => e.reduce((e, r, i) => {
	let a = t[i];
	if (a && a.call) {
		let e = a(n), t = e && e.props && e.props.className || /^go/.test(e) && e;
		a = t ? "." + t : e && typeof e == "object" ? e.props ? "" : Wa(e, "") : !1 === e ? "" : e;
	}
	return e + r + (a ?? "");
}, "");
function Ya(e) {
	let t = this || {}, n = e.call ? e(t.p) : e;
	return qa(n.unshift ? n.raw ? Ja(n, [].slice.call(arguments, 1), t.p) : n.reduce((e, n) => Object.assign(e, n && n.call ? n(t.p) : n), {}) : n, Ba(t.target), t.g, t.o, t.k);
}
var Xa, Za, Qa;
Ya.bind({ g: 1 });
var $a = Ya.bind({ k: 1 });
function eo(e, t, n, r) {
	Wa.p = t, Xa = e, Za = n, Qa = r;
}
function to(e, t) {
	let n = this || {};
	return function() {
		let r = arguments;
		function i(a, o) {
			let s = Object.assign({}, a), c = s.className || i.className;
			n.p = Object.assign({ theme: Za && Za() }, s), n.o = /go\d/.test(c), s.className = Ya.apply(n, r) + (c ? " " + c : ""), t && (s.ref = o);
			let l = e;
			return e[0] && (l = s.as || e, delete s.as), Qa && l[0] && Qa(s), Xa(l, s);
		}
		return t ? t(i) : i;
	};
}
//#endregion
//#region node_modules/react-hot-toast/dist/index.mjs
var no = (e) => typeof e == "function", ro = (e, t) => no(e) ? e(t) : e, io = (() => {
	let e = 0;
	return () => (++e).toString();
})(), ao = (() => {
	let e;
	return () => {
		if (e === void 0 && typeof window < "u") {
			let t = matchMedia("(prefers-reduced-motion: reduce)");
			e = !t || t.matches;
		}
		return e;
	};
})(), oo = 20, so = "default", co = (e, t) => {
	let { toastLimit: n } = e.settings;
	switch (t.type) {
		case 0: return {
			...e,
			toasts: [t.toast, ...e.toasts].slice(0, n)
		};
		case 1: return {
			...e,
			toasts: e.toasts.map((e) => e.id === t.toast.id ? {
				...e,
				...t.toast
			} : e)
		};
		case 2:
			let { toast: r } = t;
			return co(e, {
				type: +!!e.toasts.find((e) => e.id === r.id),
				toast: r
			});
		case 3:
			let { toastId: i } = t;
			return {
				...e,
				toasts: e.toasts.map((e) => e.id === i || i === void 0 ? {
					...e,
					dismissed: !0,
					visible: !1
				} : e)
			};
		case 4: return t.toastId === void 0 ? {
			...e,
			toasts: []
		} : {
			...e,
			toasts: e.toasts.filter((e) => e.id !== t.toastId)
		};
		case 5: return {
			...e,
			pausedAt: t.time
		};
		case 6:
			let a = t.time - (e.pausedAt || 0);
			return {
				...e,
				pausedAt: void 0,
				toasts: e.toasts.map((e) => ({
					...e,
					pauseDuration: e.pauseDuration + a
				}))
			};
	}
}, lo = [], uo = {
	toasts: [],
	pausedAt: void 0,
	settings: { toastLimit: oo }
}, fo = {}, po = (e, t = so) => {
	fo[t] = co(fo[t] || uo, e), lo.forEach(([e, n]) => {
		e === t && n(fo[t]);
	});
}, mo = (e) => Object.keys(fo).forEach((t) => po(e, t)), ho = (e) => Object.keys(fo).find((t) => fo[t].toasts.some((t) => t.id === e)), go = (e = so) => (t) => {
	po(t, e);
}, _o = {
	blank: 4e3,
	error: 4e3,
	success: 2e3,
	loading: Infinity,
	custom: 4e3
}, vo = (e = {}, t = so) => {
	let [n, r] = (0, W.useState)(fo[t] || uo), i = (0, W.useRef)(fo[t]);
	(0, W.useEffect)(() => (i.current !== fo[t] && r(fo[t]), lo.push([t, r]), () => {
		let e = lo.findIndex(([e]) => e === t);
		e > -1 && lo.splice(e, 1);
	}), [t]);
	let a = n.toasts.map((t) => ({
		...e,
		...e[t.type],
		...t,
		removeDelay: t.removeDelay || e[t.type]?.removeDelay || e?.removeDelay,
		duration: t.duration || e[t.type]?.duration || e?.duration || _o[t.type],
		style: {
			...e.style,
			...e[t.type]?.style,
			...t.style
		}
	}));
	return {
		...n,
		toasts: a
	};
}, yo = (e, t = "blank", n) => ({
	createdAt: Date.now(),
	visible: !0,
	dismissed: !1,
	type: t,
	ariaProps: {
		role: "status",
		"aria-live": "polite"
	},
	message: e,
	pauseDuration: 0,
	...n,
	id: n?.id || io()
}), bo = (e) => (t, n) => {
	let r = yo(t, e, n);
	return go(r.toasterId || ho(r.id))({
		type: 2,
		toast: r
	}), r.id;
}, Y = (e, t) => bo("blank")(e, t);
Y.error = bo("error"), Y.success = bo("success"), Y.loading = bo("loading"), Y.custom = bo("custom"), Y.dismiss = (e, t) => {
	let n = {
		type: 3,
		toastId: e
	};
	t ? go(t)(n) : mo(n);
}, Y.dismissAll = (e) => Y.dismiss(void 0, e), Y.remove = (e, t) => {
	let n = {
		type: 4,
		toastId: e
	};
	t ? go(t)(n) : mo(n);
}, Y.removeAll = (e) => Y.remove(void 0, e), Y.promise = (e, t, n) => {
	let r = Y.loading(t.loading, {
		...n,
		...n?.loading
	});
	return typeof e == "function" && (e = e()), e.then((e) => {
		let i = t.success ? ro(t.success, e) : void 0;
		return i ? Y.success(i, {
			id: r,
			...n,
			...n?.success
		}) : Y.dismiss(r), e;
	}).catch((e) => {
		let i = t.error ? ro(t.error, e) : void 0;
		i ? Y.error(i, {
			id: r,
			...n,
			...n?.error
		}) : Y.dismiss(r);
	}), e;
};
var xo = 1e3, So = (e, t = "default") => {
	let { toasts: n, pausedAt: r } = vo(e, t), i = (0, W.useRef)(/* @__PURE__ */ new Map()).current, a = (0, W.useCallback)((e, t = xo) => {
		if (i.has(e)) return;
		let n = setTimeout(() => {
			i.delete(e), o({
				type: 4,
				toastId: e
			});
		}, t);
		i.set(e, n);
	}, []);
	(0, W.useEffect)(() => {
		if (r) return;
		let e = Date.now(), i = n.map((n) => {
			if (n.duration === Infinity) return;
			let r = (n.duration || 0) + n.pauseDuration - (e - n.createdAt);
			if (r < 0) {
				n.visible && Y.dismiss(n.id);
				return;
			}
			return setTimeout(() => Y.dismiss(n.id, t), r);
		});
		return () => {
			i.forEach((e) => e && clearTimeout(e));
		};
	}, [
		n,
		r,
		t
	]);
	let o = (0, W.useCallback)(go(t), [t]), s = (0, W.useCallback)(() => {
		o({
			type: 5,
			time: Date.now()
		});
	}, [o]), c = (0, W.useCallback)((e, t) => {
		o({
			type: 1,
			toast: {
				id: e,
				height: t
			}
		});
	}, [o]), l = (0, W.useCallback)(() => {
		r && o({
			type: 6,
			time: Date.now()
		});
	}, [r, o]), u = (0, W.useCallback)((e, t) => {
		let { reverseOrder: r = !1, gutter: i = 8, defaultPosition: a } = t || {}, o = n.filter((t) => (t.position || a) === (e.position || a) && t.height), s = o.findIndex((t) => t.id === e.id), c = o.filter((e, t) => t < s && e.visible).length;
		return o.filter((e) => e.visible).slice(...r ? [c + 1] : [0, c]).reduce((e, t) => e + (t.height || 0) + i, 0);
	}, [n]);
	return (0, W.useEffect)(() => {
		n.forEach((e) => {
			if (e.dismissed) a(e.id, e.removeDelay);
			else {
				let t = i.get(e.id);
				t && (clearTimeout(t), i.delete(e.id));
			}
		});
	}, [n, a]), {
		toasts: n,
		handlers: {
			updateHeight: c,
			startPause: s,
			endPause: l,
			calculateOffset: u
		}
	};
}, Co = $a`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`, wo = $a`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`, To = $a`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`, Eo = to("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e) => e.primary || "#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${Co} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${wo} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${(e) => e.secondary || "#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${To} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`, Do = $a`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`, Oo = to("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${(e) => e.secondary || "#e0e0e0"};
  border-right-color: ${(e) => e.primary || "#616161"};
  animation: ${Do} 1s linear infinite;
`, ko = $a`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`, Ao = $a`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`, jo = to("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${(e) => e.primary || "#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ko} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${Ao} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${(e) => e.secondary || "#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`, Mo = to("div")`
  position: absolute;
`, No = to("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`, Po = $a`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`, Fo = to("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Po} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`, Io = ({ toast: e }) => {
	let { icon: t, type: n, iconTheme: r } = e;
	return t === void 0 ? n === "blank" ? null : W.createElement(No, null, W.createElement(Oo, { ...r }), n !== "loading" && W.createElement(Mo, null, n === "error" ? W.createElement(Eo, { ...r }) : W.createElement(jo, { ...r }))) : typeof t == "string" ? W.createElement(Fo, null, t) : t;
}, Lo = (e) => `
0% {transform: translate3d(0,${e * -200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`, Ro = (e) => `
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e * -150}%,-1px) scale(.6); opacity:0;}
`, zo = "0%{opacity:0;} 100%{opacity:1;}", Bo = "0%{opacity:1;} 100%{opacity:0;}", Vo = to("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`, Ho = to("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`, Uo = (e, t) => {
	let n = e.includes("top") ? 1 : -1, [r, i] = ao() ? [zo, Bo] : [Lo(n), Ro(n)];
	return { animation: t ? `${$a(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards` : `${$a(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)` };
}, Wo = W.memo(({ toast: e, position: t, style: n, children: r }) => {
	let i = e.height ? Uo(e.position || t || "top-center", e.visible) : { opacity: 0 }, a = W.createElement(Io, { toast: e }), o = W.createElement(Ho, { ...e.ariaProps }, ro(e.message, e));
	return W.createElement(Vo, {
		className: e.className,
		style: {
			...i,
			...n,
			...e.style
		}
	}, typeof r == "function" ? r({
		icon: a,
		message: o
	}) : W.createElement(W.Fragment, null, a, o));
});
eo(W.createElement);
var Go = ({ id: e, className: t, style: n, onHeightUpdate: r, children: i }) => {
	let a = W.useCallback((t) => {
		if (t) {
			let n = () => {
				let n = t.getBoundingClientRect().height;
				r(e, n);
			};
			n(), new MutationObserver(n).observe(t, {
				subtree: !0,
				childList: !0,
				characterData: !0
			});
		}
	}, [e, r]);
	return W.createElement("div", {
		ref: a,
		className: t,
		style: n
	}, i);
}, Ko = (e, t) => {
	let n = e.includes("top"), r = n ? { top: 0 } : { bottom: 0 }, i = e.includes("center") ? { justifyContent: "center" } : e.includes("right") ? { justifyContent: "flex-end" } : {};
	return {
		left: 0,
		right: 0,
		display: "flex",
		position: "absolute",
		transition: ao() ? void 0 : "all 230ms cubic-bezier(.21,1.02,.73,1)",
		transform: `translateY(${t * (n ? 1 : -1)}px)`,
		...r,
		...i
	};
}, qo = Ya`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`, Jo = 16, Yo = ({ reverseOrder: e, position: t = "top-center", toastOptions: n, gutter: r, children: i, toasterId: a, containerStyle: o, containerClassName: s }) => {
	let { toasts: c, handlers: l } = So(n, a);
	return W.createElement("div", {
		"data-rht-toaster": a || "",
		style: {
			position: "fixed",
			zIndex: 9999,
			top: Jo,
			left: Jo,
			right: Jo,
			bottom: Jo,
			pointerEvents: "none",
			...o
		},
		className: s,
		onMouseEnter: l.startPause,
		onMouseLeave: l.endPause
	}, c.map((n) => {
		let a = n.position || t, o = Ko(a, l.calculateOffset(n, {
			reverseOrder: e,
			gutter: r,
			defaultPosition: t
		}));
		return W.createElement(Go, {
			id: n.id,
			key: n.id,
			onHeightUpdate: l.updateHeight,
			className: n.visible ? qo : "",
			style: o
		}, n.type === "custom" ? ro(n.message, n) : i ? i(n) : W.createElement(Wo, {
			toast: n,
			position: a
		}));
	}));
}, Xo = Y, Zo = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), Qo = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), $o = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), es = (e) => {
	let t = $o(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, ts = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, ns = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, rs = (0, W.createContext)({}), is = () => (0, W.useContext)(rs), as = (0, W.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s }, c) => {
	let { size: l = 24, strokeWidth: u = 2, absoluteStrokeWidth: d = !1, color: f = "currentColor", className: p = "" } = is() ?? {}, m = r ?? d ? Number(n ?? u) * 24 / Number(t ?? l) : n ?? u;
	return (0, W.createElement)("svg", {
		ref: c,
		...ts,
		width: t ?? l ?? ts.width,
		height: t ?? l ?? ts.height,
		stroke: e ?? f,
		strokeWidth: m,
		className: Zo("lucide", p, i),
		...!a && !ns(s) && { "aria-hidden": "true" },
		...s
	}, [...o.map(([e, t]) => (0, W.createElement)(e, t)), ...Array.isArray(a) ? a : [a]]);
}), os = (e, t) => {
	let n = (0, W.forwardRef)(({ className: n, ...r }, i) => (0, W.createElement)(as, {
		ref: i,
		iconNode: t,
		className: Zo(`lucide-${Qo(es(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = es(e), n;
}, ss = os("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]), cs = os("mic-off", [
	["path", {
		d: "M12 19v3",
		key: "npa21l"
	}],
	["path", {
		d: "M15 9.34V5a3 3 0 0 0-5.68-1.33",
		key: "1gzdoj"
	}],
	["path", {
		d: "M16.95 16.95A7 7 0 0 1 5 12v-2",
		key: "cqa7eg"
	}],
	["path", {
		d: "M18.89 13.23A7 7 0 0 0 19 12v-2",
		key: "16hl24"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}],
	["path", {
		d: "M9 9v3a3 3 0 0 0 5.12 2.12",
		key: "r2i35w"
	}]
]), ls = os("mic", [
	["path", {
		d: "M12 19v3",
		key: "npa21l"
	}],
	["path", {
		d: "M19 10v2a7 7 0 0 1-14 0v-2",
		key: "1vc78b"
	}],
	["rect", {
		x: "9",
		y: "2",
		width: "6",
		height: "13",
		rx: "3",
		key: "s6n7sd"
	}]
]), us = os("video", [["path", {
	d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
	key: "ftymec"
}], ["rect", {
	x: "2",
	y: "6",
	width: "14",
	height: "12",
	rx: "2",
	key: "158x01"
}]]), ds = os("video-off", [
	["path", {
		d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196",
		key: "w8jjjt"
	}],
	["path", {
		d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2",
		key: "1xawa7"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]), fs = Bn();
function ps(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = ps(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function ms() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = ps(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region node_modules/class-variance-authority/dist/index.mjs
var hs = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, gs = ms, _s = (e, t) => (n) => {
	if (t?.variants == null) return gs(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = hs(t) || hs(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return gs(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
};
//#endregion
//#region node_modules/@radix-ui/react-compose-refs/dist/index.mjs
function vs(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
function ys(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = vs(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : vs(e[t], null);
			}
		};
	};
}
function bs(...e) {
	return W.useCallback(ys(...e), e);
}
//#endregion
//#region node_modules/@radix-ui/react-slot/dist/index.mjs
// @__NO_SIDE_EFFECTS__
function xs(e) {
	let t = /* @__PURE__ */ Cs(e), n = W.forwardRef((e, n) => {
		let { children: r, ...i } = e, a = W.Children.toArray(r), o = a.find(Ts);
		if (o) {
			let e = o.props.children, r = a.map((t) => t === o ? W.Children.count(e) > 1 ? W.Children.only(null) : W.isValidElement(e) ? e.props.children : null : t);
			return /* @__PURE__ */ (0, fs.jsx)(t, {
				...i,
				ref: n,
				children: W.isValidElement(e) ? W.cloneElement(e, void 0, r) : null
			});
		}
		return /* @__PURE__ */ (0, fs.jsx)(t, {
			...i,
			ref: n,
			children: r
		});
	});
	return n.displayName = `${e}.Slot`, n;
}
var Ss = /* @__PURE__ */ xs("Slot");
// @__NO_SIDE_EFFECTS__
function Cs(e) {
	let t = W.forwardRef((e, t) => {
		let { children: n, ...r } = e;
		if (W.isValidElement(n)) {
			let e = Ds(n), i = Es(r, n.props);
			return n.type !== W.Fragment && (i.ref = t ? ys(t, e) : e), W.cloneElement(n, i);
		}
		return W.Children.count(n) > 1 ? W.Children.only(null) : null;
	});
	return t.displayName = `${e}.SlotClone`, t;
}
var ws = Symbol("radix.slottable");
function Ts(e) {
	return W.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === ws;
}
function Es(e, t) {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		/^on[A-Z]/.test(r) ? i && a ? n[r] = (...e) => {
			let t = a(...e);
			return i(...e), t;
		} : i && (n[r] = i) : r === "style" ? n[r] = {
			...i,
			...a
		} : r === "className" && (n[r] = [i, a].filter(Boolean).join(" "));
	}
	return {
		...e,
		...n
	};
}
function Ds(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
//#endregion
//#region node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Os = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, ks = (e, t) => ({
	classGroupId: e,
	validator: t
}), As = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), js = "-", Ms = [], Ns = "arbitrary..", Ps = (e) => {
	let t = Ls(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Is(e);
			let n = e.split(js);
			return Fs(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Os(i, t) : t : i || Ms;
			}
			return n[e] || Ms;
		}
	};
}, Fs = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Fs(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(js) : e.slice(t).join(js), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Is = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? Ns + r : void 0;
})(), Ls = (e) => {
	let { theme: t, classGroups: n } = e;
	return Rs(n, t);
}, Rs = (e, t) => {
	let n = As();
	for (let r in e) {
		let i = e[r];
		zs(i, n, r, t);
	}
	return n;
}, zs = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		Bs(i, t, n, r);
	}
}, Bs = (e, t, n, r) => {
	if (typeof e == "string") {
		Vs(e, t, n);
		return;
	}
	if (typeof e == "function") {
		Hs(e, t, n, r);
		return;
	}
	Us(e, t, n, r);
}, Vs = (e, t, n) => {
	let r = e === "" ? t : Ws(t, e);
	r.classGroupId = n;
}, Hs = (e, t, n, r) => {
	if (Gs(e)) {
		zs(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(ks(n, e));
}, Us = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		zs(o, Ws(t, a), n, r);
	}
}, Ws = (e, t) => {
	let n = e, r = t.split(js), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = As(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, Gs = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, Ks = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, qs = "!", Js = ":", Ys = [], Xs = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), Zs = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === Js) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(qs) ? (c = s.slice(0, -1), l = !0) : s.startsWith(qs) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return Xs(t, l, c, u);
	};
	if (t) {
		let e = t + Js, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : Xs(Ys, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, Qs = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, $s = (e) => ({
	cache: Ks(e.cacheSize),
	parseClassName: Zs(e),
	sortModifiers: Qs(e),
	postfixLookupClassGroupIds: ec(e),
	...Ps(e)
}), ec = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, tc = /\s+/, nc = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(tc), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			if (g = r(p), !g) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + qs : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, rc = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = ic(n)) && (i && (i += " "), i += r);
	return i;
}, ic = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = ic(e[r])) && (n && (n += " "), n += t);
	return n;
}, ac = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = $s(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = nc(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(rc(...e));
}, oc = [], X = (e) => {
	let t = (t) => t[e] || oc;
	return t.isThemeGetter = !0, t;
}, sc = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, cc = /^\((?:(\w[\w-]*):)?(.+)\)$/i, lc = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, uc = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, dc = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, fc = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, pc = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, mc = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, hc = (e) => lc.test(e), Z = (e) => !!e && !Number.isNaN(Number(e)), gc = (e) => !!e && Number.isInteger(Number(e)), _c = (e) => e.endsWith("%") && Z(e.slice(0, -1)), vc = (e) => uc.test(e), yc = () => !0, bc = (e) => dc.test(e) && !fc.test(e), xc = () => !1, Sc = (e) => pc.test(e), Cc = (e) => mc.test(e), wc = (e) => !Q(e) && !$(e), Tc = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Ec = (e) => Vc(e, Gc, xc), Q = (e) => sc.test(e), Dc = (e) => Vc(e, Kc, bc), Oc = (e) => Vc(e, qc, Z), kc = (e) => Vc(e, Yc, yc), Ac = (e) => Vc(e, Jc, xc), jc = (e) => Vc(e, Uc, xc), Mc = (e) => Vc(e, Wc, Cc), Nc = (e) => Vc(e, Xc, Sc), $ = (e) => cc.test(e), Pc = (e) => Hc(e, Kc), Fc = (e) => Hc(e, Jc), Ic = (e) => Hc(e, Uc), Lc = (e) => Hc(e, Gc), Rc = (e) => Hc(e, Wc), zc = (e) => Hc(e, Xc, !0), Bc = (e) => Hc(e, Yc, !0), Vc = (e, t, n) => {
	let r = sc.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, Hc = (e, t, n = !1) => {
	let r = cc.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, Uc = (e) => e === "position" || e === "percentage", Wc = (e) => e === "image" || e === "url", Gc = (e) => e === "length" || e === "size" || e === "bg-size", Kc = (e) => e === "length", qc = (e) => e === "number", Jc = (e) => e === "family-name", Yc = (e) => e === "number" || e === "weight", Xc = (e) => e === "shadow", Zc = /*#__PURE__*/ ac(() => {
	let e = X("color"), t = X("font"), n = X("text"), r = X("font-weight"), i = X("tracking"), a = X("leading"), o = X("breakpoint"), s = X("container"), c = X("spacing"), l = X("radius"), u = X("shadow"), d = X("inset-shadow"), f = X("text-shadow"), p = X("drop-shadow"), m = X("blur"), h = X("perspective"), g = X("aspect"), _ = X("ease"), v = X("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		$,
		Q
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		$,
		Q,
		c
	], T = () => [
		hc,
		"full",
		"auto",
		...w()
	], E = () => [
		gc,
		"none",
		"subgrid",
		$,
		Q
	], D = () => [
		"auto",
		{ span: [
			"full",
			gc,
			$,
			Q
		] },
		gc,
		$,
		Q
	], O = () => [
		gc,
		"auto",
		$,
		Q
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		$,
		Q
	], ee = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], A = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], j = () => ["auto", ...w()], M = () => [
		hc,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		hc,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], ne = () => [
		hc,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], N = () => [
		e,
		$,
		Q
	], re = () => [
		...b(),
		Ic,
		jc,
		{ position: [$, Q] }
	], ie = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], ae = () => [
		"auto",
		"cover",
		"contain",
		Lc,
		Ec,
		{ size: [$, Q] }
	], oe = () => [
		_c,
		Pc,
		Dc
	], P = () => [
		"",
		"none",
		"full",
		l,
		$,
		Q
	], F = () => [
		"",
		Z,
		Pc,
		Dc
	], se = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ce = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], I = () => [
		Z,
		_c,
		Ic,
		jc
	], le = () => [
		"",
		"none",
		m,
		$,
		Q
	], ue = () => [
		"none",
		Z,
		$,
		Q
	], de = () => [
		"none",
		Z,
		$,
		Q
	], fe = () => [
		Z,
		$,
		Q
	], pe = () => [
		hc,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [vc],
			breakpoint: [vc],
			color: [yc],
			container: [vc],
			"drop-shadow": [vc],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [wc],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [vc],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [vc],
			shadow: [vc],
			spacing: ["px", Z],
			text: [vc],
			"text-shadow": [vc],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				hc,
				Q,
				$,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				$,
				Q
			] }],
			"container-named": [Tc],
			columns: [{ columns: [
				Z,
				Q,
				$,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				gc,
				"auto",
				$,
				Q
			] }],
			basis: [{ basis: [
				hc,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				Z,
				hc,
				"auto",
				"initial",
				"none",
				Q
			] }],
			grow: [{ grow: [
				"",
				Z,
				$,
				Q
			] }],
			shrink: [{ shrink: [
				"",
				Z,
				$,
				Q
			] }],
			order: [{ order: [
				gc,
				"first",
				"last",
				"none",
				$,
				Q
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...ee(), "normal"] }],
			"justify-items": [{ "justify-items": [...A(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...A()] }],
			"align-content": [{ content: ["normal", ...ee()] }],
			"align-items": [{ items: [...A(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...A(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": ee() }],
			"place-items": [{ "place-items": [...A(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...A()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: j() }],
			mx: [{ mx: j() }],
			my: [{ my: j() }],
			ms: [{ ms: j() }],
			me: [{ me: j() }],
			mbs: [{ mbs: j() }],
			mbe: [{ mbe: j() }],
			mt: [{ mt: j() }],
			mr: [{ mr: j() }],
			mb: [{ mb: j() }],
			ml: [{ ml: j() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: M() }],
			"inline-size": [{ inline: ["auto", ...te()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...te()] }],
			"max-inline-size": [{ "max-inline": ["none", ...te()] }],
			"block-size": [{ block: ["auto", ...ne()] }],
			"min-block-size": [{ "min-block": ["auto", ...ne()] }],
			"max-block-size": [{ "max-block": ["none", ...ne()] }],
			w: [{ w: [
				s,
				"screen",
				...M()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...M()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...M()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...M()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...M()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...M()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Pc,
				Dc
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				Bc,
				kc
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				_c,
				Q
			] }],
			"font-family": [{ font: [
				Fc,
				Ac,
				t
			] }],
			"font-features": [{ "font-features": [Q] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				$,
				Q
			] }],
			"line-clamp": [{ "line-clamp": [
				Z,
				"none",
				$,
				Oc
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				$,
				Q
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				$,
				Q
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: N() }],
			"text-color": [{ text: N() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...se(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				Z,
				"from-font",
				"auto",
				$,
				Dc
			] }],
			"text-decoration-color": [{ decoration: N() }],
			"underline-offset": [{ "underline-offset": [
				Z,
				"auto",
				$,
				Q
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				gc,
				$,
				Q
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				$,
				Q
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				$,
				Q
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: re() }],
			"bg-repeat": [{ bg: ie() }],
			"bg-size": [{ bg: ae() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						gc,
						$,
						Q
					],
					radial: [
						"",
						$,
						Q
					],
					conic: [
						gc,
						$,
						Q
					]
				},
				Rc,
				Mc
			] }],
			"bg-color": [{ bg: N() }],
			"gradient-from-pos": [{ from: oe() }],
			"gradient-via-pos": [{ via: oe() }],
			"gradient-to-pos": [{ to: oe() }],
			"gradient-from": [{ from: N() }],
			"gradient-via": [{ via: N() }],
			"gradient-to": [{ to: N() }],
			rounded: [{ rounded: P() }],
			"rounded-s": [{ "rounded-s": P() }],
			"rounded-e": [{ "rounded-e": P() }],
			"rounded-t": [{ "rounded-t": P() }],
			"rounded-r": [{ "rounded-r": P() }],
			"rounded-b": [{ "rounded-b": P() }],
			"rounded-l": [{ "rounded-l": P() }],
			"rounded-ss": [{ "rounded-ss": P() }],
			"rounded-se": [{ "rounded-se": P() }],
			"rounded-ee": [{ "rounded-ee": P() }],
			"rounded-es": [{ "rounded-es": P() }],
			"rounded-tl": [{ "rounded-tl": P() }],
			"rounded-tr": [{ "rounded-tr": P() }],
			"rounded-br": [{ "rounded-br": P() }],
			"rounded-bl": [{ "rounded-bl": P() }],
			"border-w": [{ border: F() }],
			"border-w-x": [{ "border-x": F() }],
			"border-w-y": [{ "border-y": F() }],
			"border-w-s": [{ "border-s": F() }],
			"border-w-e": [{ "border-e": F() }],
			"border-w-bs": [{ "border-bs": F() }],
			"border-w-be": [{ "border-be": F() }],
			"border-w-t": [{ "border-t": F() }],
			"border-w-r": [{ "border-r": F() }],
			"border-w-b": [{ "border-b": F() }],
			"border-w-l": [{ "border-l": F() }],
			"divide-x": [{ "divide-x": F() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": F() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...se(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...se(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: N() }],
			"border-color-x": [{ "border-x": N() }],
			"border-color-y": [{ "border-y": N() }],
			"border-color-s": [{ "border-s": N() }],
			"border-color-e": [{ "border-e": N() }],
			"border-color-bs": [{ "border-bs": N() }],
			"border-color-be": [{ "border-be": N() }],
			"border-color-t": [{ "border-t": N() }],
			"border-color-r": [{ "border-r": N() }],
			"border-color-b": [{ "border-b": N() }],
			"border-color-l": [{ "border-l": N() }],
			"divide-color": [{ divide: N() }],
			"outline-style": [{ outline: [
				...se(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				Z,
				$,
				Q
			] }],
			"outline-w": [{ outline: [
				"",
				Z,
				Pc,
				Dc
			] }],
			"outline-color": [{ outline: N() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				zc,
				Nc
			] }],
			"shadow-color": [{ shadow: N() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				zc,
				Nc
			] }],
			"inset-shadow-color": [{ "inset-shadow": N() }],
			"ring-w": [{ ring: F() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: N() }],
			"ring-offset-w": [{ "ring-offset": [Z, Dc] }],
			"ring-offset-color": [{ "ring-offset": N() }],
			"inset-ring-w": [{ "inset-ring": F() }],
			"inset-ring-color": [{ "inset-ring": N() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				zc,
				Nc
			] }],
			"text-shadow-color": [{ "text-shadow": N() }],
			opacity: [{ opacity: [
				Z,
				$,
				Q
			] }],
			"mix-blend": [{ "mix-blend": [
				...ce(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ce() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [Z] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": I() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": I() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": N() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": N() }],
			"mask-image-t-from-pos": [{ "mask-t-from": I() }],
			"mask-image-t-to-pos": [{ "mask-t-to": I() }],
			"mask-image-t-from-color": [{ "mask-t-from": N() }],
			"mask-image-t-to-color": [{ "mask-t-to": N() }],
			"mask-image-r-from-pos": [{ "mask-r-from": I() }],
			"mask-image-r-to-pos": [{ "mask-r-to": I() }],
			"mask-image-r-from-color": [{ "mask-r-from": N() }],
			"mask-image-r-to-color": [{ "mask-r-to": N() }],
			"mask-image-b-from-pos": [{ "mask-b-from": I() }],
			"mask-image-b-to-pos": [{ "mask-b-to": I() }],
			"mask-image-b-from-color": [{ "mask-b-from": N() }],
			"mask-image-b-to-color": [{ "mask-b-to": N() }],
			"mask-image-l-from-pos": [{ "mask-l-from": I() }],
			"mask-image-l-to-pos": [{ "mask-l-to": I() }],
			"mask-image-l-from-color": [{ "mask-l-from": N() }],
			"mask-image-l-to-color": [{ "mask-l-to": N() }],
			"mask-image-x-from-pos": [{ "mask-x-from": I() }],
			"mask-image-x-to-pos": [{ "mask-x-to": I() }],
			"mask-image-x-from-color": [{ "mask-x-from": N() }],
			"mask-image-x-to-color": [{ "mask-x-to": N() }],
			"mask-image-y-from-pos": [{ "mask-y-from": I() }],
			"mask-image-y-to-pos": [{ "mask-y-to": I() }],
			"mask-image-y-from-color": [{ "mask-y-from": N() }],
			"mask-image-y-to-color": [{ "mask-y-to": N() }],
			"mask-image-radial": [{ "mask-radial": [$, Q] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": I() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": I() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": N() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": N() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [Z] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": I() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": I() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": N() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": N() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: re() }],
			"mask-repeat": [{ mask: ie() }],
			"mask-size": [{ mask: ae() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				$,
				Q
			] }],
			filter: [{ filter: [
				"",
				"none",
				$,
				Q
			] }],
			blur: [{ blur: le() }],
			brightness: [{ brightness: [
				Z,
				$,
				Q
			] }],
			contrast: [{ contrast: [
				Z,
				$,
				Q
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				zc,
				Nc
			] }],
			"drop-shadow-color": [{ "drop-shadow": N() }],
			grayscale: [{ grayscale: [
				"",
				Z,
				$,
				Q
			] }],
			"hue-rotate": [{ "hue-rotate": [
				Z,
				$,
				Q
			] }],
			invert: [{ invert: [
				"",
				Z,
				$,
				Q
			] }],
			saturate: [{ saturate: [
				Z,
				$,
				Q
			] }],
			sepia: [{ sepia: [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				$,
				Q
			] }],
			"backdrop-blur": [{ "backdrop-blur": le() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				Z,
				$,
				Q
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				Z,
				$,
				Q
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				Z,
				$,
				Q
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				Z,
				$,
				Q
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				Z,
				$,
				Q
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				Z,
				$,
				Q
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				Z,
				$,
				Q
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				$,
				Q
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				Z,
				"initial",
				$,
				Q
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				$,
				Q
			] }],
			delay: [{ delay: [
				Z,
				$,
				Q
			] }],
			animate: [{ animate: [
				"none",
				v,
				$,
				Q
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				$,
				Q
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: ue() }],
			"rotate-x": [{ "rotate-x": ue() }],
			"rotate-y": [{ "rotate-y": ue() }],
			"rotate-z": [{ "rotate-z": ue() }],
			scale: [{ scale: de() }],
			"scale-x": [{ "scale-x": de() }],
			"scale-y": [{ "scale-y": de() }],
			"scale-z": [{ "scale-z": de() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: fe() }],
			"skew-x": [{ "skew-x": fe() }],
			"skew-y": [{ "skew-y": fe() }],
			transform: [{ transform: [
				$,
				Q,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: pe() }],
			"translate-x": [{ "translate-x": pe() }],
			"translate-y": [{ "translate-y": pe() }],
			"translate-z": [{ "translate-z": pe() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				gc,
				$,
				Q
			] }],
			accent: [{ accent: N() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: N() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				$,
				Q
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": N() }],
			"scrollbar-track-color": [{ "scrollbar-track": N() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				$,
				Q
			] }],
			fill: [{ fill: ["none", ...N()] }],
			"stroke-w": [{ stroke: [
				Z,
				Pc,
				Dc,
				Oc
			] }],
			stroke: [{ stroke: ["none", ...N()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils.js
function Qc(...e) {
	return Zc(ms(e));
}
//#endregion
//#region src/components/ui/button.jsx
var $c = _s("group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-all outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
			outline: "border-border bg-background hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
			ghost: "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
			destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
			lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
			icon: "size-8",
			"icon-xs": "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
			"icon-lg": "size-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function el({ className: e, variant: t = "default", size: n = "default", asChild: r = !1, ...i }) {
	return /* @__PURE__ */ (0, fs.jsx)(r ? Ss : "button", {
		"data-slot": "button",
		"data-variant": t,
		"data-size": n,
		className: Qc($c({
			variant: t,
			size: n,
			className: e
		})),
		...i
	});
}
//#endregion
export { d as A, ti as C, Mn as D, Pn as E, s as M, l as N, Nn as O, $r as S, Bn as T, Ti as _, ys as a, ki as b, us as c, ss as d, os as f, ba as g, Xo as h, xs as i, o as j, In as k, ls as l, Y as m, $c as n, bs as o, Yo as p, Qc as r, ds as s, el as t, cs as u, Ei as v, Oa as w, J as x, Di as y };
