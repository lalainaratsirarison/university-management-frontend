import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@university/utils";
/** Conteneur centré, largeur max configurable */
export function Container({ className, ...props }) {
    return _jsx("div", { className: cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className), ...props });
}
/** Titre de section éditorial : kicker + titre + description */
export function SectionHeading({ kicker, title, description, align = "center", className, }) {
    return (_jsxs("div", { className: cn("max-w-2xl", align === "center" ? "mx-auto text-center" : "", "mb-10", className), children: [kicker ? (_jsx("p", { className: "mb-2 text-sm font-semibold uppercase tracking-widest text-accent-500", children: kicker })) : null, _jsx("h2", { className: "font-display text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white", children: title }), description ? _jsx("p", { className: "mt-3 text-base text-slate-600 dark:text-slate-400", children: description }) : null] }));
}
/** Logo INEDIT Université (SVG inline, pas d'image externe) */
export function Logo({ className, variant = "color" }) {
    const text = variant === "light" ? "text-white" : "text-slate-900 dark:text-white";
    const sub = variant === "light" ? "text-primary-200" : "text-slate-500 dark:text-slate-400";
    return (_jsxs("span", { className: cn("inline-flex items-center gap-2.5", className), children: [_jsxs("svg", { viewBox: "0 0 40 40", className: "h-9 w-9", "aria-hidden": "true", children: [_jsx("rect", { x: "2", y: "2", width: "36", height: "36", rx: "10", fill: "var(--color-primary-800)" }), _jsx("path", { d: "M13 27V13h4v10h6v4H13z", fill: "var(--color-accent-500)" }), _jsx("path", { d: "M25 13v9a5 5 0 0 0 4 1v-8a3 3 0 0 1-4-2z", fill: "#fff", opacity: ".9" })] }), _jsxs("span", { className: "leading-tight", children: [_jsx("span", { className: cn("block font-display text-base font-bold tracking-tight", text), children: "INEDIT" }), _jsx("span", { className: cn("block text-[11px] font-medium uppercase tracking-[0.2em]", sub), children: "Universit\u00E9" })] })] }));
}
