import { MaterialIcons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Index() {
  function entrarComoUsuario() {
    router.push("/home?user=Fulano");
  }

  function filmeAleatorio() {
    const id = Math.floor(Math.random() * 10);

    router.push(`/movie/${id}`);
  }

  return (
    <View style={styles.container}>
      <MaterialIcons name="local-movies" size={70} color="#E50914" />
      <Text style={styles.titulo}>Clube de Cinema</Text>

      <Text style={styles.subtitulo}>Escolha uma opção para continuar</Text>

      <Link href="/home" asChild>
        <Pressable style={styles.botao}>
          <Text style={styles.textoBotao}>Entrar como Convidado</Text>
        </Pressable>
      </Link>

      <Pressable style={styles.botao} onPress={entrarComoUsuario}>
        <Text style={styles.textoBotao}>Entrar como Usuário Logado</Text>
      </Pressable>

      <Pressable style={styles.botao} onPress={filmeAleatorio}>
        <Text style={styles.textoBotao}>Ver um Filme Aleatório</Text>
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
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 16,
    color: "#BDBDBD",
    marginBottom: 40,
  },
  botao: {
    width: "100%",
    backgroundColor: "#E50914",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 18,
    alignItems: "center",
    elevation: 5,
  },
  textoBotao: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },
});
