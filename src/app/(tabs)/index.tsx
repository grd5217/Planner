import { Text, View, StyleSheet, FlatList, Pressable, SafeAreaView} from "react-native";
import { TaskCard } from "@/src/components/TaskCard";
import { router } from "expo-router";
import useTask from "@/src/hooks/useTask";

export default function TasksScreen() {
  const {tasks, loading} = useTask();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Uncompleted Tasks:</Text>

        <Pressable
        style={styles.addButton}
        onPress={() => router.push('/add_task')}>
          <Text style={styles.addButtonText}>+ Add Task</Text>
        </Pressable>

        {loading ? (
          <Text style={styles.message}>Loading tasks...</Text>
        ) : (
          <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskCard task={item} onPress={() => {}} />
          )}
          contentContainerStyle= {tasks.length === 0 ? styles.emptyList : styles.list}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.message}>No tasks yet. Add a task to get started.</Text>
          }>

          </FlatList>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white", 
    paddingHorizontal: 20,
  },
  headerContainer: {
    paddingTop: 24, 
    paddingBottom: 20, 

  },
  title: {
    fontSize: 28,
    fontWeight: "700", 
    color: "black",  
  }, 
  subtitle: {
    fontSize: 15, 
    color: "black", 
    marginTop: 6,
  },
  addButton: {
    backgroundColor: "blue", 
    paddingVertical: 14, 
    borderRadius: 12, 
    alignItems: "center", 
    marginBottom: 28,
  },
  addButtonText: {
    color: 'white', 
    fontSize: 16, 
    fontWeight: "600", 
  }, 
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600", 
    color: 'black', 
    marginBottom: 14,
  },
  list: {
    paddingBottom: 24,
  }, 
  emptyList: {
    flexGrow: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingBottom: 40,
  }, 
  message: { 
    color: "grey", 
    fontSize: 15, 
    textAlign: "center", 
    padding: 16, 
  }, 
  separator: { 
    height: 12,
  },
});
