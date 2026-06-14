import { ClipboardList } from "lucide-react";

export function EmptyState() {
  return (
    <div className="text-gray-300 w-full  text-center flex flex-col items-center px-6 py-16 gap-4 border-t border-gray-400 rounded">
      <ClipboardList
        width={56}
        height={56}
        className="text-gray-500"
        strokeWidth={1.5}
      />
      <div>
        <p className="font-bold">Você ainda não tem tarefas cadastradas</p>
        <span>Crie tarefas e organize seus itens a fazer</span>
      </div>
    </div>
  );
}
