import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
} from "react-native";
import {
  useFonts,
  Montserrat_400Regular,
  Montserrat_700Bold,
} from "@expo-google-fonts/montserrat";

import IconCreditCard from "../assets/images/credit-card.png";
import IconDebitCard from "../assets/images/debit-card.png";
import IconPix from "../assets/images/pix.png";
import ChevronLeft from "../assets/images/chevron-right.png";
import chevronIcon from "../assets/images/arrow.png";
import addIcon from "../assets/images/add.png";
import Layout from "@/components/Layout";

import { useUser } from "@/context/useUser";

export default function Deposit() {
  const { user, getUpdatedUser } = useUser();
  const [selectedValue, setSelectedValue] = useState("");
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState<
    "credit" | "debit" | "pix" | null
  >(null);

  // const [fontsLoaded] = useFonts({
  //   Montserrat_400Regular,
  //   Montserrat_700Bold,
  // });

  // if (!fontsLoaded) {
  //   return null;
  // }

  useEffect(() => {
    // Intervalo para buscar saldo a cada 5 segundos
    const interval = setInterval(getUpdatedUser, 5000);

    // Buscar saldo inicial
    getUpdatedUser();

    // Limpar intervalo ao desmontar o componente
    return () => clearInterval(interval);
  }, []);

  async function fetchAddBalance(
    selectedValue: string,
    userId: number,
    selectedOption: "credit" | "debit" | "pix",
  ) {
    try {
      const valueFormated = parseInt(selectedValue.replace("$", ""));

      const response = await fetch(
        "http://10.1.110.55:3333/transaction/add-balance",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userId: userId,
            amount: valueFormated,
            paymentMethod: selectedOption,
          }),
        },
      );
      console.log("response", response);

      if (!response.ok) {
        throw new Error("Falha ao adicionar saldo");
      }

      const result = await response.json();
      console.log("Saldo adicionado com sucesso:", result);
      getUpdatedUser();
    } catch (error) {
      console.error("Erro ao adicionar saldo:", error);
    }
  }

  const cardsData = [
    {
      value: "$ 2,00",
      message: "Disponibiliza 1 entrada no RU",
      image: chevronIcon,
    },
    {
      value: "$ 4,00",
      message: "Disponibiliza 2 entradas no RU",
      image: chevronIcon,
    },
    {
      value: "$ 10,00",
      message: "Disponibiliza 5 entradas no RU",
      image: chevronIcon,
    },
    {
      value: "$ 20,00",
      message: "Disponibiliza 11 entradas no RU",
      image: chevronIcon,
    },
    {
      value: "$ 50,00",
      message: "Disponibiliza 28 entradas no RU",
      image: chevronIcon,
    },
    {
      value: "OUTRO",
      message: "Valor customizável",
      image: addIcon,
      isCustom: true,
    },
  ];

  const handleCardPress = (value: string) => {
    setSelectedValue(value);
    setPaymentModalVisible(true);
  };

  const handleContinue = async () => {
    if (user?.id && selectedValue && selectedOption) {
      try {
        await fetchAddBalance(selectedValue, user?.id, selectedOption);
        setPaymentModalVisible(false); // Fecha o modal após o pagamento
      } catch (error) {
        console.error("Erro ao adicionar saldo:", error);
      }
    } else {
      console.warn("Dados incompletos para o pagamento.");
    }
  };

  return (
    <Layout>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.cardContainer}>
          {cardsData.map((card, index) => (
            <TouchableOpacity
              key={index}
              style={styles.card}
              onPress={() => handleCardPress(card.value)}
            >
              <Text style={styles.value}>{card.value}</Text>
              <Text style={styles.message}>{card.message}</Text>
              <TouchableOpacity style={styles.button}>
                <Image source={card.image} style={styles.icon} />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <Modal
          animationType="slide"
          transparent={true}
          visible={paymentModalVisible}
          onRequestClose={() => setPaymentModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <TouchableOpacity onPress={() => setPaymentModalVisible(false)}>
                <Image source={ChevronLeft} style={styles.chevronIcon} />
              </TouchableOpacity>
              <Text style={styles.selectionText}>
                Você selecionou o depósito de{" "}
                <Text style={styles.highlightedText}>{selectedValue}</Text>
              </Text>
            </View>
            <Text style={styles.subtext}>
              Selecione a forma de pagamento para prosseguir:
            </Text>
            <View style={styles.paymentOptions}>
              <TouchableOpacity
                style={styles.option}
                onPress={() => setSelectedOption("credit")}
              >
                <View
                  style={
                    selectedOption === "credit"
                      ? styles.selectedCircle
                      : styles.circle
                  }
                />
                <Image source={IconCreditCard} style={styles.iconPay} />
                <Text style={styles.optionText}>Cartão de Crédito</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.option}
                onPress={() => setSelectedOption("debit")}
              >
                <View
                  style={
                    selectedOption === "debit"
                      ? styles.selectedCircle
                      : styles.circle
                  }
                />
                <Image source={IconDebitCard} style={styles.iconPay} />
                <Text style={styles.optionText}>Cartão de Débito</Text>
              </TouchableOpacity>

              <View style={styles.divider} />

              <TouchableOpacity
                style={styles.option}
                onPress={() => setSelectedOption("pix")}
              >
                <View
                  style={
                    selectedOption === "pix"
                      ? styles.selectedCircle
                      : styles.circle
                  }
                />
                <Image source={IconPix} style={styles.iconPay} />
                <Text style={styles.optionText}>Pix</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueButtonText}>Continuar</Text>
            </TouchableOpacity>
          </View>
        </Modal>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#03030E",
  },
  cardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  card: {
    backgroundColor: "#14142D",
    borderRadius: 15,
    padding: 20,
    margin: 10,
    width: "44%",
    alignItems: "center",
  },
  value: {
    fontSize: 24,
    color: "#fff",
  },
  message: {
    fontSize: 16,
    color: "#fff",
    marginVertical: 10,
  },
  button: {
    backgroundColor: "transparent",
    borderRadius: 5,
    padding: 5,
  },
  icon: {
    width: 24,
    height: 24,
  },
  iconPay: {
    width: 24,
    height: 24,
    backgroundColor: "#03030E",
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#03030E",
    padding: 20,
    justifyContent: "center",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  chevronIcon: {
    width: 20,
    height: 20,
    marginRight: 10,
  },
  selectionText: {
    fontSize: 18,
    color: "#fff",
    padding: 15,
  },
  highlightedText: {
    fontWeight: "bold",
    color: "#fff",
  },
  subtext: {
    fontSize: 15,
    color: "#FFFFFF",
    marginVertical: 20,
    paddingLeft: 10,
    padding: 10,
  },
  paymentOptions: {
    backgroundColor: "#14142D",
    borderRadius: 27,
    padding: 20,
    alignItems: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 10,
    width: "100%",
  },
  circle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#82C0CC",
    marginRight: 15,
  },
  selectedCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#82C0CC",
    marginRight: 15,
  },
  optionText: {
    fontSize: 18,
    color: "#FFFFFF",
    padding: 17,
  },
  divider: {
    height: 1,
    backgroundColor: "#FFFFFF",
    width: "70%",
    marginVertical: 5,
  },
  continueButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 20,
  },
  continueButtonText: {
    color: "#03030E",
    fontSize: 18,
    fontWeight: "bold",
  },
});
