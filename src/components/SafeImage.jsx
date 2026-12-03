import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function SafeImage({ src, alt, className = '', fallbackLabel }) {
    const [failed, setFailed] = useState(false);
    if (failed || !src) {
        return (_jsxs("div", { role: "img", "aria-label": alt, className: `flex flex-col items-center justify-center bg-gradient-to-br from-light-surface-container to-light-surface-container-high text-light-on-surface-variant p-3 text-center ${className}`, children: [_jsx("span", { className: "material-symbols-outlined text-[24px] text-light-primary/60 mb-1", "aria-hidden": "true", children: "image" }), fallbackLabel && (_jsx("span", { className: "font-body text-label-sm text-light-on-surface-variant line-clamp-1", children: fallbackLabel }))] }));
    }
    return (_jsx("img", { src: src, alt: alt, referrerPolicy: "no-referrer", onError: () => setFailed(true), className: className }));
}
