import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";
import { initializeDB } from "../services/database";

export default function RootLayout() {
  return (
    <SQLiteProvider 
      databaseName="planner.db"
      onInit={initializeDB}>

      <Stack screenOptions={{headerShown: false}}/>
    </SQLiteProvider>
  )
}
