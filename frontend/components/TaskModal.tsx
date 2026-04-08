import React, { useEffect, useState } from "react";
import { Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Task } from "../services/taskService";

type Props = {
  task: Task | null;
  visible: boolean;
  onClose: () => void;
  onSave: (id: number, title: string, completed: boolean, due_date: string) => void;
};

export default function TaskModal({ task, visible, onClose, onSave }: Props) {

  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  // Cada vez que se abre el modal con una tarea, carga sus datos
  useEffect(() => {
    setTitle(task?.title ?? "");
    setDueDate(task?.due_date ?? "");
  }, [task]);

  // Guarda los cambios y cierra el modal
  const guardar = () => {
    if (!task) return;
    onSave(task.id, title, task.completed ?? false, dueDate);
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.fondo}>
        <View style={styles.modal}>

          <Text style={styles.titulo}>Ver / Editar tarea</Text>

          {/* Campo de título */}
          <Text style={styles.label}>Título</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            style={styles.input}
          />

          {/* Campo de fecha */}
          <Text style={styles.label}>Fecha límite (YYYY-MM-DD)</Text>
          <TextInput
            value={dueDate}
            onChangeText={setDueDate}
            placeholder="2025-12-31"
            style={styles.input}
          />

          {/* Botón guardar */}
          <TouchableOpacity style={styles.btnGuardar} onPress={guardar}>
            <Text style={styles.btnTxt}>Guardar cambios</Text>
          </TouchableOpacity>

          {/* Botón cerrar */}
          <TouchableOpacity style={styles.btnCerrar} onPress={onClose}>
            <Text style={styles.btnCerrarTxt}>Cerrar</Text>
          </TouchableOpacity>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fondo: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: 20,
  },
  modal: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
  },
  titulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#2c3e50",
  },
  label: {
    fontSize: 13,
    color: "#666",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  btnGuardar: {
    backgroundColor: "#2ecc71",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  btnTxt: { color: "#fff", fontWeight: "bold" },
  btnCerrar: {
    backgroundColor: "#f0f0f0",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  btnCerrarTxt: { color: "#888", fontWeight: "bold" },
});