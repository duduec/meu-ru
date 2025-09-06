import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { theme } from "@/theme";
import { DayOfWeek, useMenu } from "@/hooks/useMenu";

interface ModalInfoProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  time: string;
  campus: string;
  dayOfWeek: DayOfWeek;
}

export default function ModalInfo({
  visible,
  onClose,
  title,
  time,
  campus,
  dayOfWeek,
}: ModalInfoProps) {
  const { menu } = useMenu();

  const menuSeleted = menu.filter(item => item.dayOfWeekId === dayOfWeek.id);

  return (
    <>
      <Modal transparent visible={visible} animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.modalContainer}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{title}</Text>
                <Text style={styles.modalSubtitle}>Horário: {time}</Text>
                <Text style={styles.modalSubtitle}>{dayOfWeek.name}</Text>
              </View>
              <View style={styles.modalContent}>
                <View>
                  <Text
                    style={{
                      textAlign: "left",
                      fontWeight: "bold",
                      color: theme.colors.white,
                      fontSize: 20,
                    }}
                  >
                    Prato
                  </Text>
                  {menuSeleted.length === 0 ? (
                    <Text style={styles.descripton}>
                      Nenhum prato cadastrado
                    </Text>
                  ) : (
                    menuSeleted.map(item =>
                      item.food.map(food => (
                        <Text key={food.id} style={styles.descripton2}>
                          {food.name}
                        </Text>
                      )),
                    )
                  )}
                </View>

                <View>
                  <Text
                    style={{
                      textAlign: "center",
                      fontWeight: "bold",
                      color: theme.colors.white,
                      fontSize: 20,
                    }}
                  >
                    Calorias
                  </Text>
                  {menuSeleted.length === 0 ? (
                    <Text style={styles.descripton}>
                      Nenhum prato cadastrado
                    </Text>
                  ) : (
                    menuSeleted.map(item =>
                      item.food.map(food => (
                        <Text key={food.id} style={styles.descripton}>
                          {food.calories} g
                        </Text>
                      )),
                    )
                  )}
                </View>
              </View>
            </ScrollView>
            <TouchableOpacity style={styles.customButton} onPress={onClose}>
              <Text style={styles.buttonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "90%",
    height: "95%",
    backgroundColor: theme.colors.darkBlue,
    borderRadius: 10,
    padding: 20,
    justifyContent: "space-between",
  },
  scrollContainer: {
    alignItems: "center",
  },
  modalHeader: {
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 32,
    textAlign: "center",
    fontWeight: "bold",
    color: theme.colors.white,
    marginBottom: 10,
  },
  modalSubtitle: {
    fontSize: 24,
    textAlign: "center",
    color: theme.colors.white,
    marginBottom: 10,
  },
  descripton: {
    fontSize: 16,
    color: theme.colors.white,
    marginBottom: 5,
    textAlign: "center",
  },
  descripton2: {
    fontSize: 16,
    color: theme.colors.white,
    marginBottom: 5,
  },
  customButton: {
    width: "100%",
    height: 50,
    backgroundColor: theme.colors.white,
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: theme.colors.background,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  modalContent: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    gap: 40,
  },
});
