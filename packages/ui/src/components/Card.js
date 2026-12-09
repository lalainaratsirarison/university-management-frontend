import { jsx as _jsx } from "react/jsx-runtime";
import { cn } from "@university/utils";
export function Card({ className, ...props }) {
    return (_jsx("div", { className: cn("rounded-lg border border-gray-200 bg-white shadow-sm", className), ...props }));
}
export function CardHeader({ className, ...props }) {
    return _jsx("div", { className: cn("px-6 py-4 border-b border-gray-200", className), ...props });
}
export function CardTitle({ className, ...props }) {
    return _jsx("h3", { className: cn("text-lg font-semibold text-gray-900", className), ...props });
}
export function CardDescription({ className, ...props }) {
    return _jsx("p", { className: cn("text-sm text-gray-500 mt-1", className), ...props });
}
export function CardContent({ className, ...props }) {
    return _jsx("div", { className: cn("px-6 py-4", className), ...props });
}
export function CardFooter({ className, ...props }) {
    return (_jsx("div", { className: cn("px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg", className), ...props }));
}
