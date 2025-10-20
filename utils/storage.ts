import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "ranking_data";

// Guarda la lista completa
export const saveRanking = async (data: any[]) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error al guardar el ranking:", error);
  }
};

// Obtiene la lista guardada
export const loadRanking = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error("Error al leer el ranking:", error);
    return [];
  }
};

// Borra el ranking (opcional)
export const clearRanking = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error al limpiar el ranking:", error);
  }
};
