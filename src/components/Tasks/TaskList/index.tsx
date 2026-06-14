import type { ReactNode } from "react";
import { EmptyState } from "../EmptyState";

interface TaskListProps {
  children: ReactNode;
}

export function TaskList({ children }: TaskListProps) {
  const hasTasks = true;

  if (!hasTasks) {
    return <EmptyState />;
  }

  return <div className=" text-gray-100 flex flex-col gap-3  ">{children}</div>;
}
