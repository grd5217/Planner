import type { SQLiteDatabase } from "expo-sqlite";

//basic db for tasks and courses
export async function initializeDB(db: SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;
    
    create table if not exists courses (
      id integer primary key autoincrement, 
      courseName text not null, 
      location text not null, 
      meetingDays text not null, 
      meetingBegin text not null, 
      meetingEnd text not null, 
      assignedColor text not null, 
      isUsingDefaultDueTime integer not null default 0
    );

    create table if not exists tasks (
      id integer primary key autoincrement,
      title text not null,
      courseID integer, 
      dueDate text not null, 
      dueTime text not null, 
      type text not null default 'Homework',
      urgency integer not null default 2, 
      isComplete integer not null default 0, 
      foreign key (courseID) references courses(id)
    );
  `);
}
