import { TaskCounter } from "../TaskCounter";
import { TaskItem } from "../TaskItem";
import { TaskList } from "../TaskList";
import { EmptyState } from "../EmptyState";

import { useTaskStore } from "../../../store/task";

// const tasks = [
//   {
//     id: uuid(),
//     name: "Comprar pão e leite no mercado",
//     isComplete: false,
//   },
//   {
//     id: uuid(),
//     name: "Estudar React e TypeScript por 2 horas hoje à noite",
//     isComplete: false,
//   },
//   {
//     id: uuid(),
//     name: "Agendar reunião com o time de design para revisar os componentes do projeto todo e alinhar as próximas entregas",
//     isComplete: false,
//   },
//   {
//     id: uuid(),
//     name: "Pagar as contas de água e luz antes do vencimento",
//     isComplete: true,
//   },
//   {
//     id: uuid(),
//     name: "Atualizar o README do repositório com as instruções de instalação e configuração do ambiente de desenvolvimento",
//     isComplete: true,
//   },
// ];

// const tasks = [];

export function TaskSection() {
  const { tasks } = useTaskStore();

  const hasTasks = tasks.length > 0;
  return (
    <>
      <div className="flex flex-col w-full gap-6 ">
        <TaskCounter tasks={tasks} />

        {hasTasks ? (
          <TaskList>
            {tasks.map((task) => (
              <TaskItem key={task.id} {...task} />
            ))}
          </TaskList>
        ) : (
          <EmptyState />
        )}
      </div>
    </>
  );
}
