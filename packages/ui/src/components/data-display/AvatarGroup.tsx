import { Avatar } from "./Avatar";

export function AvatarGroup({ people }: { people: readonly { name: string; src?: string }[] }) {
  return <ul className="ui-avatar-group">{people.map((person) => <li key={person.name} title={person.name}>
    <Avatar {...person} /><span className="ui-visually-hidden">{person.name}</span>
  </li>)}</ul>;
}
