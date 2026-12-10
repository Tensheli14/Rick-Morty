import { View, StyleSheet } from "react-native";
import ChoixLieu from "../../components/choixlieu";

export default function Index() {
  return (
    <View style={styles.container}>
      <ChoixLieu />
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