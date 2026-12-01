import { SQLiteDatabase } from "expo-sqlite";
import { Task } from "../types/Task";


//define structure of task as stored in db
type taskRow = {
  id: number;
  title: string;
  courseID: number | null;
  dueDate: string;
  dueTime: string;
  type: Task['Type'];
  urgency: number;
  isComplete: number;
};

//retrieves all completed tasks from db
export async function getTasks(db: SQLiteDatabase): Promise<Task[]>{
  const rows = await db.getAllAsync<taskRow>(
    `select * from tasks where isComplete = 0;`
  );

  return rows.map((row) => ({
    id: row.id.toString(), 
    Title: row.title, 
    Course: undefined, 
    DueDate: new Date(`${row.dueDate}T00:00:00`), 
    DueTime: new Date(`1970-01-01T${row.dueTime}:00`),
    Type: row.type,
    Urgency: row.urgency, 
    isComplete: row.isComplete === 1, 
  }))
}

//save new task into db
export async function addTask(
  db:SQLiteDatabase, 
  task: Task
): Promise<void> {
  await db.runAsync(
    `insert into tasks
      (title, dueDate, dueTime, type, urgency, isComplete)
    values (?, ?, ?, ?, ?, ?);`,
    task.Title, task.DueDate.toISOString().split("T")[0], 
    task.DueTime.toTimeString().slice(0,5), 
    task.Type, 
    task.Urgency, 
    task.isComplete ? 1 : 0
  );
}