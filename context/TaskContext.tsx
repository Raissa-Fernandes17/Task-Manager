import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import {
  Task,
  tasks as initialTasks,
} from "../data/task";

interface TaskContextType {
  taskList: Task[];

  addTask: (task: Task) => void;

  removeTask: (id: string) => void;

  toggleFavorite: (id: string) => void;

  toggleCompleted: (id: string) => void;

  setTaskList: React.Dispatch<
    React.SetStateAction<Task[]>
  >;
}

const TaskContext =
  createContext<TaskContextType | null>(
    null
  );

interface ProviderProps {
  children: ReactNode;
}

export function TaskProvider({
  children,
}: ProviderProps) {
  const [taskList, setTaskList] =
    useState<Task[]>(initialTasks);

  const addTask = (task: Task) => {
    setTaskList((prev) => [...prev, task]);
  };

  const removeTask = (id: string) => {
    setTaskList((prev) =>
      prev.filter(
        (task) => task.id !== id
      )
    );
  };

  const toggleFavorite = (id: string) => {
    setTaskList((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              favorite: !task.favorite,
            }
          : task
      )
    );
  };

  const toggleCompleted = (
    id: string
  ) => {
    setTaskList((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
      )
    );
  };

  return (
    <TaskContext.Provider
      value={{
        taskList,
        setTaskList,

        addTask,

        removeTask,

        toggleFavorite,

        toggleCompleted,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context =
    useContext(TaskContext);

  if (!context) {
    throw new Error(
      "useTasks deve ser usado dentro de TaskProvider"
    );
  }

  return context;
}