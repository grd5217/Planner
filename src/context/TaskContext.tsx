import { createContext, useEffect, useState, type ReactNode } from "react";
import { useSQLiteContext } from "expo-sqlite";
import type { Task } from "../types/Task";
import { getTasks, addTask as saveTask } from "../services/tasks";

type TaskContextType = {
  tasks: Task[];
  addTask: (task: Task) => Promise<void>;
  loading: boolean;
  error: string;
};

export const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

type Props = {children: ReactNode};

export function TaskProvider({children}: Props) {
  const db = useSQLiteContext();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadTasks() {
      try {
        const savedTasks = await getTasks(db);
        setTasks(savedTasks);
      }
      catch (err) {
        setError(`Could not load tasks: ${err}`);
      }
      finally{ 
        setLoading(false);
      }
    }
    loadTasks();
  }, [db])

  async function addTask(task: Task) {
    await saveTask(db, task);
    const updatedTasks = await getTasks(db);
    setTasks(updatedTasks);
  }

  return (
    <TaskContext.Provider value={{tasks, addTask, loading, error}}>{children}</TaskContext.Provider>
  )
}