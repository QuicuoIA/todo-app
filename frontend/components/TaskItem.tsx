import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Task } from '@/services/taskService';

interface TaskItemProps {
  task: Task;
  onView: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
}

export default function TaskItem({ task, onView, onEdit, onDelete }: TaskItemProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{task.title}</Text>
      
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.btn, styles.btnVer]} onPress={() => onView(task)}>
          <Text style={styles.btnText}>Ver</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnEditar]} onPress={() => onEdit(task)}>
          <Text style={styles.btnText}>Editar</Text>
        </Pressable>

        <Pressable style={[styles.btn, styles.btnEliminar]} onPress={() => onDelete(task.id)}>
          <Text style={styles.btnText}>Eliminar</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10, elevation: 2 },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  btn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 5, flex: 1, marginHorizontal: 2, alignItems: 'center' },
  btnVer: { backgroundColor: '#2ecc71' },
  btnEditar: { backgroundColor: '#f1c40f' },
  btnEliminar: { backgroundColor: '#e74c3c' },
  btnText: { color: '#fff', fontWeight: 'bold' }
});