import { Button, StyleSheet, Text, View } from "react-native";

// navigation objesini alıyoruz ki diğer sayfalara geçebilelim
export default function LoginScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giriş Yap</Text>

      {/* Şimdilik sadece geçişleri test etmek için butonlar */}
      <View style={{ marginTop: 20 }}>
        <Button
          title="Ana Sayfaya Git (Giriş Yapıldı Varsay)"
          onPress={() => navigation.replace("Home")}
        />
      </View>

      <View style={{ marginTop: 20 }}>
        <Button
          title="Hesabın yok mu? Kayıt Ol"
          onPress={() => navigation.navigate("Signup")}
        />
      </View>

      <View style={{ marginTop: 10 }}>
        <Button
          title="Şifremi Unuttum"
          onPress={() => navigation.navigate("ForgotPassword")}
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
