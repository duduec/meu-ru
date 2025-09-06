import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import Layout from "@/components/Layout";
import Methods from "@/components/Methods";
import { theme } from "@/theme/index";
import { router } from "expo-router";

export default function DepositFifty() {
  return (
    <Layout>
      <View style={styles.container}>
        <Text style={styles.title}>Você selecionou a opção Customizada, digite o valor desejado</Text>
        <TextInput
          style={styles.input}
          placeholder="Insira o valor"
          keyboardType="numeric"
        />
        <Methods></Methods>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/")}
        >
          <Text style={styles.buttonText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#03030E",
  },
  title: {
    color: "#fff",
    fontSize: 32,
    textAlign: "center",
    marginBottom: 60,
  },
  simpleText: {
    color: "#fff",
    fontSize: 16,
    marginBottom: 50,
  },
  button: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 285,
    height: 66,
    paddingLeft: 64,
    paddingRight: 64,
    paddingTop: 18,
    paddingBottom: 18,
    borderRadius: 30,
    backgroundColor:
      " linear-gradient(79.77000000000001deg, rgba(243,243,243,1) 100%) ",
    marginTop: 80,
    marginBottom: 40,
  },
  buttonText: {
    color: theme.colors.darkBlue,
    fontSize: 18,
    fontFamily: theme.fontFamily.bold,
  },
  input: {
    width: 285,
    height: 30,
    paddingLeft: 64,
    paddingRight: 64,
    paddingTop: 18,
    paddingBottom: 18,
    borderRadius: 12,
    backgroundColor: "#14142D",
    color: "#fff",
    marginBottom: 40,
    fontSize: 16,
    fontFamily: theme.fontFamily.bold,
    textAlign: "center",
  }
});
