import { createContext, useEffect, useState, type ReactNode } from "react";
import { useSQLiteContext } from "expo-sqlite";
import type { Task } from "../types/Task";
import { getTasks, addTask as saveTask } from "../services/tasks";

//define what info and functions will be available
type TaskContextType = {
  tasks: Task[];
  addTask: (task: Task) => Promise<void>;
  loading: boolean;
  error: string;
};

//create the context
export const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

//def props accepted by taskprovider
type Props = {children: ReactNode};

//make task info avail to components inside it
export function TaskProvider({children}: Props) {
  //init vars, get db connection
  const db = useSQLiteContext();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('')

  useEffect(() => {
    //get saved tasks from db
    async function loadTasks() {
      try {
        const savedTasks = await getTasks(db);
        //update tasks state with tasks retrieved
        setTasks(savedTasks);
      }
      catch (err) { //show error msg
        setError(`Could not load tasks: ${err}`);
      }
      finally{ 
        setLoading(false);
      }
    }
    loadTasks();
  }, [db])

  //add a new task to db and refresh task list
  async function addTask(task: Task) {
    await saveTask(db, task);
    const updatedTasks = await getTasks(db);
    setTasks(updatedTasks);
  }

  return (
    <TaskContext.Provider value={{tasks, addTask, loading, error}}>{children}</TaskContext.Provider>
  )
}