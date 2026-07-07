import { MaterialIcons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Home() {
  const { user } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <MaterialIcons name="movie" size={70} color="#E50914" />
      <Text style={styles.titulo}>Home</Text>

      {user ? (
        <Text style={styles.texto}>
          Bem-vindo, {user}! Hoje tem promoção para sócios! Ingresso R$10,00.
        </Text>
      ) : (
        <Text style={styles.texto}>
          Bem-vindo ao Clube de Cinema! Ingresso R$20,00.
        </Text>
      )}

      <Pressable style={styles.botao} onPress={() => router.back()}>
        <Text style={styles.textoBotao}>Voltar</Text>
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
    fontSize: 32,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 25,
  },
  texto: {
    fontSize: 20,
    color: "#EAEAEA",
    textAlign: "center",
    marginBottom: 40,
    lineHeight: 30,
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
