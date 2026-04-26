import { Button, StyleSheet, Text, View } from "react-native";

export default function SignupScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Yeni Hesap Oluştur</Text>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Geri Dön (Giriş Yap)"
          onPress={() => navigation.goBack()}
        />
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
