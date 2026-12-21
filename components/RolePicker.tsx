"use client";

import { useEffect, useRef, useState } from "react";
import { roles, type Role } from "@/content/site";
import { RoleMark } from "./RoleMark";

/**
 * Sets data-role on <body>; globals.css highlights the matching lines.
 * The line above the active role is the timer: when it has filled, the next role starts.
 */
export function RolePicker() {
  const [role, setRole] = useState<Role>("square");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.dataset.role = role;
  }, [role]);

  // Stop while off screen, so the lines in Work hold still for someone reading them.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pick"
      role="group"
      aria-label="Choose a role"
      data-playing={inView}
      ref={ref}
    >
      {roles.map(({ kind, label }, i) => (
        <button
          key={kind}
          type="button"
          aria-pressed={role === kind}
          onClick={() => setRole(kind)}
          onAnimationEnd={() => setRole(roles[(i + 1) % roles.length].kind)}
        >
          <RoleMark kind={kind} />
          {label}
        </button>
      ))}
    </div>
  );
}
