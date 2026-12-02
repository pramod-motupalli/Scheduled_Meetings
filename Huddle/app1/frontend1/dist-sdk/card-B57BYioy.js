import { T as e, f as t, r as n } from "./button-CMLwJp2v.js";
var r = t("circle-alert", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "8",
		y2: "12",
		key: "1pkeuh"
	}],
	["line", {
		x1: "12",
		x2: "12.01",
		y1: "16",
		y2: "16",
		key: "4dfq90"
	}]
]), i = t("refresh-cw", [
	["path", {
		d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
		key: "v9h5vc"
	}],
	["path", {
		d: "M21 3v5h-5",
		key: "1q7to0"
	}],
	["path", {
		d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
		key: "3uifl3"
	}],
	["path", {
		d: "M8 16H3v5",
		key: "1cv678"
	}]
]), a = e();
function o({ className: e, type: t, ...r }) {
	return /* @__PURE__ */ (0, a.jsx)("input", {
		type: t,
		"data-slot": "input",
		className: n("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0", e),
		...r
	});
}
//#endregion
//#region src/components/ui/card.jsx
function s({ className: e, size: t = "default", ...r }) {
	return /* @__PURE__ */ (0, a.jsx)("div", {
		"data-slot": "card",
		"data-size": t,
		className: n("group/card flex flex-col gap-4 overflow-hidden rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl", e),
		...r
	});
}
function c({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("div", {
		"data-slot": "card-content",
		className: n("px-4 group-data-[size=sm]/card:px-3", e),
		...t
	});
}
//#endregion
export { r as a, i, c as n, o as r, s as t };
