import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useTasks } from "../../context/TaskContext";

export default function Stats() {
  const { taskList } = useTasks();

  const total = taskList.length;

  const completed = taskList.filter(
    (task) => task.completed
  ).length;

  const favorites = taskList.filter(
    (task) => task.favorite
  ).length;

  const pending = total - completed;

  const percent =
    total > 0
      ? Math.round(
          (completed / total) * 100
        )
      : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >
        <Text style={styles.title}>
          📊 Estatísticas
        </Text>

        <View style={styles.mainCard}>
          <Text style={styles.percent}>
            {percent}%
          </Text>

          <Text style={styles.text}>
            concluído
          </Text>

          <View style={styles.bar}>
            <View
              style={[
                styles.progress,
                {
                  width: `${percent}%`,
                },
              ]}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.card}>
            <Text style={styles.icon}>
              📋
            </Text>

            <Text>Total</Text>

            <Text style={styles.number}>
              {total}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.icon}>
              ✅
            </Text>

            <Text>Concluídas</Text>

            <Text style={styles.number}>
              {completed}
            </Text>
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.card}>
            <Text style={styles.icon}>
              ❤️
            </Text>

            <Text>Favoritas</Text>

            <Text style={styles.number}>
              {favorites}
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.icon}>
              ⏳
            </Text>

            <Text>Pendentes</Text>

            <Text style={styles.number}>
              {pending}
            </Text>
          </View>
        </View>

        <View style={styles.messageCard}>
          <Text style={styles.trophy}>
            🏆
          </Text>

          <Text style={styles.message}>
            Continue assim!
          </Text>

          <Text style={styles.sub}>
            Você está indo muito bem.
          </Text>
        </View>
      </ScrollView>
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
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#f80000",
    marginBottom: 25,
  },

  mainCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 25,
    alignItems: "center",
    elevation: 5,
    marginBottom: 20,
  },

  percent: {
    fontSize: 45,
    fontWeight: "bold",
    color: "#22C55E",
  },

  text: {
    fontSize: 18,
    color: "#666",
  },

  bar: {
    width: "100%",
    height: 14,
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
    marginTop: 20,
  },

  progress: {
    height: "100%",
    backgroundColor: "#22C55E",
    borderRadius: 20,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 20,
    borderRadius: 22,
    alignItems: "center",
    elevation: 4,
  },

  icon: {
    fontSize: 35,
  },

  number: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 8,
  },

  messageCard: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 25,
    alignItems: "center",
    marginTop: 10,
    elevation: 4,
  },

  trophy: {
    fontSize: 50,
  },

  message: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },

  sub: {
    color: "#666",
    marginTop: 5,
  },
});