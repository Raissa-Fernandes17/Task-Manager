import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ScrollView,
} from "react-native";

import { useLocalSearchParams } from "expo-router";
import { useTasks } from "../../context/TaskContext";

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();

  const { taskList, setTaskList } = useTasks();

  const task = taskList.find(
    (item) => item.id === String(id)
  );

  if (!task) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>
          Tarefa não encontrada 😢
        </Text>
      </View>
    );
  }

  const concluirTarefa = () => {
    const novasTarefas = taskList.map(
      (item) =>
        item.id === String(id)
          ? {
              ...item,
              completed: true,
            }
          : item
    );

    setTaskList(novasTarefas);

    Alert.alert(
      "Sucesso 🎉",
      "Tarefa marcada como concluída!"
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        padding: 20,
      }}
    >
      <View style={styles.card}>
        <Text style={styles.icon}>
          {task.completed ? "✅" : "📚"}
        </Text>

        <Text style={styles.title}>
          {task.title}
        </Text>

        <View
          style={[
            styles.badge,
            task.category === "Prova"
              ? styles.prova
              : task.category === "Trabalho"
              ? styles.trabalho
              : styles.atividade,
          ]}
        >
          <Text style={styles.badgeText}>
            {task.category}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            📅 Data
          </Text>

          <Text style={styles.value}>
            {task.date}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            📝 Categoria
          </Text>

          <Text style={styles.value}>
            {task.category}
          </Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>
            📖 Descrição
          </Text>

          <Text style={styles.description}>
            {task.description}
          </Text>
        </View>

        {!task.completed ? (
          <Pressable
            style={styles.button}
            onPress={concluirTarefa}
          >
            <Text style={styles.buttonText}>
              ✓ Marcar como concluída
            </Text>
          </Pressable>
        ) : (
          <View style={styles.completedButton}>
            <Text style={styles.buttonText}>
              ✅ Tarefa Concluída
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 25,
    padding: 25,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 5,
    },

    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },

  icon: {
    fontSize: 60,
    textAlign: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    textAlign: "center",
    marginBottom: 15,
  },

  badge: {
    alignSelf: "center",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 30,
    marginBottom: 25,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "bold",
  },

  prova: {
    backgroundColor: "#EF4444",
  },

  trabalho: {
    backgroundColor: "#3B82F6",
  },

  atividade: {
    backgroundColor: "#10B981",
  },

  infoBox: {
    backgroundColor: "#F9FAFB",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
  },

  label: {
    fontSize: 14,
    color: "#6B7280",
  },

  value: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginTop: 5,
  },

  description: {
    marginTop: 5,
    fontSize: 16,
    color: "#374151",
    lineHeight: 24,
  },

  button: {
    backgroundColor: "#22C55E",
    marginTop: 20,
    padding: 16,
    borderRadius: 15,
  },

  completedButton: {
    backgroundColor: "#16A34A",
    marginTop: 20,
    padding: 16,
    borderRadius: 15,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 16,
  },

  error: {
    fontSize: 20,
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 50,
  },
});