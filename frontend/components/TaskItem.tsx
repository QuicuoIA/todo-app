import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Task } from "../services/taskService";

// Props que recibe el componente
type Props = {
  task: Task;
  onToggle: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onView: (task: Task) => void;
};

export default function TaskItem({ task, onToggle, onEdit, onDelete, onView }: Props) {
  return (
    <View style={styles.tarjeta}>

      {/* Título de la tarea */}
      <Text style={[styles.titulo, task.completed && styles.completada]}>
        {task.title}
      </Text>

      {/* Fecha límite — solo se muestra si existe */}
      {task.due_date && task.due_date !== "" ? (
        <Text style={styles.fecha}>📅 {task.due_date}</Text>
      ) : null}

      {/* Estado de la tarea */}
      <Text style={styles.estado}>
        {task.completed ? "✅ Completada" : "🕐 Pendiente"}
      </Text>

      {/* Botones de acción */}
      <View style={styles.botones}>
        <TouchableOpacity style={styles.btnVerde} onPress={() => onView(task)}>
          <Text style={styles.btnTxt}>Ver</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnAzul} onPress={() => onToggle(task)}>
          <Text style={styles.btnTxt}>
            {task.completed ? "Desmarcar" : "Completar"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnNaranja} onPress={() => onEdit(task)}>
          <Text style={styles.btnTxt}>Editar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnRojo} onPress={() => onDelete(task.id)}>
          <Text style={styles.btnTxt}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 14,
    marginTop: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#3498db",
  },
  titulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2c3e50",
  },
  completada: {
    textDecorationLine: "line-through",
    color: "#aaa",
  },
  fecha: {
    fontSize: 12,
    color: "#3498db",
    marginTop: 2,
  },
  estado: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
    marginBottom: 10,
  },
  botones: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
  },
  btnTxt: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  btnVerde: { backgroundColor: "#27ae60", padding: 8, borderRadius: 6 },
  btnAzul: { backgroundColor: "#3498db", padding: 8, borderRadius: 6 },
  btnNaranja: { backgroundColor: "#f39c12", padding: 8, borderRadius: 6 },
  btnRojo: { backgroundColor: "#e74c3c", padding: 8, borderRadius: 6 },
});