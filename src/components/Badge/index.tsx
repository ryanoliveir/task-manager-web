import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="bg-gray-400  translate-y-px text-center rounded-full text-xs px-2 py-0.5 font-bold w-6.25 h-4.75">
      {children}
    </span>
  );
}
