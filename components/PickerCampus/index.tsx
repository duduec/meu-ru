import React from "react";
import { View, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { theme } from "@/theme";
import { Campus } from "../map";

interface PickerCampusProps {
  selectedValue: Campus;
  setSelectedValue: React.Dispatch<React.SetStateAction<Campus>>;
  options: { label: string; value: string }[];
}

const PickerCampus: React.FC<PickerCampusProps> = ({
  selectedValue,
  setSelectedValue,
  options,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.containerPicker}>
        <Picker
          selectedValue={selectedValue}
          onValueChange={setSelectedValue}
          dropdownIconColor={theme.colors.white}
          style={styles.picker}
        >
          {options.map((item, index) => (
            <Picker.Item key={index} label={item.label} value={item.value} />
          ))}
        </Picker>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
  },
  containerPicker: {
    width: "100%",
    backgroundColor: theme.colors.darkBlue,
    color: theme.colors.white,
    borderRadius: 12,
  },
  picker: {
    color: theme.colors.white,
  },
});

export default PickerCampus;
