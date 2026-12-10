module.exports=[(()=>{"use strict";return["[project]/app/[[...path]]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$estimate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/estimate.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$modules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/modules.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/actions.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
const dynamic = 'force-dynamic';
const val = (q, k)=>typeof q[k] === 'string' ? q[k] : '';
const publicNav = [
    [
        '/',
        'Beranda'
    ],
    [
        '/armada',
        'Armada'
    ],
    [
        '/paket-rental',
        'Paket rental'
    ],
    [
        '/dokumentasi',
        'Dokumentasi'
    ],
    [
        '/perusahaan',
        'Perusahaan'
    ],
    [
        '/tentang-kami',
        'Tentang kami'
    ]
];
const customerNav = [
    [
        '',
        'Ringkasan'
    ],
    [
        'reservasi',
        'Reservasi saya'
    ],
    [
        'penawaran',
        'Penawaran'
    ],
    [
        'pembayaran',
        'Pembayaran'
    ],
    [
        'notifikasi',
        'Notifikasi'
    ],
    [
        'profil',
        'Profil'
    ],
    [
        'bantuan',
        'Bantuan'
    ]
];
const adminNav = [
    [
        '',
        'Ringkasan bisnis'
    ],
    [
        'reservasi',
        'Reservasi'
    ],
    [
        'kalender',
        'Kalender rental'
    ],
    [
        'armada',
        'Armada'
    ],
    [
        'pengemudi-kru',
        'Pengemudi & kru'
    ],
    [
        'perawatan',
        'Perawatan'
    ],
    [
        'paket',
        'Paket rental'
    ],
    [
        'layanan-tambahan',
        'Layanan tambahan'
    ],
    [
        'pelanggan',
        'Pelanggan'
    ],
    [
        'penawaran',
        'Penawaran'
    ],
    [
        'pembayaran',
        'Pembayaran'
    ],
    [
        'invoice',
        'Invoice'
    ],
    [
        'refund',
        'Pengembalian dana'
    ],
    [
        'laporan',
        'Laporan'
    ],
    [
        'konten',
        'Konten website'
    ],
    [
        'media',
        'Media'
    ],
    [
        'pengaturan',
        'Pengaturan'
    ],
    [
        'pengguna',
        'Pengguna'
    ],
    [
        'audit',
        'Riwayat audit'
    ]
];
function Brand({ theme = 'light' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        className: "brand",
        href: "/",
        "aria-label": "HIFARA Beranda",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
            className: "brand-logo",
            src: theme === 'dark' ? '/hifara-dark.svg' : '/hifara-light.svg',
            alt: "HIFARA — Transportasi & Perjalanan"
        }, void 0, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 8,
            columnNumber: 125
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 8,
        columnNumber: 64
    }, this);
}
function Btn({ href, children, kind = '' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: 'btn ' + kind,
        children: children
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 9,
        columnNumber: 98
    }, this);
}
function Status({ value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: 'pill ' + String(value),
        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["label"])(value)
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 10,
        columnNumber: 45
    }, this);
}
function Empty({ children = 'Belum ada data.' }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "blank",
        children: children
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 11,
        columnNumber: 81
    }, this);
}
function Hidden({ name, value }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        type: "hidden",
        name: name,
        value: String(value ?? '')
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 12,
        columnNumber: 62
    }, this);
}
function Input({ name, label: caption, type = 'text', value, required = false, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: type === 'checkbox' ? 'check' : '',
        children: type === 'checkbox' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "checkbox",
                    name: name,
                    defaultChecked: !!value,
                    required: required
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 13,
                    columnNumber: 251
                }, this),
                caption
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 13,
            columnNumber: 249
        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                caption,
                type === 'textarea' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                    name: name,
                    defaultValue: value ?? '',
                    required: required,
                    maxLength: 10000
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 13,
                    columnNumber: 375
                }, this) : type === 'select' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    name: name,
                    defaultValue: value ?? '',
                    required: required,
                    children: children
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 13,
                    columnNumber: 478
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    name: name,
                    type: type,
                    defaultValue: type === 'file' ? undefined : value ?? '',
                    required: required,
                    min: type === 'number' ? 0 : undefined,
                    step: type === 'number' ? 1 : undefined,
                    accept: type === 'file' ? '.jpg,.jpeg,.png,.pdf,.webp' : undefined
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 13,
                    columnNumber: 563
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 13,
            columnNumber: 345
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 13,
        columnNumber: 182
    }, this);
}
function Title({ title, desc }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "eyebrow",
                children: "HIFARA / Layanan perjalanan"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 14,
                columnNumber: 67
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: title
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 14,
                columnNumber: 125
            }, this),
            desc && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: desc
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 14,
                columnNumber: 148
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 14,
        columnNumber: 65
    }, this);
}
function DataTable({ heads, items }) {
    return items.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "tablebox",
        tabIndex: 0,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                        children: heads.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                children: h
                            }, h, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 15,
                                columnNumber: 169
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 15,
                        columnNumber: 151
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 15,
                    columnNumber: 144
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                    children: items.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: r.map((c, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                    children: c
                                }, j, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 15,
                                    columnNumber: 255
                                }, this))
                        }, i, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 15,
                            columnNumber: 229
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 15,
                    columnNumber: 204
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 15,
            columnNumber: 137
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 15,
        columnNumber: 98
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {}, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 15,
        columnNumber: 307
    }, this);
}
async function list(table) {
    return await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rows"])(table);
}
async function one(table, col, id) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["configured"])()) return null;
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])();
    const { data, error } = await s.from(table).select('*').eq(col, id).maybeSingle();
    if (error) throw new Error('Data tidak tersedia');
    return data;
}
async function settings() {
    return await one('settings', 'id', 'main');
}
async function PublicLayout({ children, notice }) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["identity"])(), s = await settings();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                className: "skip",
                href: "#konten",
                children: "Lewati ke konten"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 19,
                columnNumber: 142
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "header",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Brand, {}, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 246
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "nav",
                            "aria-label": "Menu utama",
                            children: [
                                publicNav.map(([h, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: h,
                                        children: t
                                    }, h, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 19,
                                        columnNumber: 323
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: a ? '/akun' : '/masuk',
                                    children: a ? 'Akun saya' : 'Masuk'
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 358
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 254
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                            href: "/reservasi",
                            kind: "gold",
                            children: "Pesan sekarang"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 426
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                            className: "menu",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                    children: "Menu"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 507
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    className: "navlinks",
                                    children: [
                                        ...publicNav,
                                        [
                                            '/galeri',
                                            'Galeri'
                                        ],
                                        [
                                            '/faq',
                                            'FAQ'
                                        ],
                                        [
                                            '/kontak',
                                            'Kontak'
                                        ],
                                        [
                                            a ? '/akun' : '/masuk',
                                            a ? 'Akun saya' : 'Masuk'
                                        ]
                                    ].map(([h, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: h,
                                            children: t
                                        }, h, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 19,
                                            columnNumber: 685
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 530
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 481
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 19,
                    columnNumber: 224
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 19,
                columnNumber: 197
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                id: "konten",
                children: [
                    !(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["configured"])() && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap alert",
                        children: "Mode persiapan. Hubungkan Supabase untuk mengaktifkan akun, katalog dan reservasi."
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 19,
                        columnNumber: 785
                    }, this),
                    notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "wrap alert",
                        role: "status",
                        children: notice
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 19,
                        columnNumber: 911
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 19,
                columnNumber: 751
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                className: "footer",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap grid",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Brand, {}, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1044
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "PT. Hilya Fatiyah Rachmat"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1052
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: s?.address || 'Informasi alamat akan dipublikasikan.'
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1084
                                }, this),
                                s?.phone && /^62\d{7,14}$/.test(s.phone) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: 'https://wa.me/' + s.phone,
                                    children: "WhatsApp resmi"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1185
                                }, this),
                                s?.email && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: s.email
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1250
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 1039
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Jelajahi"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1278
                                }, this),
                                [
                                    [
                                        '/galeri',
                                        'Galeri'
                                    ],
                                    [
                                        '/faq',
                                        'Pertanyaan umum'
                                    ],
                                    [
                                        '/kontak',
                                        'Hubungi kami'
                                    ],
                                    [
                                        '/lacak-reservasi',
                                        'Lacak reservasi'
                                    ],
                                    [
                                        '/admin/masuk',
                                        'Masuk admin'
                                    ]
                                ].map(([h, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: h,
                                        children: t
                                    }, h, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 19,
                                        columnNumber: 1456
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 1273
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Informasi legal"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1502
                                }, this),
                                [
                                    [
                                        '/syarat-ketentuan',
                                        'Syarat & ketentuan'
                                    ],
                                    [
                                        '/kebijakan-privasi',
                                        'Kebijakan privasi'
                                    ],
                                    [
                                        '/kebijakan-pembatalan',
                                        'Pembatalan'
                                    ]
                                ].map(([h, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: h,
                                        children: t
                                    }, h, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 19,
                                        columnNumber: 1667
                                    }, this)),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: [
                                        "© ",
                                        new Date().getFullYear(),
                                        " HIFARA"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 19,
                                    columnNumber: 1702
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 19,
                            columnNumber: 1497
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 19,
                    columnNumber: 1012
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 19,
                columnNumber: 985
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 19,
        columnNumber: 140
    }, this);
}
function Portal({ admin, section, children, notice }) {
    const root = admin ? '/admin' : '/akun', nav = admin ? adminNav : customerNav;
    const links = nav.map(([p, t])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
            className: p === section ? 'active' : '',
            href: root + (p ? '/' + p : ''),
            children: t
        }, p, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 20,
            columnNumber: 214
        }, this));
    const logout = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authAction"],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "mode",
                value: "logout"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 20,
                columnNumber: 340
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                className: "btn light",
                children: "Keluar"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 20,
                columnNumber: 376
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 20,
        columnNumber: 314
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "portal",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: "sidebar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Brand, {}, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 487
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                        className: "menu",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                children: [
                                    "Menu ",
                                    admin ? 'admin' : 'akun'
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 20,
                                columnNumber: 521
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "navlinks",
                                children: [
                                    links,
                                    logout
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 20,
                                columnNumber: 567
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 495
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        "aria-label": "Navigasi dashboard",
                        children: links
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 624
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "desktop-exit",
                        children: logout
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 674
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 20,
                columnNumber: 460
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "main",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "route",
                        children: [
                            admin ? 'Panel pengelola' : 'Portal pelanggan',
                            " / HIFARA"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 749
                    }, this),
                    notice && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "alert",
                        role: "status",
                        children: notice
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 20,
                        columnNumber: 840
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 20,
                columnNumber: 726
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 20,
        columnNumber: 436
    }, this);
}
function Catalog({ items, kind }) {
    return items.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "grid",
        children: items.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                className: "card",
                children: [
                    kind === 'armada' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        alt: 'Ilustrasi atau foto ' + x.name,
                        src: x.image_url || '/hiace.svg'
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 200
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: x.name
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 275
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pre",
                        children: x.description
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 292
                    }, this),
                    kind === 'armada' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Kapasitas ",
                            x.capacity,
                            " penumpang"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 347
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                        children: x.quote_only ? 'Minta penawaran' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(x.price) + (kind === 'paket-rental' ? ' / 24 jam' : ' / perjalanan')
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 387
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "actions",
                        children: [
                            kind !== 'dokumentasi' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                href: '/' + kind + '/' + x.slug,
                                kind: "light",
                                children: "Lihat detail"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 21,
                                columnNumber: 553
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                href: '/reservasi?' + (kind === 'armada' ? 'fleet=' + x.id : kind === 'paket-rental' ? 'package=' + x.id : ''),
                                children: "Pesan"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 21,
                                columnNumber: 617
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 21,
                        columnNumber: 505
                    }, this)
                ]
            }, x.id, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 21,
                columnNumber: 145
            }, this))
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 21,
        columnNumber: 109
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
        children: "Katalog belum dipublikasikan. Silakan kembali setelah layanan tersedia."
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 21,
        columnNumber: 752
    }, this);
}
function SearchForm({ q = {} }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "form card",
        method: "get",
        action: "/reservasi",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: "Cek jadwal perjalanan"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 109
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "two",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "start",
                        label: "Mulai (WIB)",
                        type: "datetime-local",
                        value: val(q, 'start'),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 22,
                        columnNumber: 160
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "end",
                        label: "Selesai (WIB)",
                        type: "datetime-local",
                        value: val(q, 'end'),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 22,
                        columnNumber: 255
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 139
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "two",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "destination",
                        label: "Tujuan",
                        value: val(q, 'destination'),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 22,
                        columnNumber: 375
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "passengers",
                        label: "Penumpang",
                        type: "number",
                        value: val(q, 'passengers') || 1,
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 22,
                        columnNumber: 455
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 354
            }, this),
            val(q, 'fleet') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "fleet",
                value: val(q, 'fleet')
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 576
            }, this),
            val(q, 'package') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "package",
                value: val(q, 'package')
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 642
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                children: "Cek ketersediaan"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 22,
                columnNumber: 692
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 22,
        columnNumber: 48
    }, this);
}
async function Home() {
    const fleet = (await list('fleet')).filter((x)=>x.active), packages = (await list('packages')).filter((x)=>x.active);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "hero",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "eyebrow",
                                    children: "Transportasi premium · Perjalanan terencana"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 197
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    children: [
                                        "Perjalanan nyaman.",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 23,
                                            columnNumber: 293
                                        }, this),
                                        "Lebih berkelas."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 271
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Rencanakan perjalanan keluarga, bisnis, atau rombongan bersama HIFARA. Pilih armada dan ajukan reservasi dalam satu platform."
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 318
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "actions",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                            href: "/reservasi",
                                            kind: "gold",
                                            children: "Cek ketersediaan"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 23,
                                            columnNumber: 475
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                            href: "/armada",
                                            kind: "outline",
                                            children: "Lihat armada"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 23,
                                            columnNumber: 532
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 450
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 192
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "visual",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: fleet[0]?.image_url || '/hiace.svg',
                                    alt: "Ilustrasi kendaraan rental HIFARA"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 621
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "hero-art",
                                    children: fleet[0]?.image_url ? 'Armada HIFARA' : 'Ilustrasi kendaraan — foto aktual menyusul'
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 707
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 597
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 166
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 140
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "eyebrow",
                                    children: "01 / Reservasi"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 905
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Ke mana perjalanan Anda berikutnya?"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 950
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Cek jadwal, pilih paket, dan pantau reservasi dari akun Anda."
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 994
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 900
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchForm, {}, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1068
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 874
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 845
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "eyebrow",
                            children: "02 / Armada"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1148
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Pilihan kendaraan"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1190
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Catalog, {
                            items: fleet.slice(0, 3),
                            kind: "armada"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1216
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 1126
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 1097
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "eyebrow",
                            children: "03 / Paket"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1332
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Layanan sesuai kebutuhan"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1373
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Catalog, {
                            items: packages.slice(0, 3),
                            kind: "paket-rental"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1406
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 1310
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 1281
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap grid",
                    children: [
                        [
                            'Perjalanan keluarga',
                            'Rencanakan perjalanan bersama orang terdekat.'
                        ],
                        [
                            'Perjalanan bisnis',
                            'Ajukan kebutuhan perjalanan perusahaan.'
                        ],
                        [
                            'Dokumentasi perjalanan',
                            'Tambahkan foto, video atau dokumentasi drone sesuai ketersediaan.'
                        ]
                    ].map(([t, d])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: t
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 1813
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: d
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 1825
                                }, this)
                            ]
                        }, t, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1783
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 1509
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 1480
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: "section",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "wrap",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Empat langkah menuju perjalanan Anda"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1910
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid",
                            children: [
                                'Cek jadwal',
                                'Masuk dan ajukan',
                                'Bayar dan konfirmasi',
                                'Siap melakukan perjalanan'
                            ].map((x, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "card",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "eyebrow",
                                            children: [
                                                "0",
                                                i + 1
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 23,
                                            columnNumber: 2104
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                            children: x
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 23,
                                            columnNumber: 2141
                                        }, this)
                                    ]
                                }, x, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 2074
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 1955
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "actions",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                    href: "/perusahaan",
                                    children: "Minta penawaran perusahaan"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 2192
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                    href: "/faq",
                                    kind: "light",
                                    children: "Pertanyaan umum"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 23,
                                    columnNumber: 2248
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 23,
                            columnNumber: 2167
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 23,
                    columnNumber: 1888
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 23,
                columnNumber: 1859
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 23,
        columnNumber: 138
    }, this);
}
function AuthForm({ mode, q }) {
    const register = mode === 'register', reset = mode === 'reset', update = mode === 'update', admin = mode === 'admin';
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "wrap",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "card auth",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    children: register ? 'Buat akun' : reset ? 'Lupa kata sandi' : update ? 'Atur ulang kata sandi' : admin ? 'Masuk pengelola' : 'Masuk ke akun'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 24,
                    columnNumber: 210
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: admin ? 'Khusus pengelola HIFARA.' : 'Kelola perjalanan Anda dalam satu akun.'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 24,
                    columnNumber: 336
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["authAction"],
                    className: "form",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "mode",
                            value: mode
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 462
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "next",
                            value: val(q, 'next')
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 496
                        }, this),
                        register && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "name",
                                    label: "Nama lengkap",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 24,
                                    columnNumber: 552
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "phone",
                                    label: "Nomor WhatsApp",
                                    type: "tel",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 24,
                                    columnNumber: 602
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 550
                        }, this),
                        !update && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "email",
                            label: "Email",
                            type: "email",
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 680
                        }, this),
                        !reset && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "password",
                            label: "Kata sandi (minimal 8 karakter)",
                            type: "password",
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 747
                        }, this),
                        register && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/syarat-ketentuan",
                                            children: "Syarat & ketentuan"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 24,
                                            columnNumber: 853
                                        }, this),
                                        " · ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/kebijakan-privasi",
                                            children: "Kebijakan privasi"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 24,
                                            columnNumber: 912
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 24,
                                    columnNumber: 850
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "consent",
                                    label: "Saya menyetujui syarat dan kebijakan privasi.",
                                    type: "checkbox",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 24,
                                    columnNumber: 972
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 848
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: register ? 'Daftar' : reset ? 'Kirim tautan' : update ? 'Simpan kata sandi' : 'Masuk'
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 1078
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 24,
                    columnNumber: 419
                }, this),
                !register && !reset && !update && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "actions",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/lupa-kata-sandi",
                            children: "Lupa kata sandi"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 1231
                        }, this),
                        !admin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: '/daftar?next=' + encodeURIComponent(val(q, 'next') || '/akun'),
                            children: "Daftar akun"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 24,
                            columnNumber: 1292
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 24,
                    columnNumber: 1206
                }, this),
                register && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/masuk",
                    children: "Sudah memiliki akun?"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 24,
                    columnNumber: 1401
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 24,
            columnNumber: 179
        }, this)
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 24,
        columnNumber: 157
    }, this);
}
async function BookingForm({ q, admin = false }) {
    const s = await settings(), a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["identity"])();
    let fleet = (await list('fleet')).filter((x)=>x.active), packages = (await list('packages')).filter((x)=>x.active), addons = (await list('addons')).filter((x)=>x.active);
    const start = val(q, 'start'), end = val(q, 'end'), pass = val(q, 'passengers');
    const checked = !!start && !!end && !!pass;
    let message = '';
    if (checked && (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["configured"])()) {
        const valid = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
        if (!valid.test(start) || !valid.test(end) || !/^\d+$/.test(pass)) {
            fleet = [];
            message = 'Tanggal atau jumlah penumpang tidak valid.';
        } else {
            const client = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])(), { data, error } = await client.rpc('available_fleet', {
                p_start: start + ':00+07:00',
                p_end: end + ':00+07:00',
                p_passengers: Number(pass)
            });
            fleet = fleet.filter((x)=>(data || []).includes(x.id));
            if (error) message = 'Pemeriksaan jadwal gagal.';
        }
    }
    if (!s?.booking_enabled) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
        children: "Reservasi belum dibuka. Hubungi pengelola untuk informasi."
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 25,
        columnNumber: 869
    }, this);
    const back = '/reservasi?' + new URLSearchParams(Object.entries(q).filter((x)=>typeof x[1] === 'string')).toString();
    const customers = admin ? (await list('profiles')).filter((x)=>x.role === 'customer') : [];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stack",
        children: [
            !admin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(SearchForm, {
                q: q
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1195
            }, this),
            message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "alert",
                children: message
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1226
            }, this),
            !admin && !checked ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
                children: "Isi jadwal terlebih dahulu untuk melihat kendaraan yang tersedia."
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1283
            }, this) : !fleet.length || !packages.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
                children: "Tidak ada armada atau paket tersedia pada jadwal ini."
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1396
            }, this) : !a ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: [
                            fleet.length,
                            " armada tersedia"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 1490
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Masuk atau daftar untuk melanjutkan pemesanan."
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 1529
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "actions",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                href: '/masuk?next=' + encodeURIComponent(back),
                                children: "Masuk"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 1607
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                href: '/daftar?next=' + encodeURIComponent(back),
                                kind: "light",
                                children: "Daftar"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 1670
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 1582
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1468
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                className: "form card",
                id: "booking-form",
                action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["bookingAction"],
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Rincian reservasi"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 1830
                    }, this),
                    admin && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "offline",
                                value: "on"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 1866
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "customer",
                                label: "Akun pelanggan",
                                type: "select",
                                required: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Pilih pelanggan"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 25,
                                        columnNumber: 1970
                                    }, this),
                                    customers.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: x.id,
                                            children: [
                                                x.name,
                                                " · ",
                                                x.phone
                                            ]
                                        }, x.id, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 25,
                                            columnNumber: 2029
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 1901
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 1864
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "two",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "start",
                                label: "Mulai (WIB)",
                                type: "datetime-local",
                                value: start,
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 2125
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "end",
                                label: "Selesai (WIB)",
                                type: "datetime-local",
                                value: end,
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 2211
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2104
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "fleet",
                        label: "Armada",
                        type: "select",
                        value: fleet.some((x)=>x.id === val(q, 'fleet')) ? val(q, 'fleet') : fleet[0]?.id,
                        required: true,
                        children: fleet.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: x.id,
                                children: [
                                    x.name,
                                    " · ",
                                    x.capacity,
                                    " penumpang"
                                ]
                            }, x.id, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 2446
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2301
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "package",
                        label: "Paket",
                        type: "select",
                        value: packages.some((x)=>x.id === val(q, 'package')) ? val(q, 'package') : packages[0]?.id,
                        required: true,
                        children: packages.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: x.id,
                                children: [
                                    x.name,
                                    " — ",
                                    x.quote_only ? 'Minta penawaran' : (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(x.price) + '/24 jam'
                                ]
                            }, x.id, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 25,
                                columnNumber: 2689
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2530
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "destination",
                        label: "Tujuan",
                        value: val(q, 'destination'),
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2809
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "pickup",
                        label: "Lokasi penjemputan",
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2889
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "passengers",
                        label: "Jumlah penumpang",
                        type: "number",
                        value: pass || 1,
                        required: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 2947
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: "Layanan tambahan"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 3037
                    }, this),
                    addons.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                            className: "check",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "checkbox",
                                    name: "addons",
                                    value: x.id
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 25,
                                    columnNumber: 3113
                                }, this),
                                x.name,
                                " · ",
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(x.price)
                            ]
                        }, x.id, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 25,
                            columnNumber: 3077
                        }, this)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                        name: "notes",
                        label: "Catatan perjalanan",
                        type: "textarea"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 3202
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Tarif tetap dihitung berdasarkan setiap kelipatan 24 jam, ditambah layanan tambahan. DP ",
                            s.dp_percent,
                            "%. Harga final dihitung oleh server. Paket khusus menunggu penawaran admin."
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 3266
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$estimate$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        packages: packages.map((x)=>({
                                id: x.id,
                                price: Number(x.price),
                                quote_only: x.quote_only
                            })),
                        addons: addons.map((x)=>({
                                id: x.id,
                                price: Number(x.price)
                            })),
                        dp: Number(s.dp_percent)
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 3450
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        children: "Ajukan reservasi"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 25,
                        columnNumber: 3631
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 25,
                columnNumber: 1761
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 25,
        columnNumber: 1163
    }, this);
}
async function PublicPage({ path, q }) {
    const p = path[0] || '', id = path[1];
    let body;
    const auth = {
        'masuk': 'login',
        'daftar': 'register',
        'lupa-kata-sandi': 'reset',
        'atur-ulang-kata-sandi': 'update'
    };
    if (!p) body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Home, {}, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 26,
        columnNumber: 259
    }, this);
    else if (auth[p] || p === 'admin' && id === 'masuk') body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthForm, {
        mode: p === 'admin' ? 'admin' : auth[p],
        q: q
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 26,
        columnNumber: 315
    }, this);
    else if (p === 'verifikasi-email') body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "wrap section",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                title: "Verifikasi email"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 26,
                columnNumber: 438
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "Buka pesan verifikasi yang dikirim ke email Anda."
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 26,
                columnNumber: 471
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                href: "/masuk",
                children: "Kembali masuk"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 26,
                columnNumber: 527
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 26,
        columnNumber: 404
    }, this);
    else if (p === 'reservasi') body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "wrap section",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                title: "Reservasi perjalanan",
                desc: "Pilih jadwal dan layanan yang Anda butuhkan."
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 26,
                columnNumber: 639
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BookingForm, {
                q: q
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 26,
                columnNumber: 728
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 26,
        columnNumber: 605
    }, this);
    else if (p === 'lacak-reservasi') (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["redirect"])('/akun/reservasi');
    else if ([
        'armada',
        'paket-rental',
        'dokumentasi'
    ].includes(p)) {
        const kind = p, table = p === 'armada' ? 'fleet' : p === 'paket-rental' ? 'packages' : 'addons', items = (await list(table)).filter((x)=>x.active && (!id || x.slug === id));
        if (id && !items.length) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "wrap section",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                    title: id ? items[0].name : p === 'armada' ? 'Armada HIFARA' : p === 'paket-rental' ? 'Paket rental' : 'Dokumentasi perjalanan',
                    desc: "Pilih layanan sesuai kebutuhan perjalanan Anda."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 1135
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Catalog, {
                    items: items,
                    kind: kind
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 1311
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 26,
            columnNumber: 1101
        }, this);
    } else if ([
        'perusahaan',
        'kontak'
    ].includes(p)) {
        const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["identity"])(), s = await settings();
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "wrap section",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                    title: p === 'perusahaan' ? 'Layanan perusahaan' : 'Hubungi kami',
                    desc: "Ceritakan kebutuhan perjalanan Anda kepada tim HIFARA."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 1487
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Informasi HIFARA"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1661
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "PT. Hilya Fatiyah Rachmat"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1686
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: s?.address
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1718
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: s?.email
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1737
                                }, this),
                                s?.phone && /^62\d{7,14}$/.test(s.phone) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                    href: 'https://wa.me/' + s.phone,
                                    children: "Hubungi WhatsApp"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 1795
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 26,
                            columnNumber: 1639
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: a ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                className: "form",
                                action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                        name: "mode",
                                        value: "inquiry"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 1933
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                        name: "kind",
                                        value: p
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 1970
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                        name: "message",
                                        label: p === 'perusahaan' ? 'Nama perusahaan, PIC, jadwal, jumlah kendaraan dan kebutuhan invoice' : 'Pesan Anda',
                                        type: "textarea",
                                        required: true
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 2001
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        children: "Kirim permintaan"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 2158
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 26,
                                columnNumber: 1886
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: "Masuk untuk mengirim pesan yang dapat dipantau melalui akun Anda."
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 2201
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                        href: '/masuk?next=/' + p,
                                        children: "Masuk"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 26,
                                        columnNumber: 2273
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 26,
                                columnNumber: 2199
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 26,
                            columnNumber: 1861
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 1618
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 26,
            columnNumber: 1453
        }, this);
    } else if (p === 'galeri') {
        const items = (await list('content')).filter((x)=>x.published && x.slug.startsWith('galeri-'));
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "wrap section",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                    title: "Galeri perjalanan"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 2492
                }, this),
                items.length ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "grid",
                    children: items.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                            className: "card",
                            children: [
                                x.image_url && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    alt: x.title,
                                    src: x.image_url
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 2627
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: x.title
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 2666
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "pre",
                                    children: x.body
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 26,
                                    columnNumber: 2684
                                }, this)
                            ]
                        }, x.id, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 26,
                            columnNumber: 2576
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 2540
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
                    children: "Galeri belum dipublikasikan."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 2734
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 26,
            columnNumber: 2458
        }, this);
    } else if ([
        'tentang-kami',
        'faq',
        'syarat-ketentuan',
        'kebijakan-privasi',
        'kebijakan-pembatalan'
    ].includes(p)) {
        const content = await one('content', 'slug', p);
        const names = {
            'tentang-kami': 'Tentang HIFARA',
            faq: 'Pertanyaan umum',
            'syarat-ketentuan': 'Syarat dan ketentuan',
            'kebijakan-privasi': 'Kebijakan privasi',
            'kebijakan-pembatalan': 'Kebijakan pembatalan'
        };
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
            className: "wrap section",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Title, {
                    title: content?.published ? content.title : names[p]
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 3197
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "card pre",
                    children: content?.published ? content.body : p === 'tentang-kami' ? 'HIFARA — PT. Hilya Fatiyah Rachmat. Layanan transportasi dan perjalanan. Profil resmi menunggu publikasi.' : 'Informasi resmi belum dipublikasikan oleh pengelola.'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 26,
                    columnNumber: 3255
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 26,
            columnNumber: 3163
        }, this);
    } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PublicLayout, {
        notice: val(q, 'pesan'),
        children: body
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 26,
        columnNumber: 3537
    }, this);
}
function bookingStatus(b) {
    return b.status === 'menunggu_dp' && b.hold_until && new Date(b.hold_until).getTime() <= Date.now() ? 'kedaluwarsa' : b.status;
}
function BookingTable({ items, admin = false }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
        heads: [
            'Kode',
            'Armada / Tujuan',
            'Jadwal mulai',
            'Status',
            'Total'
        ],
        items: items.map((b)=>[
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: admin ? '/admin/reservasi/' + b.id : '/akun/reservasi/' + b.code,
                    children: b.code
                }, "code", false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 28,
                    columnNumber: 179
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        b.snapshot?.fleet,
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 28,
                            columnNumber: 299
                        }, this),
                        b.destination
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 28,
                    columnNumber: 278
                }, this),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.start_at),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                    value: bookingStatus(b)
                }, "status", false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 28,
                    columnNumber: 341
                }, this),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(b.total)
            ])
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 28,
        columnNumber: 80
    }, this);
}
async function PaymentTable({ items, admin = false }) {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])();
    const links = await Promise.all(items.map(async (p)=>{
        const { data } = await s.storage.from('proofs').createSignedUrl(p.proof_path, 120);
        return data?.signedUrl;
    }));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
        heads: [
            'Tanggal',
            'Nominal',
            'Status',
            'Bukti',
            ...admin ? [
                'Tindakan'
            ] : []
        ],
        items: items.map((p, i)=>[
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(p.created_at),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(p.amount),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                            value: p.status
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 29,
                            columnNumber: 409
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: p.note
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 29,
                            columnNumber: 435
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 29,
                    columnNumber: 407
                }, this),
                links[i] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                    href: links[i],
                    target: "_blank",
                    rel: "noreferrer",
                    children: "Lihat bukti"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 29,
                    columnNumber: 463
                }, this) : 'Tidak tersedia',
                ...admin ? [
                    p.status === 'menunggu' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "form",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "verify"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 625
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: p.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 661
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "back",
                                value: "/admin/pembayaran"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 693
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "decision",
                                label: "Keputusan",
                                type: "select",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "accept",
                                        children: "Terima"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 29,
                                        columnNumber: 795
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "reject",
                                        children: "Tolak"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 29,
                                        columnNumber: 833
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 740
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "note",
                                label: "Catatan"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 878
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Simpan verifikasi"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 29,
                                columnNumber: 914
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 29,
                        columnNumber: 581
                    }, this) : 'Sudah diperiksa'
                ] : []
            ])
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 29,
        columnNumber: 260
    }, this);
}
async function Detail({ b, admin = false }) {
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])();
    const { data: pay } = await s.from('payments').select('*').eq('booking_id', b.id).order('created_at', {
        ascending: false
    });
    const { data: refunds } = await s.from('refunds').select('*').eq('booking_id', b.id);
    const paid = (pay || []).filter((x)=>x.status === 'diterima').reduce((t, x)=>t + Number(x.amount), 0), pending = (pay || []).filter((x)=>x.status === 'menunggu').reduce((t, x)=>t + Number(x.amount), 0);
    const refunded = (refunds || []).reduce((t, x)=>t + Number(x.amount), 0);
    const status = bookingStatus(b), back = '/admin/reservasi/' + b.id;
    const config = await settings();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "stack",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: b.code
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 637
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                        value: status
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 676
                    }, this),
                    b.cancel_requested && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "alert",
                        children: "Pelanggan meminta pembatalan."
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 721
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        children: b.snapshot?.fleet
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 780
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            b.snapshot?.package,
                            " · ",
                            b.passengers,
                            " penumpang"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 808
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Jadwal:"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 866
                            }, this),
                            " ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.start_at),
                            " – ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.end_at)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 863
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Penjemputan:"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 937
                            }, this),
                            " ",
                            b.pickup
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 934
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: "Tujuan:"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 984
                            }, this),
                            " ",
                            b.destination
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 981
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "pre",
                        children: b.notes
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 1028
                    }, this),
                    b.hold_until && status === 'menunggu_dp' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Batas pembayaran: ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.hold_until)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 1099
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid",
                        children: [
                            [
                                'Total',
                                b.total
                            ],
                            [
                                'DP',
                                b.dp
                            ],
                            [
                                'Diterima',
                                paid
                            ],
                            [
                                'Menunggu verifikasi',
                                pending
                            ],
                            [
                                'Sisa tagihan',
                                Math.max(0, b.total - paid)
                            ],
                            [
                                'Refund tercatat',
                                refunded
                            ]
                        ].map(([t, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card metric compact",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 1388
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(v)
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 1406
                                    }, this)
                                ]
                            }, String(t), true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1335
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 1146
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 654
            }, this),
            admin ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                children: [
                    [
                        'menunggu_penawaran',
                        'penawaran_tersedia'
                    ].includes(status) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "card form",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Penawaran harga"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1595
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "offer"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1619
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1654
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "back",
                                value: back
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1686
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "total",
                                label: "Total penawaran (Rp)",
                                type: "number",
                                value: b.total,
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1720
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Kirim penawaran"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 1809
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 1546
                    }, this),
                    [
                        'menunggu_penawaran',
                        'penawaran_tersedia',
                        'menunggu_dp',
                        'menunggu_verifikasi',
                        'terkonfirmasi',
                        'berlangsung'
                    ].includes(status) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "card form",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Ubah status"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2027
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "status"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2047
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2083
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "back",
                                value: back
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2115
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "status",
                                label: "Status baru",
                                type: "select",
                                children: [
                                    status === 'terkonfirmasi' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "berlangsung",
                                        children: "Perjalanan berlangsung"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 2231
                                    }, this),
                                    status === 'berlangsung' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "selesai",
                                        children: "Selesai"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 2315
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "dibatalkan",
                                        children: "Batalkan reservasi"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 2356
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2149
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "confirm",
                                type: "checkbox",
                                label: "Saya memastikan perubahan ini benar.",
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2419
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Simpan status"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2512
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 1978
                    }, this),
                    [
                        'terkonfirmasi',
                        'berlangsung'
                    ].includes(status) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "card form",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Tugaskan pengemudi atau kru"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2650
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "assign"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2686
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2722
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "back",
                                value: back
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2754
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "crew",
                                label: "Kru",
                                type: "select",
                                required: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Pilih kru"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 30,
                                        columnNumber: 2842
                                    }, this),
                                    (await list('crew')).filter((x)=>x.active).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: x.id,
                                            children: [
                                                x.name,
                                                " · ",
                                                x.kind
                                            ]
                                        }, x.id, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 30,
                                            columnNumber: 2926
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2788
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Simpan penugasan"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 2996
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 2601
                    }, this),
                    status === 'dibatalkan' && paid > refunded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "card form",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Catat refund yang sudah ditransfer"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3125
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "refund"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3168
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3204
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "back",
                                value: back
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3236
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "amount",
                                label: "Nominal",
                                type: "number",
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3270
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "note",
                                label: "Referensi transfer / alasan",
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3331
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Catat pengembalian"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3396
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 3076
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 1461
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid",
                children: [
                    status === 'penawaran_tersedia' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "form card",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "accept"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3552
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3588
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "code",
                                value: b.code
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3620
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Penawaran tersedia"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3656
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Terima penawaran untuk menahan jadwal jika masih tersedia."
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3683
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Terima penawaran"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3748
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 3500
                    }, this),
                    [
                        'menunggu_dp',
                        'terkonfirmasi',
                        'berlangsung',
                        'selesai'
                    ].includes(status) && b.total - paid - pending > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                        className: "card form",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Ajukan pembayaran"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3940
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "pre",
                                children: config?.bank_details || 'Rekening resmi belum dikonfigurasi. Jangan melakukan transfer.'
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 3966
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "payment"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4077
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4114
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "code",
                                value: b.code
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4146
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "amount",
                                label: "Nominal transfer (Rp)",
                                type: "number",
                                value: status === 'menunggu_dp' ? b.dp : b.total - paid - pending,
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4182
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                name: "proof",
                                label: "Bukti transfer (JPG, PNG, PDF)",
                                type: "file",
                                required: true
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4314
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                disabled: !config?.bank_details,
                                children: "Unggah bukti pembayaran"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4395
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 3888
                    }, this),
                    !b.cancel_requested && [
                        'menunggu_penawaran',
                        'penawaran_tersedia',
                        'menunggu_dp',
                        'menunggu_verifikasi',
                        'terkonfirmasi'
                    ].includes(status) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                        className: "form card",
                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                children: "Perlu membatalkan?"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4664
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Admin akan meninjau permintaan pembatalan."
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4691
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "mode",
                                value: "cancel"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4740
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "id",
                                value: b.id
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4776
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                name: "code",
                                value: b.code
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4808
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                children: "Ajukan pembatalan"
                            }, void 0, false, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 30,
                                columnNumber: 4844
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 4612
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 3446
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Riwayat pembayaran"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 4893
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentTable, {
                items: pay || [],
                admin: admin
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 4920
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Dokumen transaksi"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 4965
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "card",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        children: [
                            "Ringkasan tagihan ",
                            b.code
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 5013
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "PT. Hilya Fatiyah Rachmat · HIFARA"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 5048
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: [
                            "Total: ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(b.total),
                            " | Diterima: ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(paid),
                            " | Pengembalian: ",
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(refunded)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 5089
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        children: "Gunakan menu cetak browser untuk menyimpan ringkasan sebagai PDF. Ini bukan faktur pajak."
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 5182
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                        href: (admin ? '/admin/invoice/' : '/akun/invoice/') + b.code,
                        kind: "light",
                        children: "Buka dokumen cetak"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 30,
                        columnNumber: 5278
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 30,
                columnNumber: 4991
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 30,
        columnNumber: 614
    }, this);
}
async function Invoice({ code }) {
    const b = await one('bookings', 'code', code);
    if (!b) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])();
    const { data: pay } = await s.from('payments').select('*').eq('booking_id', b.id).eq('status', 'diterima');
    const total = (pay || []).reduce((t, x)=>t + Number(x.amount), 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "card",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Brand, {
                theme: "dark"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 311
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                children: "Ringkasan tagihan"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 332
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: "PT. Hilya Fatiyah Rachmat"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 358
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    "Nomor referensi: ",
                    b.code
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 390
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    b.snapshot?.fleet,
                    " · ",
                    b.snapshot?.package
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 422
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                children: [
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.start_at),
                    " – ",
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(b.end_at)
                ]
            }, void 0, true, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 472
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                heads: [
                    'Keterangan',
                    'Nominal'
                ],
                items: [
                    [
                        "Total reservasi",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(b.total)
                    ],
                    [
                        "DP",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(b.dp)
                    ],
                    [
                        "Pembayaran terverifikasi",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(total)
                    ],
                    [
                        "Sisa",
                        (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(Math.max(0, b.total - total))
                    ]
                ]
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 518
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "no-print",
                children: "Cetak halaman ini melalui menu browser (Ctrl/Cmd+P), lalu pilih simpan PDF."
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 31,
                columnNumber: 715
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 31,
        columnNumber: 289
    }, this);
}
async function Customer({ path, q }) {
    const a = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireUser"])(), p = path[1] || '', id = path[2];
    let body;
    if (p === 'reservasi' && id) {
        const b = await one('bookings', 'code', id);
        if (!b || b.customer_id !== a.user.id) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Detail, {
            b: b
        }, void 0, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 251
        }, this);
    } else if (p === 'invoice' && id) {
        const b = await one('bookings', 'code', id);
        if (!b || b.customer_id !== a.user.id) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Invoice, {
            code: id
        }, void 0, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 384
        }, this);
    } else if ([
        '',
        'reservasi',
        'penawaran'
    ].includes(p)) {
        const bs = (await list('bookings')).filter((x)=>x.customer_id === a.user.id), active = bs.filter((x)=>[
                'menunggu_dp',
                'menunggu_verifikasi',
                'terkonfirmasi',
                'berlangsung'
            ].includes(bookingStatus(x)));
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: p === 'reservasi' ? 'Reservasi saya' : p === 'penawaran' ? 'Penawaran perjalanan' : 'Halo, ' + (a.profile?.name || 'pelanggan') + '!'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 650
                }, this),
                !p && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Kelola perjalanan, pembayaran dan informasi akun Anda."
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 783
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid",
                            children: [
                                [
                                    'Reservasi aktif',
                                    active.length
                                ],
                                [
                                    'Perjalanan selesai',
                                    bs.filter((x)=>x.status === 'selesai').length
                                ],
                                [
                                    'Penawaran tersedia',
                                    bs.filter((x)=>x.status === 'penawaran_tersedia').length
                                ]
                            ].map(([t, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "card metric",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                            children: t
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 32,
                                            columnNumber: 1102
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            children: v
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 32,
                                            columnNumber: 1120
                                        }, this)
                                    ]
                                }, String(t), true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 32,
                                    columnNumber: 1057
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 844
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 781
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "actions",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                        href: "/reservasi",
                        children: "Pesan perjalanan baru"
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 32,
                        columnNumber: 1183
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1158
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BookingTable, {
                        items: p === 'penawaran' ? bs.filter((x)=>[
                                'menunggu_penawaran',
                                'penawaran_tersedia'
                            ].includes(x.status)) : p ? bs : bs.slice(0, 5)
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 32,
                        columnNumber: 1268
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1239
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 648
        }, this);
    } else if (p === 'pembayaran') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Pembayaran saya"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1451
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentTable, {
                    items: (await list('payments')).filter((x)=>x.customer_id === a.user.id)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1475
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Unggah bukti baru melalui detail reservasi."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1560
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 1449
        }, this);
    } else if (p === 'notifikasi') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Notifikasi"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1648
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "stack",
                    children: (await list('notifications')).map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: x.message
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 32,
                                    columnNumber: 1761
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                    children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(x.created_at)
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 32,
                                    columnNumber: 1779
                                }, this)
                            ]
                        }, x.id, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 1728
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1667
                }, this),
                !(await list('notifications')).length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {}, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1869
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 1646
        }, this);
    } else if (p === 'profil') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Profil akun"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1912
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    className: "form card",
                    action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "mode",
                            value: "profile"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 1984
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: [
                                "Email: ",
                                a.user.email
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2021
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "name",
                            label: "Nama lengkap",
                            value: a.profile?.name,
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2049
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "phone",
                            label: "WhatsApp",
                            type: "tel",
                            value: a.profile?.phone,
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2123
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Simpan profil"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2206
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: "/atur-ulang-kata-sandi",
                            children: "Ubah kata sandi"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2236
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 1932
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 1910
        }, this);
    } else if (p === 'bantuan') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Bantuan pelanggan"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 2336
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    className: "form card",
                    action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["customerAction"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "mode",
                            value: "inquiry"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2414
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "message",
                            label: "Pertanyaan atau permintaan perubahan jadwal (sertakan kode reservasi)",
                            type: "textarea",
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2451
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Kirim pesan"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2577
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 2362
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Riwayat pesan"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2641
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                            heads: [
                                'Pesan',
                                'Tanggal',
                                'Status'
                            ],
                            items: (await list('inquiries')).filter((x)=>x.customer_id === a.user.id).map((x)=>[
                                    x.message,
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(x.created_at),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                                        value: x.status
                                    }, "s", false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 32,
                                        columnNumber: 2819
                                    }, this)
                                ])
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 32,
                            columnNumber: 2663
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 32,
                    columnNumber: 2612
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 32,
            columnNumber: 2334
        }, this);
    } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Portal, {
        admin: false,
        section: p,
        notice: val(q, 'pesan'),
        children: body
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 32,
        columnNumber: 2896
    }, this);
}
function ModuleForm({ page, data }) {
    const m = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$modules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["modules"][page];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
        className: "form card",
        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                children: data ? 'Ubah data' : 'Tambah data'
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 136
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "mode",
                value: "save"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 177
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "page",
                value: page
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 211
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "id",
                value: data?.id
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 245
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                name: "back",
                value: '/admin/' + page
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 281
            }, this),
            m.fields.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                    name: f.name,
                    label: f.label,
                    type: f.type,
                    value: data?.[f.name],
                    required: f.required
                }, f.name, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 33,
                    columnNumber: 350
                }, this)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                children: "Simpan"
            }, void 0, false, {
                fileName: "[project]/app/[[...path]]/page.tsx",
                lineNumber: 33,
                columnNumber: 462
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 33,
        columnNumber: 87
    }, this);
}
async function Admin({ path, q }) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["requireAdmin"])();
    const p = path[1] || '', id = path[2];
    let body;
    if (__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$modules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["modules"][p]) {
        const m = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$modules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["modules"][p], items = await list(m.table);
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: m.title
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 35,
                    columnNumber: 68
                }, this),
                p === 'pengaturan' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Jangan aktifkan reservasi sebelum tarif, rekening, kebijakan, dan foto resmi disetujui."
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 35,
                            columnNumber: 106
                        }, this),
                        items[0] ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ModuleForm, {
                            page: p,
                            data: items[0]
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 35,
                            columnNumber: 210
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {
                            children: "Jalankan migrasi database terlebih dahulu."
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 35,
                            columnNumber: 249
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 35,
                    columnNumber: 104
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ModuleForm, {
                            page: p
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 35,
                            columnNumber: 332
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "stack",
                            children: [
                                items.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                        className: "card",
                                        open: id === x.id,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: x.name || x.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                                        lineNumber: 35,
                                                        columnNumber: 454
                                                    }, this),
                                                    " · ",
                                                    x.active !== undefined ? x.active ? 'Aktif' : 'Nonaktif' : x.published ? 'Dipublikasikan' : 'Draf'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 35,
                                                columnNumber: 445
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(ModuleForm, {
                                                page: p,
                                                data: x
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 35,
                                                columnNumber: 589
                                            }, this)
                                        ]
                                    }, x.id, true, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 35,
                                        columnNumber: 391
                                    }, this)),
                                !items.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {}, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 35,
                                    columnNumber: 648
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 35,
                            columnNumber: 354
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 35,
                    columnNumber: 311
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 35,
            columnNumber: 66
        }, this);
    } else if (p === 'reservasi' && id) {
        const b = await one('bookings', 'id', id);
        if (!b) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Detail, {
            b: b,
            admin: true
        }, void 0, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 36,
            columnNumber: 91
        }, this);
    } else if (p === 'invoice' && id) {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Invoice, {
            code: id
        }, void 0, false, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 37,
            columnNumber: 34
        }, this);
    } else if (p === '' || p === 'laporan') {
        const bookings = await list('bookings'), payments = await list('payments'), refunds = await list('refunds'), fleet = await list('fleet');
        const from = val(q, 'from'), to = val(q, 'to');
        const filter = (x)=>{
            const d = new Date(x.created_at).toLocaleDateString('en-CA', {
                timeZone: 'Asia/Jakarta'
            });
            return (!from || d >= from) && (!to || d <= to);
        };
        const bs = bookings.filter(filter), ps = payments.filter(filter), rs = refunds.filter(filter);
        const received = ps.filter((x)=>x.status === 'diterima').reduce((t, x)=>t + Number(x.amount), 0), returned = rs.reduce((t, x)=>t + Number(x.amount), 0);
        const outstanding = bs.filter((x)=>[
                'menunggu_dp',
                'menunggu_verifikasi',
                'terkonfirmasi',
                'berlangsung',
                'selesai'
            ].includes(bookingStatus(x))).reduce((t, x)=>t + Math.max(0, Number(x.total) - payments.filter((y)=>y.booking_id === x.id && y.status === 'diterima').reduce((s, y)=>s + Number(y.amount), 0)), 0);
        const counts = Object.entries(bs.reduce((a, b)=>{
            const k = bookingStatus(b);
            a[k] = (a[k] || 0) + 1;
            return a;
        }, {}));
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: p === 'laporan' ? 'Laporan bisnis' : 'Ringkasan bisnis'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 982
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Data aktual dari database · hingga 200 baris terbaru per modul."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 1042
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    className: "form card",
                    method: "get",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "two",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "from",
                                    label: "Dari tanggal",
                                    type: "date",
                                    value: from
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1174
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "to",
                                    label: "Sampai tanggal",
                                    type: "date",
                                    value: to
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1240
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 1153
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Terapkan periode"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 1310
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 1112
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid",
                        children: [
                            [
                                'Penerimaan bersih',
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(received - returned)
                            ],
                            [
                                'Reservasi',
                                bs.length
                            ],
                            [
                                'Sisa tagihan reservasi',
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(outstanding)
                            ],
                            [
                                'Armada aktif',
                                fleet.filter((x)=>x.active).length
                            ]
                        ].map(([t, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card metric",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                        children: t
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1631
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: v
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1649
                                    }, this)
                                ]
                            }, String(t), true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 38,
                                columnNumber: 1586
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 38,
                        columnNumber: 1379
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 1350
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Status reservasi"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1736
                                }, this),
                                counts.length ? counts.map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "actions",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                                                        value: k
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                                        lineNumber: 38,
                                                        columnNumber: 1834
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: v
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                                        lineNumber: 38,
                                                        columnNumber: 1853
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1809
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("progress", {
                                                max: Math.max(1, bs.length),
                                                value: v,
                                                style: {
                                                    width: '100%',
                                                    accentColor: '#c6a568'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 38,
                                                columnNumber: 1879
                                            }, this)
                                        ]
                                    }, k, true, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 38,
                                        columnNumber: 1796
                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Empty, {}, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 1981
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 1714
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: "Perlu tindakan"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 2018
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "stack",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                            href: "/admin/pembayaran",
                                            kind: "light",
                                            children: [
                                                payments.filter((x)=>x.status === 'menunggu').length,
                                                " pembayaran menunggu"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 38,
                                            columnNumber: 2064
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                            href: "/admin/penawaran",
                                            kind: "light",
                                            children: [
                                                bookings.filter((x)=>x.status === 'menunggu_penawaran').length,
                                                " permintaan penawaran"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 38,
                                            columnNumber: 2183
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Btn, {
                                            href: "/admin/reservasi",
                                            kind: "light",
                                            children: [
                                                bookings.filter((x)=>x.cancel_requested).length,
                                                " permintaan pembatalan"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 38,
                                            columnNumber: 2312
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 38,
                                    columnNumber: 2041
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 1996
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 1693
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: [
                                "Reservasi ",
                                p ? 'pada periode' : 'terbaru'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 2476
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BookingTable, {
                            items: p ? bs : bs.slice(0, 8),
                            admin: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 38,
                            columnNumber: 2523
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 38,
                    columnNumber: 2447
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 38,
            columnNumber: 980
        }, this);
    } else if ([
        'reservasi',
        'penawaran',
        'invoice',
        'refund'
    ].includes(p)) {
        const bs = await list('bookings');
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: adminNav.find((x)=>x[0] === p)?.[1]
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 39,
                    columnNumber: 107
                }, this),
                p === 'reservasi' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                    className: "card",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                            children: "Tambah reservasi offline"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 193
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Pilih akun pelanggan terdaftar. Aturan jadwal dan pembayaran tetap berlaku."
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 236
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BookingForm, {
                            q: q,
                            admin: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 318
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 39,
                    columnNumber: 167
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: p === 'invoice' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                        heads: [
                            'Kode',
                            'Total',
                            'Dokumen'
                        ],
                        items: bs.map((x)=>[
                                x.code,
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(x.total),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: '/admin/invoice/' + x.code,
                                    children: "Buka dokumen"
                                }, "i", false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 39,
                                    columnNumber: 486
                                }, this)
                            ])
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 39,
                        columnNumber: 399
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(BookingTable, {
                        items: bs.filter((x)=>p === 'penawaran' ? [
                                'menunggu_penawaran',
                                'penawaran_tersedia'
                            ].includes(x.status) : p === 'refund' ? x.status === 'dibatalkan' : true),
                        admin: true
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 39,
                        columnNumber: 557
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 39,
                    columnNumber: 355
                }, this),
                p === 'penawaran' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Permintaan perusahaan dan kontak"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 752
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                            heads: [
                                'Nama',
                                'Jenis',
                                'Permintaan',
                                'Status',
                                'Tindakan'
                            ],
                            items: (await list('inquiries')).map((x)=>[
                                    x.name,
                                    x.kind,
                                    x.message,
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Status, {
                                        value: x.status
                                    }, "s", false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 39,
                                        columnNumber: 927
                                    }, this),
                                    x.status === 'baru' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                                name: "mode",
                                                value: "inquiry"
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 39,
                                                columnNumber: 1007
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                                name: "id",
                                                value: x.id
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 39,
                                                columnNumber: 1044
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                                name: "back",
                                                value: "/admin/penawaran"
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 39,
                                                columnNumber: 1076
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                children: "Tandai ditangani"
                                            }, void 0, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 39,
                                                columnNumber: 1122
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 39,
                                        columnNumber: 980
                                    }, this) : 'Ditangani'
                                ])
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 793
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 39,
                    columnNumber: 750
                }, this),
                p === 'refund' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Pengembalian dana tercatat"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 1200
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                            heads: [
                                'Reservasi',
                                'Nominal',
                                'Catatan',
                                'Tanggal'
                            ],
                            items: (await list('refunds')).map((x)=>[
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: '/admin/reservasi/' + x.booking_id,
                                        children: "Detail"
                                    }, "b", false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 39,
                                        columnNumber: 1337
                                    }, this),
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["rupiah"])(x.amount),
                                    x.note,
                                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(x.created_at)
                                ])
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 39,
                            columnNumber: 1235
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 39,
                    columnNumber: 1198
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 39,
            columnNumber: 105
        }, this);
    } else if (p === 'pembayaran') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Verifikasi pembayaran"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 40,
                    columnNumber: 35
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Periksa mutasi rekening perusahaan sebelum menerima pembayaran."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 40,
                    columnNumber: 65
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PaymentTable, {
                    items: await list('payments'),
                    admin: true
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 40,
                    columnNumber: 135
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 40,
            columnNumber: 33
        }, this);
    } else if (p === 'kalender' || p === 'perawatan') {
        const fleet = await list('fleet'), slots = (await list('slots')).filter((x)=>x.active && (!x.expires_at || new Date(x.expires_at).getTime() > Date.now()) && (p !== 'perawatan' || x.kind === 'perawatan'));
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: p === 'kalender' ? 'Agenda rental dan armada' : 'Perawatan kendaraan'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 41,
                    columnNumber: 233
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "two",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                            className: "form card",
                            action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Blokir jadwal kendaraan"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 377
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                    name: "mode",
                                    value: "block"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 409
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                    name: "back",
                                    value: '/admin/' + p
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 444
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "fleet",
                                    label: "Armada",
                                    type: "select",
                                    required: true,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "Pilih kendaraan"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 543
                                        }, this),
                                        fleet.map((x)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: x.id,
                                                children: x.name
                                            }, x.id, false, {
                                                fileName: "[project]/app/[[...path]]/page.tsx",
                                                lineNumber: 41,
                                                columnNumber: 598
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 485
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "start",
                                    label: "Mulai (WIB)",
                                    type: "datetime-local",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 657
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "end",
                                    label: "Selesai (WIB)",
                                    type: "datetime-local",
                                    required: true
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 729
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "kind",
                                    label: "Jenis blokir",
                                    type: "select",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "perawatan",
                                            children: "Perawatan"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 855
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "blokir",
                                            children: "Blokir operasional"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 899
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 801
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "note",
                                    label: "Catatan"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 957
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    children: "Simpan jadwal"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 993
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 41,
                            columnNumber: 328
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    children: "Aturan jadwal"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 1052
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Reservasi dan blokir yang saling bertabrakan ditolak oleh database. Jadwal yang kedaluwarsa tidak dianggap tersedia untuk transaksi lama."
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 1074
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: "Untuk perjalanan yang selesai, jeda persiapan mengikuti pengaturan bisnis."
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 1218
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 41,
                            columnNumber: 1030
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 41,
                    columnNumber: 307
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                        heads: [
                            'Armada',
                            'Rentang waktu (UTC)',
                            'Jenis',
                            'Catatan / tindakan'
                        ],
                        items: slots.map((x)=>[
                                fleet.find((f)=>f.id === x.fleet_id)?.name || x.fleet_id,
                                x.period,
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["label"])(x.kind),
                                x.booking_id ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: '/admin/reservasi/' + x.booking_id,
                                    children: "Buka reservasi"
                                }, "r", false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 1529
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                    className: "form",
                                    action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                            name: "mode",
                                            value: "unblock"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1649
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                            name: "id",
                                            value: x.id
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1686
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                                            name: "back",
                                            value: '/admin/' + p
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1718
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            children: x.note
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1759
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                            name: "confirm",
                                            label: "Konfirmasi buka blokir",
                                            type: "checkbox",
                                            required: true
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1780
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            children: "Buka blokir"
                                        }, void 0, false, {
                                            fileName: "[project]/app/[[...path]]/page.tsx",
                                            lineNumber: 41,
                                            columnNumber: 1859
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 41,
                                    columnNumber: 1605
                                }, this)
                            ])
                    }, void 0, false, {
                        fileName: "[project]/app/[[...path]]/page.tsx",
                        lineNumber: 41,
                        columnNumber: 1340
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 41,
                    columnNumber: 1311
                }, this),
                p === 'kalender' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Penugasan kru"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 41,
                            columnNumber: 1928
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                            heads: [
                                'Reservasi',
                                'Kru',
                                'Waktu (UTC)'
                            ],
                            items: (await list('assignments')).filter((x)=>x.active).map((x)=>[
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: '/admin/reservasi/' + x.booking_id,
                                        children: "Reservasi"
                                    }, "r", false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 41,
                                        columnNumber: 2066
                                    }, this),
                                    x.crew_id,
                                    x.period
                                ])
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 41,
                            columnNumber: 1950
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 41,
                    columnNumber: 1926
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 41,
            columnNumber: 231
        }, this);
    } else if (p === 'pelanggan' || p === 'pengguna') {
        const items = (await list('profiles')).filter((x)=>p === 'pengguna' || x.role === 'customer');
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: p === 'pelanggan' ? 'Database pelanggan' : 'Pengguna dan hak akses'
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 42,
                    columnNumber: 134
                }, this),
                p === 'pengguna' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Promosi akun admin dilakukan oleh pemilik melalui SQL Editor Supabase, bukan pendaftaran publik. Lihat panduan deployment."
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 42,
                    columnNumber: 223
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                    heads: [
                        'Nama',
                        'WhatsApp',
                        'Peran',
                        'Tanggal daftar'
                    ],
                    items: items.map((x)=>[
                            x.name,
                            x.phone,
                            x.role === 'admin' ? 'Pengelola' : 'Pelanggan',
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(x.created_at)
                        ])
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 42,
                    columnNumber: 353
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 42,
            columnNumber: 132
        }, this);
    } else if (p === 'media') {
        const s = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["db"])(), { data } = await s.storage.from('media').list('', {
            limit: 100,
            sortBy: {
                column: 'created_at',
                order: 'desc'
            }
        });
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Media website"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 43,
                    columnNumber: 149
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    className: "card form",
                    action: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$actions$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["adminAction"],
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "mode",
                            value: "media"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 43,
                            columnNumber: 220
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Hidden, {
                            name: "back",
                            value: "/admin/media"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 43,
                            columnNumber: 255
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                            name: "file",
                            label: "Unggah gambar JPG, PNG atau WebP (maks. 3 MB)",
                            type: "file",
                            required: true
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 43,
                            columnNumber: 297
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            children: "Unggah media"
                        }, void 0, false, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 43,
                            columnNumber: 392
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 43,
                    columnNumber: 171
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "section grid",
                    children: (data || []).filter((x)=>x.name !== '.emptyFolderPlaceholder').map((x)=>{
                        const url = s.storage.from('media').getPublicUrl(x.name).data.publicUrl;
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "card",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                    src: url,
                                    alt: x.name
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 43,
                                    columnNumber: 640
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Input, {
                                    name: "url",
                                    label: "Salin URL ke formulir konten",
                                    value: url
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 43,
                                    columnNumber: 669
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: url,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    children: "Buka gambar"
                                }, void 0, false, {
                                    fileName: "[project]/app/[[...path]]/page.tsx",
                                    lineNumber: 43,
                                    columnNumber: 737
                                }, this)
                            ]
                        }, x.name, true, {
                            fileName: "[project]/app/[[...path]]/page.tsx",
                            lineNumber: 43,
                            columnNumber: 605
                        }, this);
                    })
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 43,
                    columnNumber: 428
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 43,
            columnNumber: 147
        }, this);
    } else if (p === 'audit') {
        body = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    children: "Riwayat audit"
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 44,
                    columnNumber: 30
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(DataTable, {
                    heads: [
                        'Tanggal',
                        'Tabel',
                        'Operasi',
                        'Aktor',
                        'Detail'
                    ],
                    items: (await list('audit')).map((x)=>[
                            (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["waktu"])(x.created_at),
                            x.table_name,
                            x.operation,
                            x.actor || 'Sistem',
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("details", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("summary", {
                                        children: "Lihat perubahan"
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 44,
                                        columnNumber: 235
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("pre", {
                                        className: "pre",
                                        children: JSON.stringify({
                                            sebelum: x.before_data,
                                            sesudah: x.after_data
                                        }, null, 2)
                                    }, void 0, false, {
                                        fileName: "[project]/app/[[...path]]/page.tsx",
                                        lineNumber: 44,
                                        columnNumber: 269
                                    }, this)
                                ]
                            }, "d", true, {
                                fileName: "[project]/app/[[...path]]/page.tsx",
                                lineNumber: 44,
                                columnNumber: 218
                            }, this)
                        ])
                }, void 0, false, {
                    fileName: "[project]/app/[[...path]]/page.tsx",
                    lineNumber: 44,
                    columnNumber: 52
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/app/[[...path]]/page.tsx",
            lineNumber: 44,
            columnNumber: 28
        }, this);
    } else (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Portal, {
        admin: true,
        section: p,
        notice: val(q, 'pesan'),
        children: body
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 44,
        columnNumber: 408
    }, this);
}
async function Page({ params, searchParams }) {
    const { path = [] } = await params, q = await searchParams;
    if (path[0] === 'akun') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Customer, {
        path: path,
        q: q
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 45,
        columnNumber: 200
    }, this);
    if (path[0] === 'admin' && path[1] !== 'masuk') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Admin, {
        path: path,
        q: q
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 45,
        columnNumber: 277
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(PublicPage, {
        path: path,
        q: q
    }, void 0, false, {
        fileName: "[project]/app/[[...path]]/page.tsx",
        lineNumber: 45,
        columnNumber: 311
    }, this);
}
}),"[project]/app/estimate.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/app/estimate.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/app/estimate.tsx", "default");
}),"[project]/app/estimate.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$estimate$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/app/estimate.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$estimate$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/[[...path]]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/[[...path]]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__03i-q6eipszqc._.js.map