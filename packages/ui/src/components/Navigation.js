import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@university/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
/** Fil d'Ariane accessible */
export function Breadcrumb({ items, className }) {
    return (_jsx("nav", { "aria-label": "Fil d'Ariane", className: className, children: _jsx("ol", { className: "flex flex-wrap items-center gap-1.5 text-sm", children: items.map((item, i) => {
                const isLast = i === items.length - 1;
                return (_jsxs("li", { className: "flex items-center gap-1.5", children: [i > 0 && _jsx("span", { "aria-hidden": "true", className: "text-slate-400", children: "/" }), item.href && !isLast ? (_jsx("a", { href: item.href, className: "text-slate-500 hover:text-primary-600 hover:underline dark:text-slate-400", children: item.label })) : (_jsx("span", { "aria-current": isLast ? "page" : undefined, className: cn(isLast ? "font-medium text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"), children: item.label }))] }, item.label));
            }) }) }));
}
/** Pagination accessible (cibles tactiles 44px) */
export function Pagination({ page, pageCount, onPageChange, className, }) {
    if (pageCount <= 1)
        return null;
    const btn = "inline-flex h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm font-medium transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
    return (_jsxs("nav", { "aria-label": "Pagination", className: cn("flex items-center justify-center gap-1.5", className), children: [_jsx("button", { type: "button", className: cn(btn, "text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"), onClick: () => onPageChange(page - 1), disabled: page <= 1, "aria-label": "Page pr\u00E9c\u00E9dente", children: _jsx(ChevronLeft, { className: "h-4 w-4", "aria-hidden": "true" }) }), Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (_jsx("button", { type: "button", onClick: () => onPageChange(p), "aria-current": p === page ? "page" : undefined, className: cn(btn, p === page ? "bg-primary-800 text-white" : "text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"), children: p }, p))), _jsx("button", { type: "button", className: cn(btn, "text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800"), onClick: () => onPageChange(page + 1), disabled: page >= pageCount, "aria-label": "Page suivante", children: _jsx(ChevronRight, { className: "h-4 w-4", "aria-hidden": "true" }) })] }));
}
/** Onglets accessibles */
export function Tabs({ tabs, active, onChange, className, }) {
    return (_jsx("div", { role: "tablist", className: cn("flex gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800", className), children: tabs.map((t) => (_jsx("button", { role: "tab", type: "button", "aria-selected": active === t.id, onClick: () => onChange(t.id), className: cn("flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors sm:flex-none", active === t.id
                ? "bg-white text-primary-800 shadow-card dark:bg-slate-900 dark:text-white"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400"), children: t.label }, t.id))) }));
}
