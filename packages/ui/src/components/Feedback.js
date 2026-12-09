import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@university/utils";
import { forwardRef } from "react";
const alertStyles = {
    info: "border-info/30 bg-info-light text-info dark:bg-info/10",
    success: "border-success/30 bg-success-light text-success dark:bg-success/10",
    warning: "border-warning/30 bg-warning-light text-warning dark:bg-warning/10",
    danger: "border-danger/30 bg-danger-light text-danger dark:bg-danger/10",
};
export const Alert = forwardRef(({ className, variant = "info", title, message, icon, children, ...props }, ref) => (_jsxs("div", { ref: ref, role: "alert", className: cn("flex gap-3 rounded-lg border p-4 text-sm", alertStyles[variant], className), ...props, children: [icon ? _jsx("span", { "aria-hidden": "true", className: "mt-0.5 shrink-0", children: icon }) : null, _jsxs("div", { children: [title ? _jsx("p", { className: "font-semibold", children: title }) : null, message ? _jsx("p", { className: cn(title ? "mt-1" : ""), children: message }) : null, _jsx("div", { className: cn(!message ? (title ? "mt-1" : "") : ""), children: children })] })] })));
Alert.displayName = "Alert";
/** État vide — illustration + message + action */
export function EmptyState({ icon, title, description, action, className, }) {
    return (_jsxs("div", { className: cn("flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center dark:border-slate-700 dark:bg-slate-900", className), children: [icon ? _jsx("div", { "aria-hidden": "true", className: "mb-4 text-slate-400", children: icon }) : null, _jsx("h3", { className: "font-display text-base font-semibold text-slate-900 dark:text-white", children: title }), description ? _jsx("p", { className: "mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400", children: description }) : null, action ? _jsx("div", { className: "mt-5", children: action }) : null] }));
}
/** Squelette de chargement */
export function Skeleton({ className }) {
    return _jsx("div", { "aria-hidden": "true", className: cn("animate-pulse rounded-md bg-slate-200 dark:bg-slate-800", className) });
}
/** Avatar avec initiales */
export function Avatar({ name, className }) {
    const initials = name
        .split(/\s+/)
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();
    return (_jsx("span", { role: "img", "aria-label": name, className: cn("inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary-800 font-display text-sm font-semibold text-white", className), children: initials }));
}
