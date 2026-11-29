import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../types/Task";

type Props = {
  task: Task;
  onPress: () => void;
}

export function TaskCard({task, onPress}: Props) {
  return (
    <Pressable onPress={onPress}>
      <View>
        <Text>{task.Title}</Text>
        <Text>{task.Type}</Text>
      </View>

      {task.Course && (
        <Text>{task.Course.CourseName}</Text>
      )}

      <Text>Due: {task.DueDate.toLocaleDateString()} @ {task.DueTime.toLocaleTimeString()}</Text>

      {task.isComplete && (
        <Text>Completed</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({

});