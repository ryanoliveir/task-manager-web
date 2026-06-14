import { Trash2, Check } from "lucide-react";
import { cn } from "../../../lib/cn";
import { useTaskStore } from "../../../store/task";
interface TaskItemProps {
  id: string;
  name: string;
  isComplete: boolean;
}

export function TaskItem({ id, name, isComplete }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTaskStore();

  return (
    <div className="flex bg-gray-500 p-4  rounded-lg gap-3 w-full items-start ">
      <div
        className={cn(
          "h-4.5 w-4.5 shrink-0 rounded-full border-2 border-blue mt-1 flex items-center justify-center",
          isComplete && "border-purple bg-purple mt-1   justify-center",
        )}
        onClick={() => toggleTask(id)}
      >
        {isComplete && <Check className="text-gray-100" size={14} />}
      </div>
      <p
        className={cn(
          "text-sm flex-1 min-w-0 overflow-hidden text-wrap",
          isComplete && "line-through text-gray-300 ",
        )}
      >
        {name}
      </p>
      <Trash2
        className="mt-1 text-gray-300 shrink-0"
        size={16}
        onClick={() => deleteTask(id)}
      />
    </div>
  );
}
