import { Text, View, StyleSheet, FlatList, Pressable} from "react-native";
import { Task } from "@/src/types/Task";
import { TaskCard } from "@/src/components/TaskCard";
import { router } from "expo-router";

export default function TasksScreen() {
  const tasks: Task[] = [];
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Uncompleted Tasks:</Text>

      <Pressable
      onPress={() => router.push('/add_task')}>
        <Text>+ Add Task</Text>
      </Pressable>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} onPress={() => {}} />}
        ListEmptyComponent={
          <Text>No tasks yet. Add a task to get started.</Text>
        }
      ></FlatList>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {},
});
