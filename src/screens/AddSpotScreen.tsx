import { StyleSheet, Text, View } from "react-native";

export default function AddSpotScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>📸 Yeni Mekan Ekle</Text>
      <Text style={styles.subtext}>Kamera ve Harita buraya gelecek...</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 24, fontWeight: "bold" },
  subtext: { color: "gray", marginTop: 10 },
});
