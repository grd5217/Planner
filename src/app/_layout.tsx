import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initializeDB } from "../services/database";
import { TaskProvider } from "../context/TaskContext";

export default function RootLayout() {
  return (
    <SQLiteProvider 
      databaseName="planner.db"
      onInit={initializeDB}>

      <TaskProvider>
        <Stack screenOptions={{headerShown: false}}/>
      </TaskProvider>
    </SQLiteProvider>
  )
}
