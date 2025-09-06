import React, { useEffect, useState, useMemo, useRef } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import MapView, { Marker } from "react-native-maps";
import {
  requestForegroundPermissionsAsync,
  getCurrentPositionAsync,
  LocationObject,
} from "expo-location";
import { theme } from "@/theme";

const campusLocations: {
  [key in Campus]: { latitude: number; longitude: number };
} = {
  Capão: { latitude: -31.801403, longitude: -52.414965 },
  Anglo: { latitude: -31.781782, longitude: -52.323073 },
  Centro: { latitude: -31.767415, longitude: -52.338597 },
};

export type Campus = "Capão" | "Anglo" | "Centro";

interface MapOfProps {
  campus: Campus;
}

export default function MapOfCampus({ campus }: MapOfProps) {
  const [location, setLocation] = useState<LocationObject | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<MapView>(null);

  useEffect(() => {
    const requestLocationPermissions = async () => {
      const { granted } = await requestForegroundPermissionsAsync();
      if (granted) {
        const currentPosition = await getCurrentPositionAsync();
        setLocation(currentPosition);
      } else {
        console.warn("Permissão de localização negada.");
      }
      setMapReady(true);
    };

    requestLocationPermissions();
  }, []);

  const initialRegion = useMemo(
    () => ({
      ...campusLocations[campus],
      latitudeDelta: 0.0922,
      longitudeDelta: 0.0421,
    }),
    [campus],
  );

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.animateToRegion(
        {
          ...campusLocations[campus],
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        },
        1000,
      );
    }
  }, [campus]);

  if (!mapReady) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.colors.yellow} />
      </View>
    );
  }

  return (
    <View style={styles.maps}>
      <MapView ref={mapRef} style={styles.map} initialRegion={initialRegion}>
        {location && (
          <Marker
            coordinate={{
              latitude: campusLocations[campus].latitude,
              longitude: campusLocations[campus].longitude,
            }}
            title="Campus"
            pinColor="red"
          />
        )}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.darkBlue,
    borderRadius: 12,
    overflow: "hidden",
    width: "100%",

    marginTop: 10,
    marginBottom: 10,
  },
  maps: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.darkBlue,
    borderRadius: 12,
    overflow: "hidden",
    width: "100%",
    marginTop: 10,
    marginBottom: 10,
  },
  map: {
    flex: 1,
    width: "100%",
  },
});
