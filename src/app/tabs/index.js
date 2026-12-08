import { Text, View, StyleSheet } from "react-native";

const API = "https://rickandmortyapi.com/api/location";
/*
composant 1 (lieu):

fonction choixlieu(
    tire un lieu au hasard de l'api et retourne les informations

    mettre en forme les info (nom, difficulté, regle)
)
*/

/*
fonction mission(
prendre puissance equipe et difficulté du lieu et calculer le resultat de la mission
(reussi ou echec) et retourne resultat de la mission
)
*/
export default function Index() {
  return (
    <View style={styles.container}>
      /*
        recuperer les perso recruter dans la page de la liste
       */
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
