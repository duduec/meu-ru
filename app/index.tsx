import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { theme } from "../theme";
import { useRouter } from "expo-router";
import React from "react";

export default function Welcome() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Seu RU na palma da sua mão</Text>
      <View>
        <Image
          resizeMode="contain"
          source={require("../assets/images/start-image.png")}
          style={styles.img}
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/Login")}
      >
        <Text style={styles.buttonText}>Comece Agora</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: theme.colors.background,
  },
  title: {
    marginTop: 64,
    fontFamily: theme.fontFamily.bold,
    color: theme.colors.white,
    fontSize: 38,
    width: 300,
  },
  img: {
    marginTop: 37,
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
    marginTop: 40,
    marginBottom: 40,
  },
  buttonText: {
    color: theme.colors.darkBlue,
    fontSize: 18,
    fontFamily: theme.fontFamily.bold,
  },
});
