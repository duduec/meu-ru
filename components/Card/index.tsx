import React from "react";
import {
  StyleSheet,
  Image,
  Text,
  View,
  ImageSourcePropType,
  TouchableOpacity,
} from "react-native";
import { theme } from "@/theme";
import IconArrow from "../../assets/images/chevron-right.png";
interface CardProps {
  image: ImageSourcePropType;
  title: string;
  time: string;
  showModal: () => void;
}

export default function Card({ image, title, time, showModal }: CardProps) {
  return (
    <TouchableOpacity style={styles.containerCard} onPress={showModal}>
      <View>
        <View style={styles.logoContainer}>
          <Image source={image} style={styles.image} />
        </View>

        <View style={styles.containerText}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.time}>
            Horário:{"\n"}
            {time}
          </Text>
        </View>
      </View>
      <View>
        <Image style={styles.arrow} source={IconArrow} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  containerCard: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 25,
    backgroundColor: theme.colors.darkBlue,
    borderRadius: 16,
  },
  logoContainer: {
    width: 50,
    height: 50,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  containerText: {
    display: "flex",
    flexDirection: "column",
    alignContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 10,
    color: theme.colors.white,
  },
  time: {
    fontSize: 16,
    color: theme.colors.white,
  },
  arrow: {
    marginTop: 90,
    marginRight: 16,
  },
});
