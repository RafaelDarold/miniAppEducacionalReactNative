import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
} from "react-native";

export default function Level5({ navigation }) {
  return (
    <View style={styles.container}>

      {/* Botão voltar */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>⬅ Voltar</Text>
      </TouchableOpacity>

      {/* Título */}
      <Text style={styles.title}>5 — Navegação</Text>

      {/* Descrição */}
      <Text style={styles.description}>
        Navegação é o mecanismo que permite alternar entre telas em um aplicativo.
        No React Native, utilizamos bibliotecas como o React Navigation para
        controlar o fluxo entre telas de forma organizada.
      </Text>

      {/* Card Interativo */}
      <View style={styles.card}>
        <Text style={styles.infoText}>
          Você navegou por todas as fases usando:
        </Text>

        <Text style={styles.listItem}>• Stack Navigator</Text>
        <Text style={styles.listItem}>• navigation.navigate()</Text>
        <Text style={styles.listItem}>• navigation.goBack()</Text>

        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => navigation.navigate("Start")}
        >
          <Text style={styles.buttonText}>Ir para o Início</Text>
        </TouchableOpacity>
      </View>

      {/* Código */}
      <Text style={styles.codeTitle}>Código usado acima:</Text>

      <View style={styles.codeBox}>
        <Text style={styles.code}>
{`// Navegar para outra tela
navigation.navigate("Level2");

// Voltar para a anterior
navigation.goBack();

// Estrutura Stack
<Stack.Screen name="Level1" component={Level1} />`}
        </Text>
      </View>

      {/* Conclusão */}
      <Text style={styles.footerText}>
        A navegação organiza a experiência do usuário e permite criar fluxos
        claros dentro do aplicativo. Com isso, você concluiu o caminho básico
        do React Native. Parabéns!
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f9fafb",
  },
  backButton: {
    color: "#2563eb",
    marginBottom: 12,
    fontSize: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: "#374151",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  infoText: {
    fontSize: 14,
    marginBottom: 8,
  },
  listItem: {
    fontSize: 14,
    marginLeft: 8,
    marginBottom: 4,
  },
  circleButton: {
    marginTop: 16,
    paddingVertical: 12,
    backgroundColor: "#22c55e",
    borderRadius: 24,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
  codeTitle: {
    fontWeight: "600",
    marginBottom: 8,
  },
  codeBox: {
    backgroundColor: "#111827",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  code: {
    color: "#e5e7eb",
    fontSize: 12,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  footerText: {
    fontSize: 13,
    color: "#374151",
  },
});
