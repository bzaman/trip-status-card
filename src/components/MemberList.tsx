import type { Member } from "../types/trip";

export function MemberList({ members }: { members: Member[] }) {
  return (
    <ul className="member-list">
      {members.map((m) => (
        <li key={m.label}>{m.label}</li>
      ))}
    </ul>
  );
}