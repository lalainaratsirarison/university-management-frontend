export function Avatar({ name, src }: { name: string; src?: string }) {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("");
  return <span className="ui-avatar" aria-hidden="true">{src ? <img src={src} alt="" /> : initials}</span>;
}
