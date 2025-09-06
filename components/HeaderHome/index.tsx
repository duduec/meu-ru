import React, { useEffect } from "react";
import { theme } from "@/theme";
import { StyleSheet, Image, Text, View } from "react-native";
import logo from "../../assets/images/meuru-branco.png";
import { usePathname } from "expo-router";

export interface HeaderHomeProps {
  money: number;
}

export default function HeaderHome({ money }: HeaderHomeProps) {
  const pathname = usePathname();

  useEffect(() => {
    console.log("Current pathname:", pathname); // Para depuração
  }, [pathname]);

  return (
    <View style={styles.HeaderHome}>
      <Image style={styles.Logo} source={logo} />
      {pathname !== "/Profile" && ( // Verifica se não está na página de perfil
        <View style={styles.containerMoneyHeader}>
          <Text style={styles.moneyHeader}>${money.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  HeaderHome: {
    flexDirection: "row", // Coloca logo e dinheiro em linha
    justifyContent: "space-between", // Espaço entre logo e valor
    alignItems: "center", // Alinha verticalmente ao centro
    marginTop: 10,
    marginBottom: 20, // Define margem inferior
  },
  containerMoneyHeader: {
    backgroundColor: theme.colors.darkBlue,
    paddingVertical: 7, // Define padding no eixo Y (superior e inferior)
    paddingHorizontal: 14, // Define padding no eixo X (direita e esquerda)
    borderRadius: 12,
  },
  moneyHeader: {
    color: theme.colors.white,
    fontSize: 24,
    fontFamily: theme.fontFamily.bold,
  },
  Logo: {
    width: 130, // Define uma largura fixa para a logo
    height: 46, // Define uma altura fixa
    resizeMode: "contain", // Garante que a imagem se ajuste sem cortar
  },
});
