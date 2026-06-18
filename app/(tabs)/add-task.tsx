import {
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Alert,
  View,
  Pressable,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { router } from "expo-router";

import { useTasks } from "../../context/TaskContext";
import { Task } from "../../data/task";

export default function AddTask() {
  const { addTask } = useTasks();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  const [priority, setPriority] = useState<
    "Baixa" | "Média" | "Alta"
  >("Média");

  const handleAddTask = () => {
    if (
      !title ||
      !date ||
      !category ||
      !description
    ) {
      Alert.alert(
        "Sucesso",
        "Tarefa adicionada com sucesso!"
      );
      setTitle("");
setDate("");
setCategory("");
setDescription("");

setPriority("Média");

router.replace("/(tabs)");
        return;
    }   


    const newTask: Task = {
      id: Date.now().toString(),

      title,
      date,
      category,
      description,

      completed: false,
      favorite: false,

      priority,
    };

    addTask(newTask);

    Alert.alert(
      "Sucesso",
      "Tarefa adicionada com sucesso!"
    );

    setTitle("");
    setDate("");
    setCategory("");
    setDescription("");

    setPriority("Média");

    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        ➕ Nova Tarefa
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Título"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Data (20/06/2026)"
        value={date}
        onChangeText={setDate}
      />

      <TextInput
        style={styles.input}
        placeholder="Categoria"
        value={category}
        onChangeText={setCategory}
      />

      <TextInput
        style={[
          styles.input,
          styles.textArea,
        ]}
        placeholder="Descrição"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>
        Prioridade
      </Text>

      <View style={styles.priorityContainer}>

        <Pressable
          style={[
            styles.priorityButton,

            priority === "Baixa" &&
              styles.low,
          ]}
          onPress={() =>
            setPriority("Baixa")
          }
        >
          <Text style={styles.priorityText}>
            🟢 Baixa
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.priorityButton,

            priority === "Média" &&
              styles.medium,
          ]}
          onPress={() =>
            setPriority("Média")
          }
        >
          <Text style={styles.priorityText}>
            🟡 Média
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.priorityButton,

            priority === "Alta" &&
              styles.high,
          ]}
          onPress={() =>
            setPriority("Alta")
          }
        >
          <Text style={styles.priorityText}>
            🔴 Alta
          </Text>
        </Pressable>

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleAddTask}
      >
        <Text style={styles.buttonText}>
          Adicionar Tarefa
        </Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#f80000",
    marginBottom: 25,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#FFF",

    borderRadius: 15,

    padding: 15,

    marginBottom: 15,

    elevation: 3,
  },

  textArea: {
    height: 120,

    textAlignVertical: "top",
  },

  label: {
    fontSize: 18,

    fontWeight: "bold",

    marginBottom: 12,
  },

  priorityContainer: {
    flexDirection: "row",

    justifyContent: "space-between",

    marginBottom: 25,
  },

  priorityButton: {

    width: "31%",

    padding: 14,

    borderRadius: 15,

    backgroundColor: "#E5E7EB",

    alignItems: "center",
  },

  low: {
    backgroundColor: "#22C55E",
  },

  medium: {
    backgroundColor: "#F59E0B",
  },

  high: {
    backgroundColor: "#EF4444",
  },

  priorityText: {
    color: "#fff",

    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#f80000",

    padding: 18,

    borderRadius: 15,

    alignItems: "center",
  },

  buttonText: {
    color: "#FFF",

    fontWeight: "bold",

    fontSize: 16,
  },

});