// Hooks personnalisés partagés entre les applications frontend
import { useState, useEffect, useCallback, useRef } from "react";
// === useDebounce ===
export function useDebounce(value, delay = 300) {
    const [debouncedValue, setDebouncedValue] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debouncedValue;
}
// === useLocalStorage ===
export function useLocalStorage(key, initialValue) {
    const [storedValue, setStoredValue] = useState(() => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        }
        catch {
            return initialValue;
        }
    });
    const setValue = useCallback((value) => {
        try {
            setStoredValue(value);
            window.localStorage.setItem(key, JSON.stringify(value));
        }
        catch (error) {
            console.error("Error saving to localStorage:", error);
        }
    }, [key]);
    return [storedValue, setValue];
}
export function usePagination(options = {}) {
    const { initialPage = 1, initialLimit = 20 } = options;
    const [page, setPage] = useState(initialPage);
    const [limit, setLimit] = useState(initialLimit);
    const nextPage = useCallback(() => setPage((p) => p + 1), []);
    const prevPage = useCallback(() => setPage((p) => Math.max(1, p - 1)), []);
    const resetPage = useCallback(() => setPage(1), []);
    return { page, limit, setPage, setLimit, nextPage, prevPage, resetPage };
}
// === usePermission ===
export function usePermission(userPermissions) {
    const hasPermission = useCallback((permission) => userPermissions.includes(permission), [userPermissions]);
    const hasAnyPermission = useCallback((permissions) => permissions.some((p) => userPermissions.includes(p)), [userPermissions]);
    const hasAllPermissions = useCallback((permissions) => permissions.every((p) => userPermissions.includes(p)), [userPermissions]);
    return { hasPermission, hasAnyPermission, hasAllPermissions };
}
// === useOnClickOutside ===
export function useOnClickOutside(ref, handler) {
    useEffect(() => {
        const listener = (event) => {
            if (!ref.current || ref.current.contains(event.target))
                return;
            handler(event);
        };
        document.addEventListener("mousedown", listener);
        document.addEventListener("touchstart", listener);
        return () => {
            document.removeEventListener("mousedown", listener);
            document.removeEventListener("touchstart", listener);
        };
    }, [ref, handler]);
}
export function useTheme() {
    const [theme, setTheme] = useState(() => {
        try {
            const stored = window.localStorage.getItem("inedit-theme");
            if (stored === "light" || stored === "dark")
                return stored;
        }
        catch { /* ignore */ }
        return window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    });
    useEffect(() => {
        const root = document.documentElement;
        root.classList.toggle("dark", theme === "dark");
        try {
            window.localStorage.setItem("inedit-theme", theme);
        }
        catch { /* ignore */ }
    }, [theme]);
    const toggle = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
    return { theme, setTheme, toggle };
}
// === useMediaQuery ===
export function useMediaQuery(query) {
    const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = (e) => setMatches(e.matches);
        mq.addEventListener("change", onChange);
        setMatches(mq.matches);
        return () => mq.removeEventListener("change", onChange);
    }, [query]);
    return matches;
}
// === usePageMeta — titre + description de page (SEO) ===
export function usePageMeta(title, description) {
    useEffect(() => {
        document.title = title ? `${title} — INEDIT Université` : "INEDIT Université";
        if (description) {
            let meta = document.querySelector('meta[name="description"]');
            if (!meta) {
                meta = document.createElement("meta");
                meta.name = "description";
                document.head.appendChild(meta);
            }
            meta.content = description;
        }
    }, [title, description]);
}
// === useScrollReveal — ajoute une classe quand l'élément entre dans le viewport ===
export function useScrollReveal() {
    const ref = useRef(null);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        el.classList.add("opacity-0", "translate-y-6");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    el.classList.remove("opacity-0", "translate-y-6");
                    el.classList.add("transition-all", "duration-700", "ease-out");
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.15 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    return ref;
}
