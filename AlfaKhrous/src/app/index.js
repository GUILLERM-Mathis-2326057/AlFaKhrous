import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import MapView, { Marker } from "react-native-maps";

const API = "https://api.croustillant.menu/v1/restaurants";
const RAYON_KM = 15;

function distanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) *
    Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function CarteScreen() {
  const [position, setPosition] = useState(null);
  const [erreur, setErreur] = useState(null);
  const [crous, setCrous] = useState([]);

  async function localiser() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setErreur("Permission de localisation refusée.");
      return;
    }
    const resultat = await Location.getCurrentPositionAsync({});
    setPosition(resultat.coords);
  }

  async function chargerCrous() {
    const reponse = await fetch(API, {
      headers: {
        "User-Agent":
          "AlfaKhrous/1.0 (https://github.com/GUILLERM-Mathis-2326057/AlFaKhrous)",
      },
    });
    const data = await reponse.json();
    const liste = data.data
      .filter((r) => r.latitude && r.longitude)
      .map((r) => ({
        code: r.code,
        nom: r.nom,
        latitude: Number(r.latitude),
        longitude: Number(r.longitude),
      }));
    setCrous(liste);
  }

  useEffect(() => {
    localiser();
    chargerCrous();
  }, []);

  if (erreur) {
    return (
      <View style={styles.centre}>
        <Text style={styles.erreur}>{erreur}</Text>
      </View>
    );
  }

  if (position === null) {
    return <ActivityIndicator size="large" style={styles.centre} />;
  }

  const proches = crous.filter(
    (c) =>
      distanceKm(
        position.latitude,
        position.longitude,
        c.latitude,
        c.longitude
      ) <= RAYON_KM
  );

  return (
    <View style={styles.container}>
      <MapView
        style={styles.carte}
        initialRegion={{
          latitude: position.latitude,
          longitude: position.longitude,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
        showsUserLocation
      >
        {proches.map((c) => (
          <Marker
            key={String(c.code)}
            coordinate={{ latitude: c.latitude, longitude: c.longitude }}
            title={c.nom}
            onCalloutPress={() => router.push(`/crous/${c.code}`)}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  carte: {
    flex: 1,
  },
  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  erreur: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});