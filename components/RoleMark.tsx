import type { Role } from "@/content/site";

export function RoleMark({ kind }: { kind: Role }) {
  return <span className="mark" data-kind={kind} aria-hidden="true" />;
}
