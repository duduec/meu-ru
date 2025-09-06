import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
// import creditCard from "@/assets/images/creditCard.png";
// import debitCard from "@/assets/images/debit-card.png";
// import pixIcon from "@/assets/images/pix.png";


const Methods = () => {
  const [selectedOption, setSelectedOption] = useState(null);

  const options = [
    { id: 1, label: "Cartão de crédito" },
    { id: 2, label: "Cartão de débito" },
    { id: 3, label: "Pix" },
  ];

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.id}
          style={[
            styles.optionContainer,
            selectedOption === option.id && styles.optionSelected,
          ]}
          onPress={() => setSelectedOption(option.id)}
        >
          <View style={styles.radioCircle}>
            {selectedOption === option.id && <View style={styles.selectedCircle} />}
          </View>
          <Text style={styles.label}>{option.label}</Text>
        </TouchableOpacity>
        
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#14142D",
    borderRadius: 20,
    padding: 25,
    width: "90%",
    alignSelf: "center",
  },
  optionContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2C2F38",
  },
  optionSelected: {
    backgroundColor: "#14142D",
    borderRadius: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#00BCD4",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  selectedCircle: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#00BCD4",
  },
  label: {
    fontSize: 16,
    color: "#FFFFFF",
  },
});

export default Methods;
