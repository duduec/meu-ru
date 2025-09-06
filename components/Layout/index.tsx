// components/Layout.js
import React from "react";
import { View, StyleSheet } from "react-native";
import NavBar from "../NavBar";
import { ReactNode } from "react";
import { theme } from "@/theme";
import HeaderHome from "../HeaderHome";

import { useUser } from "@/context/useUser";

const Layout = ({ children }: { children: ReactNode }) => {
  const { user } = useUser();
  return (
    <View style={styles.container}>
      <HeaderHome money={Number(user?.balance) || 0} />
      {children}
      <NavBar />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.background,
    flex: 1,
    justifyContent: "space-between",
    padding: 20,
  },
});

export default Layout;
