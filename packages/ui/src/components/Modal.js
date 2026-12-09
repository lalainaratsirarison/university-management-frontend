import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@university/utils";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
/** Modale accessible (dialog, focus piégé, fermeture clavier) */
export function Modal({ open, onClose, title, description, children, footer, size = "md", }) {
    const panelRef = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const panel = panelRef.current;
        const focusables = () => Array.from(panel?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])') ?? []);
        focusables()[0]?.focus();
        const onKey = (e) => {
            if (e.key === "Escape") {
                e.stopPropagation();
                onClose();
            }
            if (e.key === "Tab") {
                const items = focusables();
                if (items.length === 0)
                    return;
                const first = items[0];
                const last = items[items.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                }
                else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);
    if (!open)
        return null;
    const sizes = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-3xl" };
    return createPortal(_jsxs("div", { className: "fixed inset-0 z-50 flex items-center justify-center p-4", role: "dialog", "aria-modal": "true", "aria-label": title, children: [_jsx("div", { className: "animate-fade-in absolute inset-0 bg-slate-950/60 backdrop-blur-sm", onClick: onClose, "aria-hidden": "true" }), _jsxs("div", { ref: panelRef, className: cn("animate-fade-up relative w-full rounded-2xl bg-white p-6 shadow-lift dark:bg-slate-900", sizes[size]), children: [_jsx("button", { type: "button", onClick: onClose, "aria-label": "Fermer la fen\u00EAtre", className: "absolute right-4 top-4 rounded-md p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800", children: _jsx(X, { className: "h-4 w-4", "aria-hidden": "true" }) }), _jsx("h2", { className: "font-display pr-8 text-lg font-bold text-slate-900 dark:text-white", children: title }), description ? _jsx("p", { className: "mt-1 text-sm text-slate-500 dark:text-slate-400", children: description }) : null, _jsx("div", { className: "mt-4", children: children }), footer ? _jsx("div", { className: "mt-6 flex justify-end gap-3", children: footer }) : null] })] }), document.body);
}
