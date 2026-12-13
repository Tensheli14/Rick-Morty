
import { useCallback, useEffect, useState } from "react";
import { View, Text, FlatList } from "react-native";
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
      }
    }

    chargerEquipe();
  }, [])
);
  return (
    <View>
      <ChoixLieu/>
      <Text>Budget : {budget} Flurbos</Text>

      <Text>Mon équipe : {squad.length} / 3</Text>

      <FlatList 
        data={equipe}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <CharacterCard
            name={item.name}
            image={item.image}
            cost={20 + item.episode.length * 5}
            isRecruited={true}
          />
        )}
      />

    </View>
  );
}


