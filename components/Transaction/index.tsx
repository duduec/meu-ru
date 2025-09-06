import React from "react";
import { View, Text, StyleSheet } from "react-native";

import IconCreditIn from "@/icons/IconCreditIn";
import IconCreditOut from "@/icons/IconCreditOut";
import { theme } from "@/theme";

interface TransactionProps {
  type: "in" | "out";
  value: string;
  date: string; // permanece como string, pois vem da API
}

export function Transaction({ type, value, date }: TransactionProps) {
  const parsedDate = new Date(date); // converte a string para um objeto Date

  const formattedDate = parsedDate.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });

  // Formata horas e minutos com zero à esquerda
  const hours = String(parsedDate.getHours()).padStart(2, "0");
  const minutes = String(parsedDate.getMinutes()).padStart(2, "0");

  return (
    <View style={styles.transaction}>
      <View style={styles.iconTransaction}>
        {type === "in" ? <IconCreditIn /> : <IconCreditOut />}
      </View>
      <View style={styles.textTransactionContainer}>
        <Text style={styles.transactionParaghrap}>
          {type === "in" ? "Depósito" : "Débito"} - {hours}:{minutes}
        </Text>
        <Text style={styles.smallTextTransaction}>{formattedDate}</Text>
      </View>
      {type === "in" ? (
        <Text style={styles.moneyTransactionIn}>+ $ {value}</Text>
      ) : (
        <Text style={styles.moneyTransactionOut}>- $ {value}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  transaction: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 21,
  },
  iconTransaction: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    backgroundColor: theme.colors.background,
    width: 40,
    height: 40,
  },
  textTransactionContainer: {
    marginLeft: 10,
  },
  transactionParaghrap: {
    fontSize: 14,
    color: theme.colors.white,
  },
  smallTextTransaction: {
    fontSize: 10,
    color: theme.colors.white,
  },
  moneyTransactionIn: {
    fontSize: 18,
    marginLeft: "auto",
    color: "#52BA52",
  },
  moneyTransactionOut: {
    fontSize: 18,
    marginLeft: "auto",
    color: "#EA3939",
  },
});
