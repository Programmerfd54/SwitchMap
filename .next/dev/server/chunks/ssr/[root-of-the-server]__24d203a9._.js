module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/components/themes/theme-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ThemeProvider",
    ()=>ThemeProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
function ThemeProvider({ children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/components/themes/theme-provider.tsx",
        lineNumber: 8,
        columnNumber: 10
    }, this);
}
}),
"[project]/components/ui/sonner.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Toaster",
    ()=>Toaster
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-themes/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
const Toaster = ({ ...props })=>{
    const { theme = "system" } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$themes$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Toaster"], {
        theme: theme,
        className: "toaster group",
        position: "top-right",
        expand: true,
        visibleToasts: 5,
        closeButton: true,
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:border-0 group-[.toaster]:shadow-lg group-[.toaster]:rounded-lg",
                description: "group-[.toast]:opacity-90",
                actionButton: "group-[.toast]:bg-black/10 group-[.toast]:border group-[.toast]:border-black/20 hover:group-[.toast]:bg-black/20 dark:group-[.toast]:bg-white/10 dark:group-[.toast]:border-white/20 dark:hover:group-[.toast]:bg-white/20",
                cancelButton: "group-[.toast]:bg-black/5 hover:group-[.toast]:bg-black/10 dark:group-[.toast]:bg-white/5 dark:hover:group-[.toast]:bg-white/10",
                closeButton: "group-[.toast]:bg-black/10 group-[.toast]:text-current group-[.toast]:border group-[.toast]:border-black/20 hover:group-[.toast]:bg-black/20 dark:group-[.toast]:bg-white/10 dark:group-[.toast]:border-white/20 dark:hover:group-[.toast]:bg-white/20",
                // Success - ЗЕЛЁНЫЙ
                success: "group-[.toaster]:bg-emerald-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-emerald-600 [&>svg]:text-white",
                // Error - КРАСНЫЙ
                error: "group-[.toaster]:bg-red-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-red-600 [&>svg]:text-white",
                // Warning - ОРАНЖЕВЫЙ
                warning: "group-[.toaster]:bg-orange-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-orange-600 [&>svg]:text-white",
                // Info - СИНИЙ
                info: "group-[.toaster]:bg-blue-500 group-[.toaster]:text-white dark:group-[.toaster]:bg-blue-600 [&>svg]:text-white",
                // Loading - СЕРЫЙ
                loading: "group-[.toaster]:bg-slate-600 group-[.toaster]:text-white dark:group-[.toaster]:bg-slate-700 [&>svg]:text-white [&>svg]:animate-spin"
            }
        },
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/sonner.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
;
}),
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/child_process [external] (child_process, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("child_process", () => require("child_process"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/tty [external] (tty, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tty", () => require("tty"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/os [external] (os, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("os", () => require("os"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/lib/websocket-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "WebSocketProvider",
    ()=>WebSocketProvider,
    "WebSocketStatusIndicator",
    ()=>WebSocketStatusIndicator,
    "useWebSocket",
    ()=>useWebSocket
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2d$debug$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/socket.io-client/build/esm-debug/index.js [app-ssr] (ecmascript) <locals>");
"use client";
;
;
;
;
const WebSocketContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function useWebSocket() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(WebSocketContext);
    if (!context) {
        throw new Error("useWebSocket must be used within WebSocketProvider");
    }
    return context;
}
function WebSocketProvider({ children, url = process.env.NEXT_PUBLIC_WS_URL || "http://localhost:8080", enabled = true }) {
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("disconnected");
    const [deviceUpdates, setDeviceUpdates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [interfaceUpdates, setInterfaceUpdates] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [alerts, setAlerts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const socketRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const reconnectAttemptsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const maxReconnectAttempts = 5;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!enabled) return;
        const connectWebSocket = ()=>{
            try {
                setStatus("connecting");
                // Create socket connection
                const socket = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$socket$2e$io$2d$client$2f$build$2f$esm$2d$debug$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"])(url, {
                    transports: [
                        "websocket",
                        "polling"
                    ],
                    reconnection: true,
                    reconnectionDelay: 1000,
                    reconnectionDelayMax: 5000,
                    reconnectionAttempts: maxReconnectAttempts
                });
                socketRef.current = socket;
                // Connection successful
                socket.on("connect", ()=>{
                    console.log("WebSocket connected");
                    setStatus("connected");
                    reconnectAttemptsRef.current = 0;
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success("Подключено к серверу", {
                        description: "Real-time обновления активны"
                    });
                });
                // Connection error
                socket.on("connect_error", (error)=>{
                    console.error("WebSocket connection error:", error);
                    setStatus("error");
                    if (reconnectAttemptsRef.current === 0) {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Ошибка подключения", {
                            description: "Не удалось подключиться к WebSocket серверу"
                        });
                    }
                    reconnectAttemptsRef.current++;
                });
                // Disconnected
                socket.on("disconnect", (reason)=>{
                    console.log("WebSocket disconnected:", reason);
                    setStatus("disconnected");
                    if (reason === "io server disconnect") {
                        // Server disconnected, reconnect manually
                        socket.connect();
                    }
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].warning("Отключено от сервера", {
                        description: "Попытка переподключения..."
                    });
                });
                // Reconnect attempt
                socket.io.on("reconnect_attempt", (attempt)=>{
                    console.log(`Reconnect attempt ${attempt}`);
                    setStatus("connecting");
                });
                // Reconnect failed
                socket.io.on("reconnect_failed", ()=>{
                    console.error("Reconnection failed");
                    setStatus("error");
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Не удалось переподключиться", {
                        description: "Проверьте подключение к серверу",
                        action: {
                            label: "Повторить",
                            onClick: ()=>{
                                reconnectAttemptsRef.current = 0;
                                socket.connect();
                            }
                        }
                    });
                });
                // Device updates
                socket.on("device:update", (data)=>{
                    setDeviceUpdates((prev)=>{
                        const index = prev.findIndex((d)=>d.id === data.id);
                        if (index !== -1) {
                            const updated = [
                                ...prev
                            ];
                            updated[index] = data;
                            return updated;
                        }
                        return [
                            ...prev,
                            data
                        ];
                    });
                });
                // Interface updates
                socket.on("interface:update", (data)=>{
                    setInterfaceUpdates((prev)=>{
                        const index = prev.findIndex((i)=>i.id === data.id);
                        if (index !== -1) {
                            const updated = [
                                ...prev
                            ];
                            updated[index] = data;
                            return updated;
                        }
                        return [
                            ...prev,
                            data
                        ];
                    });
                });
                // Alerts
                socket.on("alert", (data)=>{
                    setAlerts((prev)=>[
                            data,
                            ...prev
                        ].slice(0, 50)); // Keep last 50 alerts
                    // Show toast for critical alerts
                    if (data.severity === "critical") {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error(`⚠️ ${data.device_name}`, {
                            description: data.message
                        });
                    } else if (data.severity === "warning") {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].warning(`⚠️ ${data.device_name}`, {
                            description: data.message
                        });
                    } else {
                        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info(`ℹ️ ${data.device_name}`, {
                            description: data.message
                        });
                    }
                });
            } catch (error) {
                console.error("Failed to initialize WebSocket:", error);
                setStatus("error");
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error("Ошибка WebSocket", {
                    description: "Не удалось инициализировать подключение"
                });
            }
        };
        connectWebSocket();
        // Cleanup
        return ()=>{
            if (socketRef.current) {
                socketRef.current.disconnect();
                socketRef.current = null;
            }
        };
    }, [
        url,
        enabled
    ]);
    const subscribe = (event, callback)=>{
        if (socketRef.current) {
            socketRef.current.on(event, callback);
        }
    };
    const unsubscribe = (event)=>{
        if (socketRef.current) {
            socketRef.current.off(event);
        }
    };
    const value = {
        status,
        isConnected: status === "connected",
        deviceUpdates,
        interfaceUpdates,
        alerts,
        subscribe,
        unsubscribe
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(WebSocketContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/websocket-provider.tsx",
        lineNumber: 245,
        columnNumber: 5
    }, this);
}
function WebSocketStatusIndicator() {
    const { status, isConnected } = useWebSocket();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex items-center gap-2",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `h-2 w-2 rounded-full ${status === "connected" ? "bg-emerald-500 animate-pulse" : status === "connecting" ? "bg-amber-500 animate-pulse" : "bg-red-500"}`
            }, void 0, false, {
                fileName: "[project]/lib/websocket-provider.tsx",
                lineNumber: 257,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "text-xs text-muted-foreground",
                children: status === "connected" ? "Подключено" : status === "connecting" ? "Подключение..." : status === "error" ? "Ошибка" : "Отключено"
            }, void 0, false, {
                fileName: "[project]/lib/websocket-provider.tsx",
                lineNumber: 266,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/lib/websocket-provider.tsx",
        lineNumber: 256,
        columnNumber: 5
    }, this);
}
}),
"[project]/lib/alert-provider.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AlertProvider",
    ()=>AlertProvider,
    "useAlerts",
    ()=>useAlerts
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sonner/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$websocket$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/websocket-provider.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const AlertContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])(null);
function useAlerts() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(AlertContext);
    if (!context) {
        throw new Error("useAlerts must be used within AlertProvider");
    }
    return context;
}
function AlertProvider({ children, maxAlerts = 100 }) {
    const [alerts, setAlerts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const { alerts: wsAlerts } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$websocket$2d$provider$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useWebSocket"])();
    // Add alerts from WebSocket
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (wsAlerts.length > 0) {
            const latestWsAlert = wsAlerts[0];
            const newAlert = {
                id: `alert-${Date.now()}-${Math.random()}`,
                type: latestWsAlert.type,
                severity: latestWsAlert.severity,
                device_id: latestWsAlert.device_id,
                device_name: latestWsAlert.device_name,
                message: latestWsAlert.message,
                timestamp: latestWsAlert.timestamp,
                acknowledged: false
            };
            setAlerts((prev)=>[
                    newAlert,
                    ...prev
                ].slice(0, maxAlerts));
            // Show toast based on severity
            if (newAlert.severity === "critical") {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error(newAlert.device_name, {
                    description: newAlert.message
                });
            } else if (newAlert.severity === "warning") {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].warning(newAlert.device_name, {
                    description: newAlert.message
                });
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info(newAlert.device_name, {
                    description: newAlert.message
                });
            }
        }
    }, [
        wsAlerts,
        maxAlerts
    ]);
    const addAlert = (alert)=>{
        const newAlert = {
            ...alert,
            id: `alert-${Date.now()}-${Math.random()}`,
            timestamp: new Date().toISOString(),
            acknowledged: false
        };
        setAlerts((prev)=>[
                newAlert,
                ...prev
            ].slice(0, maxAlerts));
        // Show toast
        if (newAlert.severity === "critical") {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].error(newAlert.device_name, {
                description: newAlert.message
            });
        } else if (newAlert.severity === "warning") {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].warning(newAlert.device_name, {
                description: newAlert.message
            });
        } else {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info(newAlert.device_name, {
                description: newAlert.message
            });
        }
    };
    const acknowledgeAlert = (id)=>{
        setAlerts((prev)=>prev.map((alert)=>alert.id === id ? {
                    ...alert,
                    acknowledged: true,
                    acknowledged_by: "admin",
                    acknowledged_at: new Date().toISOString()
                } : alert));
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success("Алерт подтверждён", {
            description: "Алерт был помечен как прочитанный"
        });
    };
    const acknowledgeAll = ()=>{
        const unacknowledgedAlerts = alerts.filter((a)=>!a.acknowledged);
        setAlerts((prev)=>prev.map((alert)=>!alert.acknowledged ? {
                    ...alert,
                    acknowledged: true,
                    acknowledged_by: "admin",
                    acknowledged_at: new Date().toISOString()
                } : alert));
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].success("Все алерты подтверждены", {
            description: `Подтверждено алертов: ${unacknowledgedAlerts.length}`
        });
    };
    const clearAlert = (id)=>{
        setAlerts((prev)=>prev.filter((alert)=>alert.id !== id));
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info("Алерт удалён");
    };
    const clearAll = ()=>{
        const count = alerts.length;
        setAlerts([]);
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sonner$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["toast"].info("Все алерты удалены", {
            description: `Удалено алертов: ${count}`
        });
    };
    const unacknowledgedCount = alerts.filter((a)=>!a.acknowledged).length;
    const value = {
        alerts,
        unacknowledgedCount,
        acknowledgeAlert,
        acknowledgeAll,
        clearAlert,
        clearAll,
        addAlert
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(AlertContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/alert-provider.tsx",
        lineNumber: 203,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__24d203a9._.js.map