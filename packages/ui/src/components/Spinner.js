import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "@university/utils";
const sizeStyles = {
    sm: "h-4 w-4 border-2",
    md: "h-6 w-6 border-2",
    lg: "h-8 w-8 border-3",
};
export function Spinner({ size = "md", className }) {
    return (_jsx("span", { className: cn("inline-block animate-spin rounded-full border-current border-t-transparent", sizeStyles[size], className), role: "status", "aria-label": "Chargement" }));
}
