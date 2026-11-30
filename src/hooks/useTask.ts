import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { counterEvent } from "react-native/Libraries/Performance/Systrace";

export default function useTask(){
  const context = useContext(TaskContext);
  if (context === undefined) { 
    throw new Error("error with useTask")
  }
  return context;
}