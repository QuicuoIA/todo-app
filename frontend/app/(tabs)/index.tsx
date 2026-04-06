import { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, StyleSheet } from "react-native";
import TaskItem from "../../components/TaskItem";
import { Task, getTasks, addTask, updateTask, deleteTask } from "../../services/taskService";

export default function Home() {

  const [tasks, setTasks] = useState<Task[]>([]); // lista de tareas
  const [title, setTitle] = useState(""); // texto del input
  const [editingId, setEditingId] = useState<number | null>(null); // id de tarea en edición
  const [loading, setLoading] = useState(false); // estado de carga
  const [error, setError] = useState(""); // mensaje de error

  // Se ejecuta al cargar la pantalla
  useEffect(() => { cargar(); }, []);

  // Obtiene las tareas del servidor
  const cargar = async () => {
    try {
      setLoading(true);
      setTasks(await getTasks());
    } catch {
      setError("Error al conectar");
    } finally {
      setLoading(false);
    }
  };

  // Agrega o edita una tarea
  const guardar = async () => {
    if (!title) return;
    editingId ? await updateTask(editingId, title, false) : await addTask(title);
    setTitle("");
    setEditingId(null);
    cargar();
  };

  // Completa o descompleta una tarea
  const toggle = async (task: Task) => {
    await updateTask(task.id, task.title, !task.completed);
    cargar();
  };

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Lista de Tareas</Text>

      {/* Campo de texto */}
      <TextInput placeholder="Nueva tarea..." value={title} onChangeText={setTitle} style={styles.input} />

      {/* Botón agregar o guardar */}
      <TouchableOpacity style={styles.btnVerde} onPress={guardar}>
        <Text style={styles.btnTxt}>{editingId ? "Guardar" : "Agregar"}</Text>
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
            onEdit={(t) => { setTitle(t.title); setEditingId(t.id); }}
            onDelete={async (id) => { await deleteTask(id); cargar(); }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  titulo: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 10, marginBottom: 8, backgroundColor: "#fff" },
  btnVerde: { backgroundColor: "#2ecc71", padding: 12, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  btnTxt: { color: "#fff", fontWeight: "bold" },
  error: { color: "red", marginBottom: 10 },
});