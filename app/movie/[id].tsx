import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

const FILMES = [
  { id: "0", nome: "Interestelar" },
  { id: "1", nome: "A Origem" },
  { id: "2", nome: "Batman: O Cavaleiro das Trevas" },
  { id: "3", nome: "Clube da Luta" },
  { id: "4", nome: "O Poderoso Chefão" },
  { id: "5", nome: "Matrix" },
  { id: "6", nome: "Vingadores: Ultimato" },
  { id: "7", nome: "Parasita" },
  { id: "8", nome: "Gladiador" },
  { id: "9", nome: "O Senhor dos Anéis" },
];

export default function Movie() {
  const { id } = useLocalSearchParams();

  const filme = FILMES.find((f) => f.id === id);

  return (
    <View style={styles.container}>
      <MaterialIcons name="theaters" size={70} color="#E50914" />
      <Text style={styles.titulo}>Detalhes do Filme</Text>

      <Text style={styles.texto}>
        Exibindo detalhes do filme: {filme?.nome}
      </Text>

      <Pressable style={styles.botao} onPress={() => router.push("/")}>
        <Text style={styles.textoBotao}>Voltar à Home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
    padding: 20,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 25,
  },
  texto: {
    fontSize: 21,
    color: "#EAEAEA",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 32,
  },
  botao: {
    backgroundColor: "#E50914",
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    elevation: 5,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});
