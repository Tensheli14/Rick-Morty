
import { useCallback, useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useFocusEffect } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CharacterCard from "../../components/CharacterCard";
import ChoixLieu from "../../components/choixlieu"

const API = "https://rickandmortyapi.com/api/character";

export default function Index() {
  const [squad, setSquad] = useState([]);
  const [budget, setBudget] = useState(0);
  const [equipe, setEquipe] = useState([]);

  useFocusEffect( // reload equipe quand on revient sur l'ecran
  useCallback(() => {
    async function chargerEquipe() {
      // Récupérer les sauvegardes
      const ids = await AsyncStorage.getItem("squad");
      const argent = await AsyncStorage.getItem("budget");

      const tableauIds = ids ? JSON.parse(ids) : [];

      setSquad(tableauIds);
      setBudget(argent ? JSON.parse(argent) : 500);

      // Récupérer les personnages depuis l'API
      if (tableauIds.length > 0) {
        const response = await fetch(
          `${API}/${tableauIds.join(",")}`
        );

        const data = await response.json();

        setEquipe(Array.isArray(data) ? data : [data]);
      }else {
        setEquipe([]);
      }
    }

    chargerEquipe();
  }, [])
);
  return (
    <View style={styles.laVue}>
      <View style={styles.lieu}>
        <Text style={styles.titre}>Mon lieu</Text>
        <ChoixLieu />
      </View>
      <Text style={styles.budget}>Budget : {budget} Flurbos</Text>

      <Text style={styles.equipe}>Mon équipe : {squad.length} / 3</Text>

      <View style={styles.ligne}>
          {equipe.map((item) => (
            <View key={item.id} style={styles.carte}>
              <CharacterCard
                name={item.name}
                image={item.image}
                cost={20 + item.episode.length * 5}
                isRecruited={true}
              />
            </View>
          ))}
        </View>

    </View>
  );
}


const styles = StyleSheet.create({
  laVue: {
    flex: 1,
    backgroundColor: "#0B0E17",
    padding: 6,
  },

  titre: {
    color: "#97CE4C",
    fontSize: 23,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },

  lieu: {
    backgroundColor: "#1A2035",
    borderWidth: 1,
    borderColor: "#2D3748",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  budget: {
    color: "#97CE4C",
    fontWeight: "bold",
    fontSize: 14,
  },

  equipe: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },

  ligne: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  carte: {
    width: "32%",
  },
});