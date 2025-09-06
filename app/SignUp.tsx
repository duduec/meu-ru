import { theme } from "@/theme";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Image,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    registration: Number(),
    password: "",
  });
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleInputChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleRegister = async () => {
    if (formData.password !== confirmPassword) {
      Alert.alert("Erro", "As senhas não coincidem.");
      return;
    }

    try {
      const response = await fetch(`http://10.1.110.55:3333/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          registration: formData.registration,
        }),
      });

      console.log("Status da resposta:", response.status);

      if (response.ok) {
        Alert.alert("Sucesso", "Conta criada com sucesso!", [{ text: "OK" }]);
        router.push("/Login");
      } else {
        const errorData = await response.json();
        Alert.alert("Erro", errorData.message || "Erro ao criar conta.");
      }
    } catch (error) {
      Alert.alert("Erro", "Erro de conexão com a API.");
    }
  };

  return (
    <View style={styles.signin}>
      <View style={styles.SigninCard}>
        <Image
          style={styles.MeuruBrancoSemFundo1}
          source={{
            uri: "https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/hv5o84qcw5i-I250%3A284%3B250%3A274?alt=media&token=947eaab7-43a1-4d4e-9155-b928282346ae",
          }}
        />
        <Text style={styles.BemVindo}>Bem vindo</Text>
        <TextInput
          placeholder="Nome Completo"
          style={styles.Group353}
          placeholderTextColor={"rgba(129,129,129,1)"}
          value={formData.name}
          onChangeText={value => handleInputChange("name", value)}
        />
        <TextInput
          placeholder="Email"
          style={styles.Group353}
          placeholderTextColor={"rgba(129,129,129,1)"}
          value={formData.email}
          onChangeText={value => handleInputChange("email", value)}
        />
        <TextInput
          placeholder="Número de matrícula"
          style={styles.Group353}
          placeholderTextColor={"rgba(129,129,129,1)"}
          value={formData.registration}
          keyboardType="numeric"
          onChangeText={value => handleInputChange("registration", value)}
        />
        <TextInput
          placeholder="Senha"
          style={styles.Group294}
          placeholderTextColor={"rgba(129,129,129,1)"}
          secureTextEntry
          value={formData.password}
          onChangeText={value => handleInputChange("password", value)}
        />
        <TextInput
          placeholder="Confirmar Senha"
          style={styles.Group294}
          placeholderTextColor={"rgba(129,129,129,1)"}
          secureTextEntry
          value={confirmPassword}
          onChangeText={setConfirmPassword}
        />
        <TouchableOpacity style={styles.Button} onPress={handleRegister}>
          <Text style={styles.ButtonText}>Criar Conta</Text>
        </TouchableOpacity>
        <View style={styles.Group245}>
          <Text style={styles.NOTemUmaConta}>Já tem uma conta? </Text>
          <TouchableOpacity
            style={styles.Login}
            onPress={() => router.push("/Login")}
          >
            <Text style={styles.Login}>Fazer login </Text>
          </TouchableOpacity>
        </View>
      </View>
      <Image
        style={styles.NotesBoyEatingWatermelon1}
        source={{
          uri: "https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/hv5o84qcw5i-206%3A307?alt=media&token=ad51a393-5900-4859-bbdf-3573b3fa2daf",
        }}
      />
      <Image
        style={styles.Notes541}
        source={{
          uri: "https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/hv5o84qcw5i-206%3A309?alt=media&token=fc971203-2874-4c2f-a837-1f83dc65c2c5",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  signin: {
    flex: 1,
    position: "relative",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    backgroundColor: theme.colors.background,
  },
  SigninCard: {
    top: 80,
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    width: 350,
    height: 595,
    paddingLeft: 36,
    paddingRight: 36,
    paddingTop: 31,
    paddingBottom: 48,
    borderRadius: 16,
    backgroundColor: "rgba(8,11,26,1)",
  },
  MeuruBrancoSemFundo1: {
    width: 130,
    height: 46.54,
    marginBottom: 10,
  },
  BemVindo: {
    color: theme.colors.white,
    fontSize: 34,
    fontFamily: theme.fontFamily.bold,
    textAlign: "center",
    marginBottom: 33,
  },
  Group353: {
    width: "100%",
    height: 48,
    paddingLeft: 16,
    paddingTop: 16,
    paddingBottom: 16,
    borderRadius: 8,
    backgroundColor: "rgba(3,3,14,1)",
    marginBottom: 12,
    fontSize: 14,
    fontFamily: theme.fontFamily.regular,
    color: theme.colors.white,
  },
  Group294: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    paddingLeft: 16,
    paddingRight: 21,
    paddingTop: 12,
    paddingBottom: 12,
    borderRadius: 8,
    backgroundColor: "rgba(3,3,14,1)",
    marginBottom: 12,
    fontSize: 14,
    fontFamily: theme.fontFamily.regular,
    color: theme.colors.white,
  },
  Eye: {
    width: 24,
    height: "100%",
  },
  Button: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    width: 250,
    height: 56,
    paddingLeft: 64,
    paddingRight: 64,
    paddingTop: 18,
    paddingBottom: 18,
    borderRadius: 8,
    backgroundColor: " linear-gradient(80.09deg, rgba(243,243,243,1) 100%) ",
    marginBottom: 25,
    marginTop: 10,
  },
  ButtonText: {
    color: theme.colors.background,
    fontSize: 18,
    fontFamily: theme.fontFamily.bold,
  },
  Group245: {
    display: "flex",
    flexDirection: "row",
    width: "100%",
    justifyContent: "center",
    gap: 5,
  },
  NOTemUmaConta: {
    color: "rgba(255,255,255,1)",
    fontSize: 14,
    fontFamily: theme.fontFamily.regular,
  },
  Login: {
    color: theme.colors.yellow,
    fontSize: 14,
    fontFamily: theme.fontFamily.bold,
  },
  NotesBoyEatingWatermelon1: {
    position: "absolute",
    top: 35,
    left: 257,
    width: 150,
    height: 165.94,
  },
  Notes541: {
    position: "absolute",
    top: 755,
    left: 17,
    width: 100,
    height: 124.29,
  },
});
