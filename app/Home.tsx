import { StyleSheet, View } from "react-native";
import React, { useEffect, useState } from "react";

import { theme } from "@/theme";
import logoSun from "../assets/images/sun.png";
import logoMoon from "../assets/images/moon.png";
import Layout from "@/components/Layout";
import Card from "@/components/Card";
import PickerComponent from "../components/PickerCampus";
import ModalInfo from "@/components/ModalInfo";
import MapOfCampus, { Campus } from "@/components/map";
import PickerDayComponent from "@/components/PickerDay";

import { DayOfWeek } from "@/hooks/useMenu";
import { useUser } from "@/context/useUser";

export default function Home() {
  const { getUpdatedUser } = useUser();
  const [campus, setCampus] = useState<Campus>("Anglo");
  const [daysOfWeek, setDaysOfWeek] = useState<DayOfWeek[]>([]);
  const [daySelected, setDaySelected] = useState<DayOfWeek>();
  const [showModal, setShowModal] = useState(false);
  const [modalInfo, setModalInfo] = useState({
    title: "",
    time: "",
  });

  const listCampus = [
    { label: "Anglo", value: "Anglo" },
    { label: "Centro", value: "Centro" },
    { label: "Capão", value: "Capão" },
  ];

  const handleOpenModal = (title: string, time: string) => {
    setModalInfo({ title, time });
    setShowModal(true);
  };

  async function fetchDays() {
    try {
      const response = await fetch("http://10.1.110.55:3333/dayOfWeek");
      const data: DayOfWeek[] = await response.json();
      setDaysOfWeek(data);
    } catch (error) {
      console.error("Erro ao buscar os dias da semana:", error);
    }
  }

  useEffect(() => {
    fetchDays();
    // getUpdatedUser();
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
      <View style={styles.Home}>
        <View style={styles.containerPicker}>
          <PickerComponent
            selectedValue={campus}
            setSelectedValue={setCampus}
            options={listCampus}
          />
          <PickerDayComponent
            selectedDay={daySelected || daysOfWeek[0]}
            setSelectedDay={setDaySelected as any}
            options={daysOfWeek}
          />
        </View>
        <View style={styles.container}>
          <Card
            title="Almoço"
            time="11:00 - 14:00"
            image={logoSun}
            showModal={() => handleOpenModal("Almoço", "11:00 - 14:00")}
          />
          <Card
            title="Janta"
            time="18:00 - 19:30"
            image={logoMoon}
            showModal={() => handleOpenModal("Janta", "18:00 - 19:30")}
          />
        </View>

        <MapOfCampus campus={campus} />
      </View>

      <ModalInfo
        visible={showModal}
        onClose={() => setShowModal(false)}
        title={modalInfo.title}
        time={modalInfo.time}
        campus={campus}
        dayOfWeek={
          daySelected || daysOfWeek[0] || { id: 1, day: "Segunda-feira" }
        }
      />
    </Layout>
  );
}

const styles = StyleSheet.create({
  Home: {
    backgroundColor: theme.colors.background,
    flex: 1,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    columnGap: 20,
  },
  containerPicker: {
    flexDirection: "column",
    justifyContent: "space-between",
    width: "100%",
    columnGap: 20,
  },
});
