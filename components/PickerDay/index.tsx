import React from "react";
import { View, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { theme } from "@/theme";
import { Campus } from "../map";
import { DayOfWeek } from "@/hooks/useMenu";

interface PickerComponentProps {
  selectedDay: DayOfWeek;
  setSelectedDay: React.Dispatch<React.SetStateAction<DayOfWeek>>;
  options: DayOfWeek[];
}

const PickerDayComponent: React.FC<PickerComponentProps> = ({
  selectedDay,
  setSelectedDay,
  options,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.containerPicker}>
        <Picker
          selectedValue={selectedDay}
          onValueChange={setSelectedDay}
          dropdownIconColor={theme.colors.white}
          style={styles.picker}
        >
          {options.map(item => (
            <Picker.Item key={item.id} label={item.name} value={item} />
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

export default PickerDayComponent;
