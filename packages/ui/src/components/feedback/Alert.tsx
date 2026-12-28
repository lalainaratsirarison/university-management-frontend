import type { ReactNode } from "react";
import { CircleAlert, Info } from "lucide-react";

export function Alert({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "danger" | "success" }) {
  const Icon = tone === "danger" ? CircleAlert : Info;
  return <div role={tone === "danger" ? "alert" : "status"} className={"ui-alert ui-alert--" + tone}>
    <Icon size={20} aria-hidden="true" /><div>{children}</div>
  </div>;
}
