import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
} from "react-native";

export default function About() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={require("../../assets/images/foto.png")}
        style={styles.avatar}
      />

      <Text style={styles.name}>
        Raissa Fernandes
      </Text>

      <Text style={styles.username}>
        @raissa.dev
      </Text>

      <Text style={styles.bio}>
        Estudante de Desenvolvimento de Sistemas 💻
        {"\n"}
        Apaixonada por tecnologia, programação e criação
        de aplicativos.
      </Text>

      <View style={styles.badges}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            🎓 Estudante
          </Text>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            💻 Dev
          </Text>
        </View>
      </View>

      {/* ESTATÍSTICAS */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.number}>15</Text>
          <Text style={styles.label}>Tarefas</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.number}>8</Text>
          <Text style={styles.label}>Projetos</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.number}>3</Text>
          <Text style={styles.label}>Cursos</Text>
        </View>
      </View>


      {/* INFORMAÇÕES */}
      <Text style={styles.sectionTitle}>
        Informações
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          📧 Email
        </Text>

        <Text style={styles.infoText}>
          raissa@email.com
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          🏫 Escola
        </Text>

        <Text style={styles.infoText}>
          SESI / SENAI
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          📚 Curso
        </Text>

        <Text style={styles.infoText}>
          Desenvolvimento de Sistemas
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          🚀 Projeto
        </Text>

        <Text style={styles.infoText}>
          Sesi Task Manager
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },

  content: {
    padding: 20,
    paddingBottom: 50,
  },

  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: "center",
    marginTop: 20,
    marginBottom: 15,
    borderWidth: 4,
    borderColor: "#f80000",

    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#1F2937",
  },

  username: {
    textAlign: "center",
    color: "#f80000",
    fontWeight: "600",
    marginTop: 5,
    fontSize: 16,
  },

  bio: {
    textAlign: "center",
    color: "#6B7280",
    marginTop: 15,
    lineHeight: 24,
    fontSize: 15,
  },

  badges: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
    marginTop: 20,
  },

  badge: {
    backgroundColor: "#fca7a7",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },

  badgeText: {
    color: "#f80000",
    fontWeight: "600",
  },

  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
  },

  statCard: {
    backgroundColor: "#FFF",
    width: "30%",
    padding: 20,
    borderRadius: 20,
    alignItems: "center",

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  number: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#f80000",
  },

  label: {
    color: "#6B7280",
    marginTop: 5,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 35,
    marginBottom: 15,
    color: "#1F2937",
  },

  infoCard: {
    backgroundColor: "#FFF",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  infoTitle: {
    fontWeight: "bold",
    color: "#1F2937",
    fontSize: 16,
  },

  infoText: {
    color: "#6B7280",
    marginTop: 5,
  },
});