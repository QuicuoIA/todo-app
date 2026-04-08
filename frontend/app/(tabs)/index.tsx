import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text, TextInput, TouchableOpacity,
  View,
} from "react-native";
import TaskItem from "../../components/TaskItem.tsx";
import TaskModal from "../../components/TaskModal";
import { Task, addTask, deleteTask, getTasks, updateTask } from "../../services/taskService";

export default function Home() {

  // Lista de tareas
  const [tasks, setTasks] = useState<Task[]>([]);
  // Texto del input
  const [title, setTitle] = useState("");
  // ID de la tarea que se está editando
  const [editingId, setEditingId] = useState<number | null>(null);
  // Estado de carga
  const [loading, setLoading] = useState(false);
  // Mensaje de error
  const [error, setError] = useState("");
  // Tarea seleccionada para el modal
  const [modalTask, setModalTask] = useState<Task | null>(null);
  // Controla si el modal está visible
  const [modalVisible, setModalVisible] = useState(false);

  // Carga las tareas al iniciar la pantalla
  useEffect(() => {
    cargar();
  }, []);

  // Obtiene las tareas del servidor
  const cargar = async () => {
    try {
      setLoading(true);
      setTasks(await getTasks());
      setError("");
    } catch {
      setError("Error al conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  // Agrega tarea nueva o guarda los cambios si se está editando
  const guardar = async () => {
    if (!title) return;
    if (editingId) {
      await updateTask(editingId, title, false);
      setEditingId(null);
    } else {
      await addTask(title);
    }
    setTitle("");
    cargar();
  };

  // Cambia el estado completado de una tarea
  const toggle = async (task: Task) => {
    await updateTask(task.id, task.title, !task.completed, task.due_date ?? "");
    cargar();
  };

  return (
    <View style={styles.container}>

      {/* Título de la pantalla */}
      <Text style={styles.titulo}>Lista de Tareas</Text>

      {/* Campo para escribir una tarea */}
      <TextInput
        placeholder="Nueva tarea..."
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      {/* Botón agregar o guardar */}
      <TouchableOpacity style={styles.btnVerde} onPress={guardar}>
        <Text style={styles.btnTxt}>
          {editingId ? "Guardar cambios" : "Agregar tarea"}
        </Text>
      </TouchableOpacity>

      {/* Indicador de carga */}
      {loading && <ActivityIndicator size="large" color="#3498db" />}

      {/* Mensaje de error */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Lista de tareas */}
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggle={toggle}
            onView={(t: Task) => { setModalTask(t); setModalVisible(true); }}
            onEdit={(t: Task) => { setTitle(t.title); setEditingId(t.id); }}
            onDelete={async (id: number) => { await deleteTask(id); cargar(); }}
          />
        )}
      />

      {/* Modal para ver y editar tarea */}
      <TaskModal
        task={modalTask}
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSave={async (id, title, completed, due_date) => {
          await updateTask(id, title, completed, due_date);
          cargar();
        }}
      />

    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#2c3e50",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    backgroundColor: "#fff",
  },
  btnVerde: {
    backgroundColor: "#2ecc71",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },
  btnTxt: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", marginBottom: 10 },
});