import { create } from "zustand";
import type { TasksStore } from "../types/task";
import { v4 as uuid } from "uuid";

export const useTaskStore = create<TasksStore>((set, get) => ({
  tasks: [
    {
      id: uuid(),
      name: "Comprar pão e leite no mercado",
      isComplete: false,
    },
  ],
  addTask: (taskName) =>
    set((state) => ({
      tasks: [
        ...state.tasks,
        { id: uuid(), name: taskName, isComplete: false },
      ],
    })),
  completedCount: () => get().tasks.filter((task) => task.isComplete).length,
  toggleTask: (id) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task,
      ),
    })),
  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),
}));
