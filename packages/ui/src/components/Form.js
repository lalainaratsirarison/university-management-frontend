import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@university/utils";
import { forwardRef } from "react";
import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react";
/* ---------- Champs de formulaire partagés ---------- */
const fieldBase = "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors " +
    "focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/30 " +
    "disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500 dark:disabled:bg-slate-800";
export const Select = forwardRef(({ label, error, hint, className, id, children, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (_jsxs("div", { className: "w-full", children: [label ? (_jsx("label", { htmlFor: fieldId, className: "mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300", children: label })) : null, _jsx("select", { ref: ref, id: fieldId, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${fieldId}-error` : undefined, className: cn(fieldBase, "appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22%2364748b%22 viewBox=%220 0 24 24%22%3E%3Cpath d=%22M7 10l5 5 5-5z%22/%3E%3C/svg%3E')] bg-[length:1.25rem] bg-[right_0.75rem_center] bg-no-repeat pr-10", error && "border-danger focus:border-danger focus:ring-danger/30", className), ...props, children: children }), error ? (_jsxs("p", { id: `${fieldId}-error`, role: "alert", className: "mt-1.5 flex items-center gap-1 text-xs font-medium text-danger", children: [_jsx(AlertTriangle, { className: "h-3.5 w-3.5", "aria-hidden": "true" }), " ", error] })) : hint ? (_jsx("p", { className: "mt-1.5 text-xs text-slate-500 dark:text-slate-400", children: hint })) : null] }));
});
Select.displayName = "Select";
export const Textarea = forwardRef(({ label, error, hint, className, id, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (_jsxs("div", { className: "w-full", children: [label ? (_jsx("label", { htmlFor: fieldId, className: "mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300", children: label })) : null, _jsx("textarea", { ref: ref, id: fieldId, "aria-invalid": error ? true : undefined, "aria-describedby": error ? `${fieldId}-error` : undefined, className: cn(fieldBase, "min-h-24 resize-y", error && "border-danger focus:border-danger focus:ring-danger/30", className), ...props }), error ? (_jsxs("p", { id: `${fieldId}-error`, role: "alert", className: "mt-1.5 flex items-center gap-1 text-xs font-medium text-danger", children: [_jsx(AlertTriangle, { className: "h-3.5 w-3.5", "aria-hidden": "true" }), " ", error] })) : hint ? (_jsx("p", { className: "mt-1.5 text-xs text-slate-500 dark:text-slate-400", children: hint })) : null] }));
});
Textarea.displayName = "Textarea";
const toastStyles = {
    success: { ring: "border-success/30", icon: CheckCircle2, color: "text-success" },
    error: { ring: "border-danger/30", icon: XCircle, color: "text-danger" },
    info: { ring: "border-info/30", icon: Info, color: "text-info" },
};
/** Bannière de notification affichée en haut de l'écran */
export function Toast({ variant = "success", title, message, onClose, }) {
    const s = toastStyles[variant];
    const Icon = s.icon;
    return (_jsxs("div", { role: "status", className: cn("animate-fade-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border bg-white p-4 shadow-lift dark:bg-slate-900", s.ring), children: [_jsx(Icon, { className: cn("mt-0.5 h-5 w-5 shrink-0", s.color), "aria-hidden": "true" }), _jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "text-sm font-semibold text-slate-900 dark:text-white", children: title }), message ? _jsx("p", { className: "mt-0.5 text-sm text-slate-500 dark:text-slate-400", children: message }) : null] }), onClose ? (_jsx("button", { type: "button", onClick: onClose, "aria-label": "Fermer la notification", className: "rounded p-1 text-slate-400 hover:text-slate-600", children: _jsx(XCircle, { className: "h-4 w-4", "aria-hidden": "true" }) })) : null] }));
}
