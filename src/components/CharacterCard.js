import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function CharacterCard({name,image,cost,isRecruited,onRecruit,onOpenDetail,}) {
  return (
    <View style={[styles.card, isRecruited && styles.cardRecruited]}>
      <Image source={{ uri: image }} style={styles.image} />

      <Text style={styles.name} numberOfLines={1}>
        {name}
      </Text>
      <Text style={styles.cost}>{cost} Flurbos</Text>

      <Pressable
        style={[styles.btnRecruit, isRecruited && styles.btnRecruited]}
        onPress={onRecruit}
      >
        <Text style={styles.btnRecruitText}>
          {isRecruited ? "Retirer" : "[+] Recruter"}
        </Text>
      </Pressable>

      <Pressable style={styles.btnDossier} onPress={onOpenDetail}>
        <Text style={styles.btnDossierText}>ⓘ Dossier</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#1A2035",
    borderRadius: 14,
    padding: 10,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#2D3748",
  },
  cardRecruited: {
    borderColor: "#97CE4C",
    backgroundColor: "#1F2E28",
  },
  image: {
    width: 85,
    height: 85,
    borderRadius: 42,
    borderWidth: 2,
    borderColor: "#97CE4C",
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
  },
  cost: {
    fontSize: 12,
    color: "#00B5CC",
    marginBottom: 8,
  },
  btnRecruit: {
    backgroundColor: "#97CE4C",
    paddingVertical: 6,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
    marginBottom: 6,
  },
  btnRecruited: {
    backgroundColor: "#E03131",
  },
  btnRecruitText: {
    color: "#0B0E17",
    fontWeight: "bold",
    fontSize: 12,
  },
  btnDossier: {
    backgroundColor: "#2D3748",
    paddingVertical: 6,
    borderRadius: 8,
    width: "100%",
    alignItems: "center",
  },
  btnDossierText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 12,
  },
});