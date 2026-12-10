(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/app/admin/mfa/mfa.tsx [app-client] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Mfa
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createBrowserClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
function Mfa() {
    _s();
    const s = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Mfa.useMemo[s]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBrowserClient"])(("TURBOPACK compile-time value", "https://xvuwnekgzzogpvuxymbc.supabase.co"), ("TURBOPACK compile-time value", "sb_publishable_0YU2PzMG91GvjQAfaOnp1A_tgkiIg_s"))
    }["Mfa.useMemo[s]"], []), router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const [factor, setFactor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), [qr, setQr] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), [secret, setSecret] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), [code, setCode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), [msg, setMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(''), [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Mfa.useEffect": ()=>{
            let active = true;
            async function load() {
                const { data, error } = await s.auth.mfa.listFactors();
                if (!active) return;
                if (error) {
                    setMsg('Gagal memuat autentikator. Muat ulang halaman.');
                    setBusy(false);
                    return;
                }
                const verified = data?.totp?.find({
                    "Mfa.useEffect.load": (x)=>x.status === 'verified'
                }["Mfa.useEffect.load"]);
                if (verified) setFactor(verified.id);
                setBusy(false);
            }
            void load();
            return ({
                "Mfa.useEffect": ()=>{
                    active = false;
                }
            })["Mfa.useEffect"];
        }
    }["Mfa.useEffect"], [
        s
    ]);
    async function enroll() {
        setBusy(true);
        setMsg('');
        const { data, error } = await s.auth.mfa.enroll({
            factorType: 'totp',
            friendlyName: 'HIFARA ' + Date.now()
        });
        if (error || !data) {
            setMsg('Pendaftaran autentikator gagal.');
        } else {
            setFactor(data.id);
            setQr(data.totp.qr_code);
            setSecret(data.totp.secret);
        }
        setBusy(false);
    }
    async function verify() {
        setBusy(true);
        setMsg('');
        const { error } = await s.auth.mfa.challengeAndVerify({
            factorId: factor,
            code
        });
        if (error) {
            setMsg('Kode tidak valid atau kedaluwarsa. Coba lagi.');
            setBusy(false);
            return;
        }
        router.replace('/admin');
        router.refresh();
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "form",
        children: [
            msg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "alert",
                role: "status",
                children: msg
            }, void 0, false, {
                fileName: "[project]/app/admin/mfa/mfa.tsx",
                lineNumber: 3,
                columnNumber: 1313
            }, this),
            !factor ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                disabled: busy,
                onClick: enroll,
                children: busy ? 'Memuat…' : 'Daftarkan autentikator'
            }, void 0, false, {
                fileName: "[project]/app/admin/mfa/mfa.tsx",
                lineNumber: 3,
                columnNumber: 1371
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    qr && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Pindai kode QR dengan aplikasi autentikator, atau masukkan kunci secara manual."
                            }, void 0, false, {
                                fileName: "[project]/app/admin/mfa/mfa.tsx",
                                lineNumber: 3,
                                columnNumber: 1472
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                src: qr,
                                alt: "QR pendaftaran autentikator",
                                style: {
                                    width: 220,
                                    height: 220,
                                    objectFit: 'contain'
                                }
                            }, void 0, false, {
                                fileName: "[project]/app/admin/mfa/mfa.tsx",
                                lineNumber: 3,
                                columnNumber: 1558
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pre",
                                children: secret
                            }, void 0, false, {
                                fileName: "[project]/app/admin/mfa/mfa.tsx",
                                lineNumber: 3,
                                columnNumber: 1658
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/mfa/mfa.tsx",
                        lineNumber: 3,
                        columnNumber: 1470
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        children: [
                            "Kode 6 digit",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                inputMode: "numeric",
                                autoComplete: "one-time-code",
                                value: code,
                                maxLength: 6,
                                onChange: (e)=>setCode(e.target.value.replace(/\D/g, ''))
                            }, void 0, false, {
                                fileName: "[project]/app/admin/mfa/mfa.tsx",
                                lineNumber: 3,
                                columnNumber: 1712
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/admin/mfa/mfa.tsx",
                        lineNumber: 3,
                        columnNumber: 1693
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        disabled: busy || code.length !== 6,
                        onClick: verify,
                        children: "Verifikasi dan masuk"
                    }, void 0, false, {
                        fileName: "[project]/app/admin/mfa/mfa.tsx",
                        lineNumber: 3,
                        columnNumber: 1860
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/admin/mfa/mfa.tsx",
                lineNumber: 3,
                columnNumber: 1463
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                href: "/",
                children: "Kembali ke beranda"
            }, void 0, false, {
                fileName: "[project]/app/admin/mfa/mfa.tsx",
                lineNumber: 3,
                columnNumber: 1951
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/admin/mfa/mfa.tsx",
        lineNumber: 3,
        columnNumber: 1285
    }, this);
}
_s(Mfa, "chMtNwQO+qWCLK09ovQAPxA4auI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c = Mfa;
var _c;
__turbopack_context__.k.register(_c, "Mfa");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=app_admin_mfa_mfa_tsx_0q1-52rx5fpjg._.js.map