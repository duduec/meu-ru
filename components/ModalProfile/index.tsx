import React, { useState, useRef } from "react";
import { theme } from "@/theme";
import {
  Image,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
  Text,
  ScrollView,
} from "react-native";
import { IconPencil } from "@/icons/IconPencil";
import arrow from "./../../assets/images/arrow.png";
import photo from "./../../assets/images/bill-gates.jpg";

interface ModalProfileProps {
  visible: boolean;
  initialName: string;
  initialEnrollment: string;
  initialEmail: string;
  initialPassword: string;
  onSave: (enrollment: string, email: string, password: string) => void;
  onClose: () => void;
  logout: () => void;
}

export default function ModalProfile({
  visible,
  initialName,
  initialEnrollment,
  initialEmail,
  initialPassword,
  onSave,
  onClose,
  logout,
}: ModalProfileProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState(initialPassword);

  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const handleSave = () => {
    onSave(name, email, password);
  };

  return (
    <Modal transparent visible={visible} animationType="slide">
      <View style={styles.modalContainer}>
        <TouchableOpacity style={styles.back_profile} onPress={onClose}>
          <Image source={arrow} />
        </TouchableOpacity>
        <View style={styles.modalContent}>
          <View style={styles.cardPhotoModal}>
            <Image style={styles.photo} source={photo} />
          </View>
          <View style={styles.modalContentName}>
            <TextInput
              onChangeText={setName}
              ref={nameRef}
              style={styles.modalName}
            >
              {name}
            </TextInput>
            <TouchableOpacity
              style={styles.containerModalIconEdit}
              onPress={() => nameRef.current?.focus()}
            >
              <IconPencil />
            </TouchableOpacity>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Matrícula</Text>
            <View style={styles.inputWithIcon}>
              <TextInput
                style={styles.input}
                value={initialEnrollment}
                editable={false}
              />
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputWithIcon}>
              <TextInput
                ref={emailRef}
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TouchableOpacity
                style={styles.icon}
                onPress={() => emailRef.current?.focus()}
              >
                <IconPencil />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Senha</Text>
            <View style={styles.inputWithIcon}>
              <TextInput
                ref={passwordRef}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              <TouchableOpacity
                style={styles.icon}
                onPress={() => passwordRef.current?.focus()}
              >
                <IconPencil />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity style={styles.confirmButton} onPress={handleSave}>
            <Text style={styles.confirmButtonText}>Confirmar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exitButton} onPress={() => logout()}>
            <Text style={styles.exitButtonText}>Sair</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    alignItems: "center",
    backgroundColor: theme.colors.darkBlue,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
  },
  modalContent: {
    width: "100%",
    borderRadius: 10,
  },
  back_profile: {
    alignSelf: "flex-start",
    transform: [{ rotate: "180deg" }],
  },
  cardPhotoModal: {
    width: 100,
    height: 100,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    alignSelf: "center",
    borderWidth: 2,
    borderColor: theme.colors.white,
  },
  photo: {
    width: "100%",
    height: "100%",
    borderRadius: 20,
  },
  modalContentName: {
    marginTop: 19,
    // backgroundColor: 'red',
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  modalName: {
    fontSize: 28,
    // backgroundColor: 'green',
    fontWeight: "bold",
    color: theme.colors.white,
  },
  containerModalIconEdit: {
    // backgroundColor: 'blue',
    marginLeft: 11,
    height: 30,
    alignContent: "center",
    marginTop: 5,
  },
  inputContainer: {
    width: "100%",
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 16,
    color: theme.colors.white,
    marginBottom: 4,
    fontWeight: "bold",
    fontFamily: theme.fontFamily.regular,
  },
  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(3,3,14,1)",
    borderRadius: 8,
    height: 48,
  },
  icon: {
    marginLeft: "auto",
    marginRight: 16,
  },
  input: {
    flex: 1,
    height: 48,
    paddingLeft: 16,
    borderRadius: 8,
    backgroundColor: "rgba(3,3,14,1)",
    fontSize: 14,
    color: theme.colors.white,
    fontFamily: theme.fontFamily.regular,
  },
  confirmButton: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 20,
  },
  confirmButtonText: {
    color: theme.colors.darkBlue,
    fontSize: 18,
    fontWeight: "bold",
  },

  exitButton: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: "center",
    borderColor: theme.colors.white,
    borderWidth: 1,
    marginTop: 20,
  },
  exitButtonText: {
    color: theme.colors.white,
    fontSize: 18,
    fontWeight: "bold",
  },
});
