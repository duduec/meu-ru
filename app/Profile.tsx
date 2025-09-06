import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert,
} from "react-native";
import Layout from "@/components/Layout";
import { theme } from "@/theme";

import { IconEdit } from "@/icons/iconEdit";

import logo from "../assets/images/bill-gates.jpg";

import ModalProfile from "@/components/ModalProfile";
import { Transaction } from "@/components/Transaction";
import { useUser } from "@/context/useUser";

export default function Profile() {
  const { user, updateUser, logout, getUpdatedUser } = useUser();
  const { balance } = user || {};

  const [visible, setVisible] = useState(false);

  const handleSave = async (name: string, email: string, password: string) => {
    try {
      if (!name || !email || !password) {
        return Alert.alert("Para editar o perfil, preencha todos os campos");
      }

      await fetch(`http://10.1.110.55:3333/login/${user?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name || user?.name,
          email: email || user?.email,
          password: password,
        }),
      });

      if (user) {
        updateUser({
          ...user,
          name,
          email,
        });
        console.log("Perfil salvo com sucesso!", name, email);
        setVisible(false);
      }
    } catch (error) {
      console.error("Erro ao salvar perfil:", error);
    }
  };

  useEffect(() => {
    getUpdatedUser();
  }, []);

  useEffect(() => {
    // Intervalo para buscar saldo a cada 5 segundos
    const interval = setInterval(getUpdatedUser, 5000);

    // Buscar saldo inicial
    getUpdatedUser();

    // Limpar intervalo ao desmontar o componente
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout>
      <View style={styles.container}>
        <View style={styles.cardProfile}>
          <View style={styles.photoCard}>
            <Image style={styles.photo} source={logo} />
          </View>
          <View>
            <Text style={styles.textName}>{user?.name}</Text>
            <Text style={styles.textCurrency}>
              {Number(balance).toFixed(2)}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.containerIconEdit}
            onPress={() => setVisible(true)}
          >
            <IconEdit />
          </TouchableOpacity>
        </View>
        <View style={styles.transactionsContainer}>
          <Text style={styles.titleTransaction}>Transações</Text>
          <ScrollView
            contentContainerStyle={{ paddingBottom: 10 }}
            showsVerticalScrollIndicator={false}
          >
            {user?.transactions
              .slice() // Cria uma cópia para evitar mutações no estado original
              .sort(
                (a, b) =>
                  new Date(b.dateTime).getTime() -
                  new Date(a.dateTime).getTime(),
              ) // Ordena da mais recente para a mais antiga
              .map(transaction => (
                <Transaction
                  key={transaction.id}
                  date={transaction.dateTime}
                  type={
                    transaction.transactionType === "DEPOSIT" ? "in" : "out"
                  }
                  value={transaction.value.toString()}
                />
              ))}
          </ScrollView>
        </View>
      </View>

      {user ? (
        <ModalProfile
          visible={visible}
          initialName={user.name}
          initialEmail={user.email}
          initialEnrollment={"" + user.registration}
          initialPassword={""}
          onSave={handleSave}
          onClose={() => setVisible(false)}
          logout={logout}
        />
      ) : null}
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  cardProfile: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    backgroundColor: theme.colors.darkBlue,
    height: 127,
    padding: 16,
    borderRadius: 12,
  },
  photoCard: {
    width: 95,
    height: 95,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    overflow: "hidden",
  },
  photo: {
    width: 95,
    height: 95,
  },
  textName: {
    color: theme.colors.white,
    fontSize: 24,
    fontWeight: "regular",
  },
  textCurrency: {
    color: theme.colors.white,
    fontSize: 24,
    fontWeight: "bold",
  },
  containerIconEdit: {
    marginLeft: "auto",
    marginRight: 52,
  },

  transactionsContainer: {
    flex: 1,
    backgroundColor: theme.colors.darkBlue,
    color: theme.colors.white,
    borderRadius: 12,
    marginVertical: 22,
    padding: 22,
  },
  titleTransaction: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});
