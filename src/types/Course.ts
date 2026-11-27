import { Task } from "./Task"
type Weekday = 
  "Monday" |
  "Tuesday" | 
  "Wednesday" | 
  "Thursday" |
  "Friday" |
  "Saturday" |
  "Sunday";

export type Course = {
  CourseName: string;
  Location: string;
  MeetingDays: Weekday[];
  isUsingDefaultDueTime: boolean;
  AssignedColor: string;
  Tasks: Task[];
  MeetingTimes: {
    Begin: string;
    End: string;
  };
};

