import { Pressable, StyleSheet, Text, View } from "react-native";
import { Task } from "../types/Task";

//props that must be passed into task card
type Props = {
  task: Task;
  onPress: () => void;
}

export function TaskCard({task, onPress}: Props) {
  //3 = red, 2 = orange, 1 = green
  const urgencyColor = 
    task.Urgency === 3 ? "red" : 
    task.Urgency === 2 ? "#D97706" 
    : "#16A34A";

  //3 = high, 2 = med, 1 = low
  const urgencyLabel = 
    task.Urgency === 3 ? "High" : 
    task.Urgency === 2 ? "Medium" 
    : "Low";

  return (
    <Pressable onPress={onPress}
    style={({pressed}) => [
      styles.card, pressed && styles.pressed
    ]}>
      <View style={styles.topRow}>
        <Text style={styles.title}>{task.Title}</Text>
        <Text style={styles.type}>{task.Type}</Text>
      </View>

      <View 
      style={[styles.urgencyBadge, {backgroundColor: urgencyColor}]}>
        <Text style={styles.urgencyText}>{urgencyLabel}</Text>
      </View>

      {task.Course && (
        <Text style={styles.course}>{task.Course.CourseName}</Text>
      )}

      <View style ={styles.divider} />

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.dueLabel}>Due Date</Text>
          <Text style={styles.dueText}>{task.DueDate.toLocaleDateString()}</Text>
        </View>

        <View>
          <Text style={styles.dueLabel}>Due Time</Text>
          <Text style={styles.dueText}>{task.DueTime.toLocaleDateString([], {hour: 'numeric', 'minute': '2-digit'})}</Text>
        </View>
      </View>

      {task.isComplete && (
        <Text style={styles.completed}>Completed</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white", 
    borderRadius: 14, 
    padding: 16, 
    borderWidth: 1, 
    borderColor: "black", 
  }, 
  pressed: {
    opacity: .85,
  }, 
  topRow: {
    flexDirection: "row",
    justifyContent: 'space-between', 
    alignItems: 'flex-start', 
  }, 
  titleContainer: {
    flex: 1,
    marginRight: 10,
  }, 
  title: {
    fontSize: 17, 
    fontWeight: '700', 
    color: "black", 

  }, 
  type: {
    fontSize: 13, 
    color: "grey", 
    marginTop: 4, 
  }, 
  urgencyBadge: {
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 20, 
  }, 
  urgencyText: {
    color: "white", 
    fontSize: 11, 
    fontWeight: "600", 
  }, 
  course: {
    fontSize: 14, 
    color: "blue", 
    fontWeight: '500', 
    marginTop: 12, 
  }, 
  divider: {
    height: 1, 
    backgroundColor: "white", 
    marginVertical: 14,
  }, 
  bottomRow: {
    flexDirection: "row", 
    justifyContent: "space-between",
  },
  dueLabel: { 
    fontSize: 10, 
    fontWeight: '700',
    color: "light grey", 
    marginBottom: 5, 
  },
  dueText: { 
    fontSize: 14, 
    fontWeight: "600", 
    color: "grey", 
  }, 
  completed: {
    color: "green", 
    fontWeight: "600", 
    marginTop: 12,
  },
});