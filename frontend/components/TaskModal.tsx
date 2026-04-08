import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Task } from '@/services/taskService';

interface TaskModalProps {
  visible: boolean;
  task: Task | null;
  mode: 'view' | 'edit';
  onClose: () => void;
  onSave: (id: number, title: string, description: string) => void;
}

export default function TaskModal({ visible, task, mode, onClose, onSave }: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || '');
    }
  }, [task, visible]);

  const handleSave = () => {
    if (task) {
      onSave(task.id, title, description);
    }
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>{mode === 'view' ? 'Detalles' : 'Editar Tarea'}</Text>
          <Text style={styles.label}>Título</Text>
          <TextInput style={styles.input} value={title} onChangeText={setTitle} editable={mode !== 'view'} />
          <Text style={styles.label}>Descripción</Text>
          <TextInput style={[styles.input, { height: 100 }]} value={description} onChangeText={setDescription} multiline editable={mode !== 'view'} />
          <View style={{ marginTop: 20 }}>
            {mode === 'edit' && (
              <Pressable style={styles.btnSave} onPress={handleSave}>
                <Text style={styles.btnText}>Guardar</Text>
              </Pressable>
            )}
            <Pressable style={styles.btnClose} onPress={onClose}>
              <Text style={styles.btnText}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalView: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, borderRadius: 8, marginTop: 5 },
  btnSave: { backgroundColor: '#2ecc71', padding: 12, borderRadius: 10, marginBottom: 10 },
  btnClose: { backgroundColor: '#95a5a6', padding: 12, borderRadius: 10 },
  btnText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' }
});