import { StyleSheet, Text, View } from "react-native";

export default function DiscoverScreen() {
  return (
    <View style={styles.center}>
      <Text style={styles.text}>🌍 Keşfet Akışı</Text>
      <Text style={styles.subtext}>
        Diğer kaşiflerin mekanları burada akacak...
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  text: { fontSize: 24, fontWeight: "bold" },
  subtext: { color: "gray", marginTop: 10 },
});
