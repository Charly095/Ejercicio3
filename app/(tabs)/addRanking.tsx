import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { loadRanking, saveRanking } from "../../utils/storage";

export default function AddRanking() {
  const [nombre, setNombre] = useState("");
  const [kilometros, setKilometros] = useState("");
  const [points, setPoints] = useState("");
   const [goal_Streaks, setGoalStreaks] = useState("");
      const [pasos, setPasos] = useState("");
      const [calorias, setCalorias] = useState("");


  const guardarDatos = async () => {
    if (!nombre || !kilometros|| !points|| !goal_Streaks|| !pasos|| !calorias) {
      Alert.alert("Error", "Por favor completa todos los campos");
      return;
    }

    // Crear el nuevo participante
    const nuevo = {
      id: 0, // se asignará más adelante
      name: nombre.trim(),
      score: parseFloat(kilometros),
      image: "https://randomuser.me/api/portraits/lego/1.jpg", // imagen genérica
        points:  parseFloat(points),
        goal_Streaks:  parseFloat(goal_Streaks),
        pasos:  parseFloat(pasos),
         calorias:  parseFloat(calorias),
    };

    try {
      // 1️⃣ Cargar lista actual
      const lista = await loadRanking();

      // 2️⃣ Agregar el nuevo participante
      const actualizada = [...lista, nuevo];

      // 3️⃣ Ordenar de mayor a menor kilometraje
      actualizada.sort((a, b) => b.score - a.score);

      // 4️⃣ Reasignar posición (1 para el mayor)
      const conPosiciones = actualizada.map((item, index) => ({
        ...item,
        id: index + 1,
      }));

      // 5️⃣ Guardar en AsyncStorage
      await saveRanking(conPosiciones);

      Alert.alert("✅ Éxito", "Participante agregado correctamente");

      // Limpiar campos
      setNombre("");
      setKilometros("");
      setPoints("");
       setGoalStreaks("");
        setPasos("");
         setCalorias("");
    } catch (error) {
      console.error("Error al guardar datos:", error);
      Alert.alert("Error", "Ocurrió un problema al guardar los datos");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Agregar participante 🏃‍♀️</Text>

      <TextInput
        placeholder="Nombre"
        placeholderTextColor="#999"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        placeholder="Kilómetros recorridos"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="numeric"
        value={kilometros}
        onChangeText={setKilometros}
      />

       <TextInput
        placeholder="Points"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="numeric"
        value={points}
        onChangeText={setPoints}
      />

         <TextInput
        placeholder="Goal Streaks"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="numeric"
        value={goal_Streaks}
        onChangeText={setGoalStreaks}
      />
        <TextInput
        placeholder="No. pasos"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="numeric"
        value={pasos}
        onChangeText={setPasos}
      />

      <TextInput
        placeholder="Calorias"
        placeholderTextColor="#999"
        style={styles.input}
        keyboardType="numeric"
        value={calorias}
        onChangeText={setCalorias}
      />

      <TouchableOpacity style={styles.button} onPress={guardarDatos}>
        <Text style={styles.buttonText}>Guardar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    padding: 20,
    justifyContent: "center",
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    backgroundColor: "#1e1e1e",
    color: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderColor: "#333",
    borderWidth: 1,
  },
  button: {
    backgroundColor: "#bb0000",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
