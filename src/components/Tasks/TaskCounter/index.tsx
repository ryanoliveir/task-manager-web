import { useTaskStore } from "../../../store/task";
import type { Task } from "../../../types/task";
import { Badge } from "../../Badge";

export interface TaskCounterProps {
  tasks: Task[];
}

export function TaskCounter({ tasks }: TaskCounterProps) {
  const { completedCount } = useTaskStore();

  return (
    <div className="flex justify-between">
      <div className="flex gap-2 items-center">
        <p className="font-bold text-blue">Tarefas Criadas</p>
        <Badge>{tasks.length}</Badge>
      </div>
      <div className="flex gap-2 items-center">
        <p className="font-bold text-purple">Concluidas</p>
        <Badge>{completedCount()}</Badge>
      </div>
    </div>
  );
}
