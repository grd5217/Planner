import {View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import {useState} from 'react';
import {router} from 'expo-router';
import type { Task } from '@/src/types/Task';
import { useSQLiteContext } from 'expo-sqlite';
import useTask from '@/src/hooks/useTask';

type AssignmentType = Task['Type'];
const taskTypes: AssignmentType[] = [
  'Quiz',
  'Exam', 
  'Homework', 
  'Meeting', 
  'Read', 
  'Study',
] 


export default function AddTaskScreen() {
  const {addTask} = useTask();
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [type, setType] = useState<AssignmentType>('Homework');
  const [urgency, setUrgency] = useState('2');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!title.trim() || !dueDate.trim() || !dueTime.trim()) {
      setError('Please fill in the title, due date, and due time.');
      alert('Please fill in the title, due date, and due time.');
      return;
    }


    setSaving(true);
    setError('');
    setLoading(false);

    try{
      const parsedDate = new Date(`${dueDate}T00:00:00`);
      const parsedTime = new Date(`1970-01-01T${dueTime}:00`);

      if (isNaN(parsedDate.getTime()) || isNaN(parsedTime.getTime())) {
        setError('Please enter a valid date and time.');
        alert('Please enter a valid date and time.');
        return;
      }

      const id = Date.now().toString();

      const newTask: Task = {
        id: Date.now().toString(), 
        Title: title.trim(), 
        DueDate: parsedDate, 
        DueTime: parsedTime, 
        Type: type, 
        Urgency: Number(urgency), 
        isComplete: false,
      }

      await addTask(newTask);
      router.back();
    }

    catch (error){
      setError("Could not save task")
      alert("Could not save task.");
    }
    finally{
      setSaving(false);
    }
  }

  return (
    <ScrollView>
      <Text>Add New Task</Text>

      <Text>Task Title</Text>
      <TextInput
      placeholder={'Enter task title'} value={title} onChangeText={setTitle}></TextInput>

      <Text>Assignment Type</Text>
      <View>
        {taskTypes.map((item) => (
          <Pressable
          key={item}
          onPress={() => setType(item)}>

            <Text>{item}</Text>
          </Pressable>
        ))}
      </View>

      <Text>Due Date</Text>
      <TextInput
      placeholder='YYYY-MM-DD'
      value={dueDate}
      onChangeText={setDueDate}
      />

      <Text>Due Time</Text>
      <TextInput
      placeholder='HH:MM'
      value={dueTime}
      onChangeText={setDueTime}
      />

      <Text>Urgency</Text>
      <View>
        {[
          {value: '1', label: 'Low'}, 
          {value: '2', label: 'Medium'}, 
          {value: '3', label: 'High'},
        ].map((item) => (
          <Pressable
          key={item.value}
          onPress={() => setUrgency(item.value)}>
            
            <Text>{item.label}</Text>
          </Pressable>
        ))
      }
      </View>

      <Pressable onPress={handleSave}>
        <Text>Save Task</Text>
      </Pressable>

      <Pressable onPress={router.back}>
        <Text>Cancel</Text>
      </Pressable>

    </ScrollView>
  )
}