import { router } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import CharacterCard from "../../components/CharacterCard";

const API = "https://rickandmortyapi.com/api/character";
const BUDGET_DEPART = 500;

// Calcul du coût d'un personnage selon son nombre d'épisodes
function calculerCout(character) {
  return 20 + character.episode.length * 5;
}

export default function Recrutement() {
  const [characters, setCharacters] = useState(null);

  // Recherche et filtres
  const [search, setSearch] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  // Équipe locale (max 3) et budget restant
  const [squad, setSquad] = useState([]);
  const [budget, setBudget] = useState(BUDGET_DEPART);

  async function charger() {
    const reponse = await fetch(API);
    const data = await reponse.json();
    setCharacters(data.results);
  }

  useEffect(() => {
    charger();
  }, []);


  function toggleRecruit(character) {
    const cost = calculerCout(character);

    // Déjà dans l'équipe -> on le retire et on rembourse
    if (squad.includes(character.id)) {
      const nouvelleSquad = squad.filter((id) => id !== character.id);
      const nouveauBudget = budget + cost;

      setSquad(nouvelleSquad);
      setBudget(nouveauBudget);

        AsyncStorage.setItem("squad", JSON.stringify(nouvelleSquad));
        AsyncStorage.setItem("budget", JSON.stringify(nouveauBudget));
        return;
    }

    // Limite de 3 personnages
    if (squad.length >= 3) {
      Alert.alert("Équipe complète", "Maximum 3 personnages dans ton équipe.");
      return;
    }

    // Vérification du budget
    if (budget < cost) {
      Alert.alert(
        "Pas assez de Flurbos",
        `Il te faut ${cost} Flurbos pour recruter ${character.name}.`
      );
      return;
    }

    // Ajout à l'équipe
    const nouvelleSquad = [...squad, character.id];
    const nouveauBudget = budget - cost;

    setSquad(nouvelleSquad);
    setBudget(nouveauBudget);

    AsyncStorage.setItem("squad", JSON.stringify(nouvelleSquad));
    AsyncStorage.setItem("budget", JSON.stringify(nouveauBudget));
      }

  // Filtrage combiné (nom + espèce + statut)
  const visibles = (characters || []).filter((c) => {
    const matchName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchSpecies = speciesFilter === "All" || c.species === speciesFilter;
    const matchStatus = statusFilter === "All" || c.status === statusFilter;
    return matchName && matchSpecies && matchStatus;
  });

// recuperation des donnees enregistrer a l'ouverture de la page
useEffect(() => {
  async function init() {
    const s = await AsyncStorage.getItem("squad");
    const b = await AsyncStorage.getItem("budget");

    if (s !== null) setSquad(JSON.parse(s));
    if (b !== null) setBudget(JSON.parse(b));
  }

  init();
}, []);


if (characters === null) {
    return (
      <View style={styles.chargement}>
        <ActivityIndicator size="large" color="#97CE4C" />
        <Text style={styles.chargementTexte}>Chargement de la Citadelle...</Text>
      </View>
    );
  }


  return (
    <FlatList
      data={visibles}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      columnWrapperStyle={styles.ligne}
      contentContainerStyle={styles.liste}
      extraData={squad}
      ListHeaderComponent={
        <View style={styles.entete}>
          <Text style={styles.titre}>Recrutement Citadelle</Text>

          <View style={styles.statsRow}>
            <Text style={styles.statText}>Équipe : {squad.length} / 3</Text>
            <Text style={styles.budgetText}>{budget} Flurbos</Text>
          </View>

          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un personnage..."
            placeholderTextColor="#A0AEC0"
            value={search}
            onChangeText={setSearch}
          />

          {/* Filtres Species */}
          <View style={styles.filterRow}>
            {["All", "Human", "Alien"].map((species) => (
              <Pressable
                key={species}
                style={[
                  styles.filterBtn,
                  speciesFilter === species && styles.filterBtnActive,
                ]}
                onPress={() => setSpeciesFilter(species)}
              >
                <Text
                  style={[
                    styles.filterText,
                    speciesFilter === species && styles.filterTextActive,
                  ]}
                >
                  {species === "All" ? "Toutes espèces" : species}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Filtres Status */}
          <View style={styles.filterRow}>
            {["All", "Alive", "Dead"].map((status) => (
              <Pressable
                key={status}
                style={[
                  styles.filterBtn,
                  statusFilter === status && styles.filterBtnActive,
                ]}
                onPress={() => setStatusFilter(status)}
              >
                <Text
                  style={[
                    styles.filterText,
                    statusFilter === status && styles.filterTextActive,
                  ]}
                >
                  {status === "All" ? "Tous statuts" : status}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.vide}>Aucun personnage trouvé.</Text>
      }
      renderItem={({ item }) => (
        <CharacterCard
          name={item.name}
          image={item.image}
          cost={calculerCout(item)}
          isRecruited={squad.includes(item.id)}
          onRecruit={() => toggleRecruit(item)}
          onOpenDetail={() => router.push(`/character/${item.id}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  liste: {
    padding: 12,
    backgroundColor: "#0B0E17",
    minHeight: "100%",
  },
  ligne: {
    gap: 12,
  },
  entete: {
    marginBottom: 14,
    gap: 10,
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#97CE4C",
    textAlign: "center",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#1A2035",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2D3748",
  },
  statText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#FFFFFF",
  },
  budgetText: {
    fontWeight: "bold",
    fontSize: 15,
    color: "#97CE4C",
  },
  searchInput: {
    backgroundColor: "#1A2035",
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#2D3748",
    borderRadius: 10,
    padding: 10,
  },
  filterRow: {
    flexDirection: "row",
    gap: 8,
  },
  filterBtn: {
    backgroundColor: "#1A2035",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#2D3748",
  },
  filterBtnActive: {
    backgroundColor: "#97CE4C",
    borderColor: "#97CE4C",
  },
  filterText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#A0AEC0",
  },
  filterTextActive: {
    color: "#0B0E17",
  },
  vide: {
    textAlign: "center",
    color: "#A0AEC0",
    marginTop: 40,
  },
  chargement: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0B0E17",
  },
  chargementTexte: {
    marginTop: 12,
    color: "#A0AEC0",
  },
});
