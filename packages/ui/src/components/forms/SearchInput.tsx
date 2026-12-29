import type { InputHTMLAttributes } from "react";
import { Search } from "lucide-react";
import { cn } from "@university/utils";

export function SearchInput({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <div className={cn("ui-search", className)}>
    <Search size={18} aria-hidden="true" />
    <input placeholder={label} {...props} aria-label={label} type="search" className="ui-control" />
  </div>;
}
