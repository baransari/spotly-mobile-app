import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

//FIREBASE FUNCTIONS
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";

export default function SignupScreen({ navigation }: any) {
  //STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  //SIGNUP FUNCTION
  const handleSignUp = async () => {
    //1 . Güvenlik Kontrolü : Inputların boşluğu
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        "Hata!",
        "Lütfen e-posta ve Şifre alanlarını boş bırakmayınız!",
      );
      return;
    }

    setLoading(true);

    try {
      //2.Firebase'e kayıt isteği atma
      await createUserWithEmailAndPassword(auth, email, password);

      Alert.alert(
        "Başarılı!",
        "Kayıt Olundu! Şimdi Profilini Düzenleyebilirsin.",
      );

      //3.Başarılıysa Ana Sayfaya Gönder
      navigation.replace("Home");
    } catch (error: any) {
      //3.Hata Yakalama
      let msg = "Kayıt alırken bir hata oluştu.";
      if (error.code === "auth/email-already-in-use")
        msg = "Bu e-posta adresi zaten kullanılıyor.";
      if (error.code === "auth/weak-password")
        msg = "Şifre en az 6 karakter olmalıdır.";
      if (error.code === "auth/invalid-email")
        msg = "Lütfen geçerli bir e-posta adresi giriniz.";

      Alert.alert("Hata", msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.headerContainer}>
        <Text style={styles.logoIcon}>🌍📸</Text>
        <Text style={styles.title}>Spotly'e Katıl</Text>
        <Text style={styles.subtitle}>
          Yeni mekanlar keşfetmek için ilk adımı at.
        </Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="E-posta Adresin"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9ca3af"
        />

        <TextInput
          style={styles.input}
          placeholder="Şifre (En az 6 karakterli)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#9ca3af"
        />

        {/* SIGNUPBUTTON */}
        <TouchableOpacity
          style={styles.signupButton}
          onPress={handleSignUp}
          disabled={loading} //Yüklenirken butona tekrar basılmasını engeller
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.signupButtonText}>Kayıt Ol</Text>
          )}
        </TouchableOpacity>

        {/* LOGINREDIRECT */}
        <TouchableOpacity
          style={styles.loginRedirect}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.loginRedirectText}>
            Zaten hesabın var mı?{" "}
            <Text style={{ fontWeight: "bold", color: "#6366f1" }}>
              Giriş Yap
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// DESIGN
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", justifyContent: "center" },

  headerContainer: { alignItems: "center", marginBottom: 40 },
  logoIcon: { fontSize: 60, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: "800", color: "#111827" },
  subtitle: {
    fontSize: 16,
    color: "#6b7280",
    marginTop: 5,
    textAlign: "center",
    paddingHorizontal: 20,
  },

  formContainer: { paddingHorizontal: 30 },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    color: "#1f2937",
  },

  signupButton: {
    backgroundColor: "#6366f1", // Spotly'nin marka rengi tatlı bir mor/mavi
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  signupButtonText: { color: "white", fontSize: 18, fontWeight: "bold" },

  loginRedirect: { marginTop: 25, alignItems: "center" },
  loginRedirectText: { color: "#4b5563", fontSize: 15 },
});
