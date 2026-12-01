import {View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import {useState} from 'react';
import {router} from 'expo-router';
import type { Task } from '@/src/types/Task';
import useTask from '@/src/hooks/useTask';
import DateTimePicker, { type DateTimePickerEvent } from '@react-native-community/datetimepicker';

//avail options match type in task
type AssignmentType = Task['Type'];
//list of assignment types user can select
const taskTypes: AssignmentType[] = [
  'Quiz',
  'Exam', 
  'Homework', 
  'Meeting', 
  'Read', 
  'Study',
] 

//screen where a user adds a new task
export default function AddTaskScreen() {
  //init vars
  const {addTask} = useTask();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [type, setType] = useState<AssignmentType>('Homework');
  const [urgency, setUrgency] = useState('2');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  //save entered data
  async function handleSave() {
    if (!title.trim() || !dueDate.trim() || !dueTime.trim()) {  //invalid info
      setError('Please fill in the title, due date, and due time.');
      alert('Please fill in the title, due date, and due time.');
      return;
    }
    //valid info, allow user to continue
    setSaving(true);
    setError('');

    try{
      //convert selected date and time into date objs
      const parsedDate = new Date(`${dueDate}T00:00:00`);
      const parsedTime = new Date(`2000-01-01T${dueTime}:00`);

      //check if both are valid
      if (isNaN(parsedDate.getTime()) || isNaN(parsedTime.getTime())) {
        setError('Please enter a valid date and time.');
        alert('Please enter a valid date and time.');
        return;
      }

      //create new task obj using info entered by user
      const newTask: Task = {
        id: Date.now().toString(), 
        Title: title.trim(), 
        DueDate: parsedDate, 
        DueTime: parsedTime, 
        Type: type, 
        Urgency: Number(urgency), 
        isComplete: false,
      }

      //saves task, returns to last screen
      await addTask(newTask);
      router.back();
    }

    catch (error){  //displays error when saving fails
      setError("Could not save task")
      alert("Could not save task.");
    }
    finally{
      setSaving(false);
    }
  }

  return (
    <ScrollView
    style={styles.container}
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Enter the details for your task.</Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.label}>Task Title</Text>
        <TextInput
        placeholder={'Enter task title'} 
        value={title} 
        onChangeText={setTitle}
        style={styles.input}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Assignment Type</Text>
        <View style={styles.optionsContainer}>
          {taskTypes.map((item) => (
            <Pressable
            style={[styles.option, 
              type=== item && styles.selectedOption]}
            key={item}
            onPress={() => setType(item)}>

              <Text style={[styles.optionText, type === item && styles.selectedOptionText]}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Due Date</Text>
        <Pressable style={styles.pickerButton} onPress={() => setShowDatePicker(true)}>
          <Text style={dueDate ? styles.pickerText : styles.placeholder}>
            {dueDate || "Choose a date"}
          </Text>
          <Text style={styles.pickerIcon}>▦</Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
          value={dueDate ? new Date(`${dueDate}T00:00:00`) : new Date()}
          mode='date'
          onChange={(event: DateTimePickerEvent, selectedDate?: Date) => {
            setShowDatePicker(false);
            if (event.type === "set" && selectedDate) {
              const year = selectedDate.getFullYear();
              const month = String(selectedDate.getMonth() + 1).padStart(2, "0");
              const day = String(selectedDate.getDate()).padStart(2, '0');

              setDueDate(`${year}-${month}-${day}`);
            }
          }}>
          </DateTimePicker>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Due Time</Text>
        <Pressable style={styles.pickerButton} onPress={() => setShowTimePicker(true)}>
          <Text style={dueTime ? styles.pickerText : styles.placeholder}>
            {dueTime || "Choose a time"}
          </Text>
          <Text style={styles.pickerIcon}>◷</Text>
        </Pressable>

        {showTimePicker && (
          <DateTimePicker
          value={dueTime ? new Date(`2000-01-01T${dueTime}`) : new Date()}
          mode='time'
          onChange={(event: DateTimePickerEvent, selectedTime? : Date) => {
            setShowTimePicker(false);
            if (event.type === 'set' && selectedTime) {
              const hours = String(selectedTime.getHours()).padStart(2,"0");
              const mins = String(selectedTime.getMinutes()).padStart(2, "0");

              setDueTime(`${hours}:${mins}`);

            }
          }}>
          </DateTimePicker>
        )}
      </View>


      <View style={styles.section}>
        <Text style={styles.label}>Urgency</Text>
        <View style={styles.urgencyContainer}>
          {[
            {value: '1', label: 'Low', color: "#16a34a"}, 
            {value: '2', label: 'Medium', color: "#d97706"}, 
            {value: '3', label: 'High', color: "#DC2626"}
          ].map((item) => (
            <Pressable
            key={item.value}
            onPress={() => setUrgency(item.value)}
            style={[styles.urgencyOption, urgency === item.value && {
              borderColor: item.color, 
              backgroundColor: `${item.color}15`}
            ]}>
              <View style={[styles.urgencyDot, {backgroundColor:item.color}]}/>
              <Text 
              style={[styles.urgencyText, urgency === item.value && {
                color: item.color, 
                fontWeight: "700"}]}>
                  {item.label}
              </Text>
            </Pressable>
          ))
        }
        </View>
      </View>

      {error !== "" && (
        <Text style={styles.error}>{error}</Text>
      )}

      <View style={styles.buttonContainer}>
        <Pressable 
        onPress={handleSave}
        style={[styles.saveButton, saving && styles.disabledButton]}
        disabled={saving}>
          <Text style={styles.saveButtonText}>{saving ? "Saving..." : "Save Task"}</Text>
        </Pressable>

        <Pressable 
        onPress={router.back}
        style={styles.cancelButton}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      </View>

    </ScrollView>
  )
}


const styles = StyleSheet.create({
  container: {
    flex: 1, 
    backgroundColor: "white",
  }, 
  content: {
    padding: 20, 
    paddingBottom: 40, 

  }, 
  header: { 
    marginTop: 20, 
    marginBottom: 28, 
  }, 
  headerTitle: {
    fontSize: 23, 
    fontWeight: '700', 
    color: "black",
  }, 
  subtitle: {
    fontSize: 15, 
    color: "#grey", 
    marginTop: 6, 
  }, 
  section: {
    marginBottom: 22, 
  }, 
  label: {
    fontSize: 15, 
    fontWeight: "600", 
    color: "grey", 
    marginBottom: 10,
  }, 
  input: {
    backgroundColor: "white", 
    borderWidth: 1,
    borderColor: "white" ,
    borderRadius: 12, 
    paddingHorizontal: 14, 
    paddingVertical: 12, 
    fontSize: 15, 
    color: "black", 
  }, 
  optionsContainer: {
    flexDirection: "row", 
    gap: 10,
    flexWrap: 'wrap'
  }, 
  option: {
    backgroundColor: 'white', 
    borderWidth: 1, 
    borderColor: 'black', 
    borderRadius: 10, 
    paddingVertical: 10, 
    paddingHorizontal: 16, 
  }, 
  selectedOption: {
    backgroundColor: "blue", 
    borderColor: 'blue', 
  }, 
  optionText: {
    fontSize: 14, 
    color: '#4b5563', 
    fontWeight: '500',
  }, 
  selectedOptionText: {
    color: 'white', 
    fontWeight: '600',
  }, 
  pickerButton: {
    backgroundColor: "white", 
    borderWidth: 1, 
    borderColor: "white", 
    borderRadius: 12, 
    paddingHorizontal: 14, 
    paddingVertical: 15, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: "center", 
  }, 
  pickerText: {
    fontSize: 15,
    color: 'black', 
  }, 
  placeholder: {
    fontSize: 15, 
    color: '#9ca3af', 
  }, 
  pickerIcon: {
    fontSize: 20, 
    color: "blue", 
  }, 
  urgencyContainer: {
    flexDirection: "row", 
    gap: 10, 
  }, 
  urgencyOption: {
    flex: 1,
    flexDirection: "row", 
    justifyContent: 'center', 
    alignItems: 'center', 
    gap:7, 
    paddingVertical: 13, 
    backgroundColor: "white", 
    borderWidth: 1, 
    borderColor: 'white', 
    borderRadius: 10,
  }, 
  urgencyDot: {
    width: 8, 
    height: 8, 
    borderRadius: 4
  } ,
  urgencyText: {
    fontSize: 13, 
    color: "grey", 
    fontWeight: "500", 
  }, 
  error: {
    color: "red", 
    fontSize: 14, 
    marginBottom: 16, 
  }, 
  buttonContainer: {
    marginTop: 8, 
    gap: 12, 
  } ,
  saveButton: {
    backgroundColor: "blue", 
    paddingVertical: 16, 
    borderRadius: 12, 
    alignItems: 'center', 
  }, 
  disabledButton: {
    opacity: .6,
  }, 
  saveButtonText: {
    color: 'white', 
    fontSize: 16, 
    fontWeight: '600', 

  }, 
  cancelButton: {
    backgroundColor: 'white', 
    borderWidth: 1, 
    borderColor: 'white', 
    paddingVertical: 15, 
    borderRadius: 12, 
    alignItems: 'center',
  }, 
  cancelButtonText: {
    color: "#4b5563", 
    fontSize: 16, 
    fontWeight: '600', 
  }
})