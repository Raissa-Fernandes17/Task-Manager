import { useState, useEffect } from "react";
import {
  View,
  Text,
 FlatList,
  StyleSheet,
  Image,
  Pressable,
  TextInput,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

import { useTasks } from "../../context/TaskContext";

export default function Home() {
  const { taskList, removeTask } = useTasks();

  const [search, setSearch] = useState("");

  useEffect(() => {
    Alert.alert(
      "Bem-vinda!",
      "Sesi Task Manager carregado com sucesso 🚀"
    );
  }, []);

  const filteredTasks = taskList.filter((task) =>
    task.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const completedCount = taskList.filter(
    (task) => task.completed
  ).length;

  const progress =
    taskList.length > 0
      ? (completedCount / taskList.length) * 100
      : 0;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Prova":
        return "#EF4444";

      case "Trabalho":
        return "#3B82F6";

      case "Atividade":
        return "#10B981";

      default:
        return "#6B7280";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Prova":
        return "📝";

      case "Trabalho":
        return "📚";

      case "Atividade":
        return "✅";

      default:
        return "📌";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "#EF4444";

      case "Média":
        return "#F59E0B";

      case "Baixa":
        return "#22C55E";

      default:
        return "#6B7280";
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case "Alta":
        return "🔴";

      case "Média":
        return "🟡";

      case "Baixa":
        return "🟢";

      default:
        return "⚪";
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>

        <View style={styles.logoBox}>
          <Image
            source={require("../../assets/images/logo 4.jpg")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>
          📚 Sesi Task Manager
        </Text>

        <Text style={styles.subtitle}>
          {completedCount} tarefa(s) concluída(s)
        </Text>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progress,
              {
                width: `${progress}%`,
              },
            ]}
          />
        </View>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="🔍 Buscar tarefa..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.card,
              item.completed &&
                styles.completedCard,
            ]}
            onPress={() =>
              router.push(
                `/details/${item.id}`
              )
            }
            onLongPress={() =>
              Alert.alert(
                "Excluir tarefa",
                `Deseja excluir "${item.title}"?`,
                [
                  {
                    text: "Cancelar",
                    style: "cancel",
                  },
                  {
                    text: "Excluir",
                    style: "destructive",
                    onPress: () =>
                      removeTask(item.id),
                  },
                ]
              )
            }
          >
            <Text
              style={[
                styles.taskTitle,
                item.completed &&
                  styles.completedText,
              ]}
            >
              {item.title}
            </Text>

            <Text style={styles.date}>
              📅 {item.date}
            </Text>

            <View
              style={[
                styles.category,
                {
                  backgroundColor:
                    getCategoryColor(
                      item.category
                    ),
                },
              ]}
            >
              <Text style={styles.badgeText}>
                {getCategoryIcon(
                  item.category
                )}{" "}
                {item.category}
              </Text>
            </View>

            <View
              style={[
                styles.priority,
                {
                  backgroundColor:
                    getPriorityColor(
                      item.priority
                    ),
                },
              ]}
            >
              <Text style={styles.badgeText}>
                {getPriorityIcon(
                  item.priority
                )}{" "}
                {item.priority}
              </Text>
            </View>

          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  logoBox: {
    width: "100%",
    height: 160,
    backgroundColor: "#fff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    marginBottom: 15,
  },

  logo: {
    width: "80%",
    height: "80%",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#f80000",
  },

  subtitle: {
    marginTop: 8,
    color: "#666",
  },

  progressBar: {
    width: "100%",
    height: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
    marginTop: 10,
  },

  progress: {
    height: "100%",
    backgroundColor: "#22C55E",
    borderRadius: 20,
  },

  searchContainer: {
    marginBottom: 20,
  },

  searchInput: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 15,
    elevation: 3,
  },

  card: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    elevation: 5,
  },

  completedCard: {
    backgroundColor: "#DCFCE7",
  },

  taskTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },

  completedText: {
    textDecorationLine: "line-through",
    color: "#166534",
  },

  date: {
    marginTop: 8,
    color: "#666",
  },

  category: {
    marginTop: 12,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  priority: {
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  badgeText: {
    color: "#fff",
    fontWeight: "bold",
  },

});