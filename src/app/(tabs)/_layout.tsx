import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{title:'Tasks'}}/>

       <Tabs.Screen
        name="courses"
        options={{title:'Courses'}}/>
        
       <Tabs.Screen
        name="completed"
        options={{title:'Completed'}}/>
        
        <Tabs.Screen
          name="add_task"
          options={{title:'Add Task'}}/>
    </Tabs>
  );
}