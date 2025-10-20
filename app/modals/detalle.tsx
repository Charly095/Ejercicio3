import { useLocalSearchParams } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function Detalle() {
  // Recibimos los parámetros que vienen al navegar
  const { id, name, score, image, position } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <Image source={{ uri: image as string }} style={styles.image} />

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.text}>🏅 Posición: {position}</Text>
      <Text style={styles.text}>📏 Kilómetros: {score} km</Text>

      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Detalles del participante</Text>
        <Text style={styles.infoText}>
          Este competidor forma parte del ranking general.{"\n"}
          La posición se determina automáticamente según los kilómetros recorridos.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  image: {
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 4,
    borderColor: "gold",
    marginBottom: 20,
  },
  name: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  text: {
    color: "#ccc",
    fontSize: 18,
    marginBottom: 8,
  },
  infoBox: {
    backgroundColor: "#1E1E1E",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    width: "100%",
  },
  infoTitle: {
    color: "gold",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoText: {
    color: "#ddd",
    fontSize: 16,
    lineHeight: 22,
  },
});
