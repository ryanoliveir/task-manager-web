export type Task = {
  id: string;
  name: string;
  isComplete: boolean;
};

export type Tasks = {
  tasks: Task[];
};

export type TasksStore = {
  tasks: Task[];
  addTask: (text: string) => void;
  completedCount: () => number;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
};
