import { Button, StyleSheet, Text, View } from "react-native";

export default function ForgotPasswordScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Şifremi Unuttum</Text>
      <Text style={{ marginTop: 10 }}>
        E-postanı gir, sana sıfırlama linki atalım.
      </Text>

      <View style={{ marginTop: 20 }}>
        <Button title="Geri Dön" onPress={() => navigation.goBack()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
  },
  title: { fontSize: 24, fontWeight: "bold" },
});
