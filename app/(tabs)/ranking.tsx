import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Image,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Ranking() {
  const [ranking, setRanking] = useState<any[]>([]);
  const router = useRouter(); // ✅ mover dentro del componente

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const guardado = await AsyncStorage.getItem("ranking_data");
        if (guardado) {
          setRanking(JSON.parse(guardado));
        } else {
          setRanking([]); // si no hay datos, dejar la lista vacía
        }
      } catch (error) {
        console.error("Error al cargar ranking:", error);
      }
    };

    cargarDatos();
  }, []);

  // 🔹 Separar top 3 y resto
  const top3 = ranking.slice(0, 3);
  const resto = ranking.slice(3);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>🏆 Workout Season 2</Text>

      {/* ---------- Si no hay datos ---------- */}
      {ranking.length === 0 && (
        <Text style={styles.emptyText}>No hay participantes registrados</Text>
      )}

      {/* ---------- PODIO TOP 3 ---------- */}
      {ranking.length >= 3 && (
        <View style={styles.topContainer}>
          {/* 🥈 Segundo lugar */}
          <TouchableOpacity
            style={styles.topItem}
            onPress={() =>
              router.push({
                pathname: "/modals/detalle",
                params: {
                  id: top3[1].id,
                  name: top3[1].name,
                  score: top3[1].score,
                  image: top3[1].image,
                  position: 2,
                },
              })
            }
          >
            <Image source={{ uri: top3[1].image }} style={styles.secondImage} />
            <View style={[styles.medal, { backgroundColor: "silver" }]}>
              <Text style={styles.medalText}>2</Text>
            </View>
            <Text style={styles.topName}>{top3[1].name}</Text>
            <Text style={styles.topScore}>{top3[1].score} km</Text>
          </TouchableOpacity>

          {/* 🥇 Primer lugar */}
          <TouchableOpacity
            style={[styles.topItem, styles.firstItem]}
            onPress={() =>
              router.push({
                pathname: "/modals/detalle",
                params: {
                  id: top3[0].id,
                  name: top3[0].name,
                  score: top3[0].score,
                  image: top3[0].image,
                  position: 1,
                },
              })
            }
          >
            <Image source={{ uri: top3[0].image }} style={styles.firstImage} />
            <View style={[styles.medal, { backgroundColor: "gold" }]}>
              <Text style={styles.medalText}>1</Text>
            </View>
            <Text style={styles.topName}>{top3[0].name}</Text>
            <Text style={styles.topScore}>{top3[0].score} km</Text>
          </TouchableOpacity>

          {/* 🥉 Tercer lugar */}
          <TouchableOpacity
            style={styles.topItem}
            onPress={() =>
              router.push({
                pathname: "/modals/detalle",
                params: {
                  id: top3[2].id,
                  name: top3[2].name,
                  score: top3[2].score,
                  image: top3[2].image,
                  position: 3,
                },
              })
            }
          >
            <Image source={{ uri: top3[2].image }} style={styles.thirdImage} />
            <View style={[styles.medal, { backgroundColor: "#cd7f32" }]}>
              <Text style={styles.medalText}>3</Text>
            </View>
            <Text style={styles.topName}>{top3[2].name}</Text>
            <Text style={styles.topScore}>{top3[2].score} km</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* ---------- LISTA GENERAL ---------- */}
      {ranking.length > 0 &&
        resto.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() =>
              router.push({
                pathname: "/modals/detalle",
                params: {
                  id: item.id,
                  name: item.name,
                  score: item.score,
                  image: item.image,
                  position: item.id,
                },
              })
            }
          >
            <View style={styles.listItem}>
              <View style={styles.row}>
                <Text style={styles.rank}>{item.id}</Text>
                <Image source={{ uri: item.image }} style={styles.avatar} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.score}>{item.score} km</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
    </ScrollView>
  );
}

/* ---------- ESTILOS ---------- */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 200,
  },
  title: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
  },
  emptyText: {
    color: "#bbb",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
  /* ---------- TOP 3 ---------- */
  topContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 40,
  },
  topItem: {
    alignItems: "center",
    flex: 1,
  },
  firstItem: {
    marginBottom: 30, // levanta el del centro
  },
  firstImage: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "gold",
  },
  secondImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "silver",
  },
  thirdImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: "#cd7f32", // bronce
  },
  topName: {
    color: "#fff",
    fontWeight: "600",
    marginTop: 8,
    textAlign: "center",
  },
  topScore: {
    color: "#aaa",
    fontSize: 14,
  },
  /* ---------- LISTA ---------- */
  listItem: {
    backgroundColor: "#1E1E1E",
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rank: {
    color: "#fff",
    fontSize: 16,
    width: 25,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginHorizontal: 10,
  },
  name: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
  },
  score: {
    color: "#aaa",
    fontSize: 13,
  },
  medal: {
    marginTop: -15, 
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
    alignSelf: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 4,
  },
  medalText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 14,
  },
});
