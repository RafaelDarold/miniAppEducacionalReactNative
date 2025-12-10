import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useState, useEffect } from "react";

export default function Level3({ navigation }) {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("Nenhuma ação ainda");

  useEffect(() => {
    if (count > 0) {
      setMessage(`Você clicou ${count} vez(es)`);
    }
  }, [count]);

  return (
    <View style={styles.container}>
      {/* Botão voltar */}
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.backButton}>⬅ Voltar</Text>
      </TouchableOpacity>

      {/* Título */}
      <Text style={styles.title}>3 — Hooks</Text>

      {/* Descrição */}
      <Text style={styles.description}>
        Hooks são funções especiais do React que permitem usar recursos como
        estado e ciclo de vida dentro de componentes funcionais.
      </Text>

      {/* Card interativo */}
      <View style={styles.card}>
        <Text style={styles.counterText}>Cliques: {count}</Text>
        <Text style={styles.message}>{message}</Text>

        <TouchableOpacity
          style={styles.circleButton}
          onPress={() => setCount(count + 1)}
        >
          <Text style={styles.plus}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Código */}
      <Text style={styles.codeTitle}>Código usado acima:</Text>

      <View style={styles.codeBox}>
        <Text style={styles.code}>
{`const [count, setCount] = useState(0);

useEffect(() => {
  console.log("O valor de count mudou:", count);
}, [count]);`}
        </Text>
      </View>

      {/* Explicação */}
      <Text style={styles.footerText}>
        O useState cria um estado interno. Já o useEffect é executado sempre que
        o valor de "count" muda, permitindo reagir a alterações no componente.
      </Text>

      {/* Botão próximo */}
      <TouchableOpacity
        style={styles.nextButton}
        onPress={() => navigation.navigate("Level4")}
      >
        <Text style={styles.nextButtonText}>
          Concluir Nível 3 e Ir para o 4
        </Text>
      </TouchableOpacity>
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
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  counterText: {
    fontSize: 16,
    marginBottom: 4,
  },
  message: {
    fontSize: 13,
    color: "#047857",
    marginBottom: 12,
  },
  circleButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#22c55e",
    alignItems: "center",
    justifyContent: "center",
  },
  plus: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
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
    fontFamily: "monospace",
  },
  footerText: {
    fontSize: 13,
    color: "#374151",
    marginBottom: 20,
  },
  nextButton: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
  },
  nextButtonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },
});
