import { Course } from "./Course";

type AssignmentType = 
  "Quiz" | 
  "Exam" |
  "Homework" |
  "Study" | 
  "Meeting" |
  "Read" 

export type Task = {
  id: string;
  Title: string;
  Course?: Course;
  DueTime: Date;
  DueDate: Date;
  Type: AssignmentType;
  Urgency: number;
  isComplete: boolean;
};

