(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/app/estimate.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Estimate
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const money = (x)=>new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
    }).format(x);
function Estimate({ packages, addons, dp }) {
    _s();
    const [text, setText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null), [quote, setQuote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Estimate.useEffect": ()=>{
            const form = document.getElementById('booking-form');
            if (!form) return;
            function update() {
                if (!form) return;
                const f = new FormData(form), p = packages.find({
                    "Estimate.useEffect.update.p": (x)=>x.id === f.get('package')
                }["Estimate.useEffect.update.p"]);
                setQuote(!!p?.quote_only);
                const start = Date.parse(String(f.get('start')) + ':00+07:00'), end = Date.parse(String(f.get('end')) + ':00+07:00'), days = Math.ceil((end - start) / 86400000);
                if (!p || p.quote_only || !Number.isFinite(days) || days < 1 || days > 30) {
                    setText(null);
                    return;
                }
                const chosen = f.getAll('addons'), total = Number(p.price) * days + addons.filter({
                    "Estimate.useEffect.update": (a)=>chosen.includes(a.id)
                }["Estimate.useEffect.update"]).reduce({
                    "Estimate.useEffect.update": (n, a)=>n + Number(a.price)
                }["Estimate.useEffect.update"], 0);
                setText({
                    total,
                    days,
                    dp: Math.ceil(total * dp / 100)
                });
            }
            update();
            form.addEventListener('input', update);
            return ({
                "Estimate.useEffect": ()=>form.removeEventListener('input', update)
            })["Estimate.useEffect"];
        }
    }["Estimate.useEffect"], [
        packages,
        addons,
        dp
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card compact",
        "aria-live": "polite",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "Estimasi biaya internal"
            }, void 0, false, {
                fileName: "[project]/app/estimate.tsx",
                lineNumber: 5,
                columnNumber: 1001
            }, this),
            quote ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Paket khusus: harga akan ditawarkan oleh admin."
            }, void 0, false, {
                fileName: "[project]/app/estimate.tsx",
                lineNumber: 5,
                columnNumber: 1040
            }, this) : text ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            text.days,
                            " hari (standar 12 jam/hari), termasuk tambahan yang dipilih."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/estimate.tsx",
                        lineNumber: 5,
                        columnNumber: 1102
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "metric",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: money(text.total)
                        }, void 0, false, {
                            fileName: "[project]/app/estimate.tsx",
                            lineNumber: 5,
                            columnNumber: 1204
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/estimate.tsx",
                        lineNumber: 5,
                        columnNumber: 1180
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Estimasi DP: ",
                            money(text.dp),
                            " · Sisa: ",
                            money(text.total - text.dp)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/estimate.tsx",
                        lineNumber: 5,
                        columnNumber: 1246
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/estimate.tsx",
                lineNumber: 5,
                columnNumber: 1100
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Pilih jadwal dan paket untuk melihat estimasi biaya internal."
            }, void 0, false, {
                fileName: "[project]/app/estimate.tsx",
                lineNumber: 5,
                columnNumber: 1322
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                children: "Nominal final diverifikasi oleh server saat pengajuan."
            }, void 0, false, {
                fileName: "[project]/app/estimate.tsx",
                lineNumber: 5,
                columnNumber: 1391
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/estimate.tsx",
        lineNumber: 5,
        columnNumber: 952
    }, this);
}
_s(Estimate, "MoGoEUObuxWoBAuo5vGHeipUFG8=");
_c = Estimate;
var _c;
__turbopack_context__.k.register(_c, "Estimate");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=app_estimate_tsx_188y66tq192nq._.js.map