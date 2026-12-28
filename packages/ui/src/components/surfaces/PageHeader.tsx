import type { ReactNode } from "react";

export function PageHeader({ title, description, context, action }: {
  title: string;
  description?: string;
  context?: ReactNode;
  action?: ReactNode;
}) {
  return <header className="ui-page-heading">
    <div>{context && <div className="ui-inline">{context}</div>}<h1>{title}</h1>
      {description && <p className="ui-muted">{description}</p>}
    </div>
    {action}
  </header>;
}
