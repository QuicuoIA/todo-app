import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import TaskItem from "../../components/TaskItem"; 
import TaskModal from "../../components/TaskModal";
import { Task, addTask, deleteTask, getTasks, updateTask } from '@/services/taskService'; 

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [modalTask, setModalTask] = useState<Task | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState<'view' | 'edit'>('view');

  useEffect(() => { cargar(); }, []);

  const cargar = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.log("Error de conexión");
    } finally {
      setLoading(false);
    }
  };

  const guardarNueva = async () => {
    if (!title.trim()) return;
    await addTask(title);
    setTitle("");
    cargar();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Todo app</Text>
      <View style={styles.inputContainer}>
        <TextInput placeholder="Nueva tarea..." value={title} onChangeText={setTitle} style={styles.input} />
        <TouchableOpacity style={styles.btnAgregar} onPress={guardarNueva}>
          <Text style={styles.btnTxt}>+ Agregar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onView={(t) => { setModalTask(t); setModalMode('view'); setModalVisible(true); }}
            onEdit={(t) => { setModalTask(t); setModalMode('edit'); setModalVisible(true); }}
            onDelete={async (id) => { await deleteTask(id); cargar(); }}
          />
        )}
      />

      <TaskModal
        task={modalTask}
        visible={modalVisible}
        mode={modalMode}
        onClose={() => setModalVisible(false)}
        onSave={async (id, newTitle, description) => {
          try {
            // Si aquí te sigue saliendo el error, usa: await (updateTask as any)(id, newTitle, description);
            await updateTask(id, newTitle, description);
            setModalVisible(false);
            cargar();
          } catch (e) {
            Alert.alert("Error", "No se pudo actualizar");
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 25, backgroundColor: "#f8f9fa", paddingTop: 60 },
  titulo: { fontSize: 32, fontWeight: "bold", color: "#4a4e69", marginBottom: 25 },
  inputContainer: { flexDirection: 'row', marginBottom: 25 },
  input: { flex: 1, height: 50, borderWidth: 1, borderColor: "#ddd", borderRadius: 12, paddingHorizontal: 15, backgroundColor: "#fff" },
  btnAgregar: { backgroundColor: "#52796f", height: 50, paddingHorizontal: 20, borderRadius: 12, marginLeft: 10, justifyContent: 'center' },
  btnTxt: { color: "#fff", fontWeight: "bold" }
});