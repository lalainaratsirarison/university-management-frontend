import { useId, useRef, useState, type ReactNode } from "react";

export function Tabs({ tabs, label }: { tabs: readonly { id: string; label: string; content: ReactNode }[]; label: string }) {
  const prefix = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const [selected, setSelected] = useState(tabs[0]?.id);
  const activeIndex = Math.max(0, tabs.findIndex(({ id }) => id === selected));
  return <>
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {tabs.map((tab, index) => <button key={tab.id} type="button" ref={(element) => { buttons.current[index] = element; }}
        role="tab" id={prefix + "-tab-" + tab.id} aria-selected={index === activeIndex}
        aria-controls={prefix + "-panel-" + tab.id} tabIndex={index === activeIndex ? 0 : -1}
        onClick={() => setSelected(tab.id)}
        onKeyDown={(event) => {
          const indexes: Record<string, number> = {
            ArrowRight: (index + 1) % tabs.length,
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            Home: 0,
            End: tabs.length - 1,
          };
          const next = indexes[event.key];
          if (next === undefined) return;
          event.preventDefault();
          setSelected(tabs[next].id);
          buttons.current[next]?.focus();
        }}>{tab.label}</button>)}
    </div>
    {tabs.map((tab, index) => <div key={tab.id} role="tabpanel" id={prefix + "-panel-" + tab.id}
      aria-labelledby={prefix + "-tab-" + tab.id} hidden={index !== activeIndex} tabIndex={0}>{tab.content}</div>)}
  </>;
}
