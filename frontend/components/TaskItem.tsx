import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Task } from '@/services/taskService';

interface TaskItemProps {
  task: Task;
  onToggle: (task: Task) => void; 
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({ task, onToggle, onView, onEdit, onDelete }: TaskItemProps) {
  // Validación ultra estricta para leer el 1 o el 0 de MySQL
  const isCompleted = task.completed === 1 || task.completed === true;

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Pressable 
          style={[styles.checkbox, isCompleted && styles.checkboxChecked]} 
          onPress={() => onToggle(task)}
        >
          {isCompleted && <Text style={styles.checkMark}>✓</Text>}
        </Pressable>

        <Text style={[styles.title, isCompleted && styles.completedText]}>
          {task.title}
        </Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.btn, styles.btnVer]} onPress={() => onView(task)}>
          <Text style={styles.btnText}>Ver</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.btnEditar]} onPress={() => onEdit(task)}>
          <Text style={styles.btnText}>Editar</Text>
        </Pressable>
        <Pressable style={[styles.btn, styles.btnEliminar]} onPress={() => onDelete(task.id)}>
          <Text style={styles.btnText}>Borrar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  headerRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  checkbox: { width: 24, height: 24, borderWidth: 2, borderColor: '#52796f', borderRadius: 6, marginRight: 12, justifyContent: 'center', alignItems: 'center' },
  checkboxChecked: { backgroundColor: '#52796f' },
  checkMark: { color: '#fff', fontWeight: 'bold' },
  title: { fontSize: 18, fontWeight: 'bold', flex: 1 },
  completedText: { textDecorationLine: 'line-through', color: '#aaa' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5, flex: 1, marginHorizontal: 2, alignItems: 'center' },
  btnVer: { backgroundColor: '#2ecc71' },
  btnEditar: { backgroundColor: '#f1c40f' },
  btnEliminar: { backgroundColor: '#e74c3c' },
  btnText: { color: '#fff', fontWeight: 'bold' }
});