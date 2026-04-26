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

//FIREBASE FUNCTİON
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../config/firebase";

export default function ForgotPasswordScreen({ navigation }: any) {
  //STATES
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  //FORGOT PASSWORD FUNCTION
  const handleForgotPassword = async () => {
    //1.Securıty check
    if (!email.trim()) {
      Alert.alert("Hata!", "Lütfen e-posta adresinizi giriniz.");
      return;
    }

    try {
      //2.Firebase'e şifre sıfırlama isteği atma
      await sendPasswordResetEmail(auth, email);

      Alert.alert(
        "Başarılı!",
        "Şifre sıfırlama linki e-posta adresinize gönderildi.",
      );

      //Başarılıysa Login ekranına geri dön
      navigation.goBack();
    } catch (error: any) {
      //3.Hata yakalama
      let msg = "Bir hata oluştu.";
      if (error.code === "auth/user-not-found")
        msg = "Bu e-posta adresiyle kayıtlı bir kullanıcı bulunamadı.";
      if (error.code === "auth/invalid-email")
        msg = "Lütfen geçerli bir e-posta adresi giriniz.";

      Alert.alert("Hata!", msg);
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
        <Text style={styles.title}>Şifreni mi Unuttun?</Text>
        <Text style={styles.subtitle}>
          Endişelenme. E-posta adresini gir, sana sıfırlama linki gönderelim.
        </Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="E-posta adresi"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9ca3af"
        />

        {/* RESET BUTTON */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleForgotPassword}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.resetButtonText}>Şifremi Sıfırla</Text>
          )}
        </TouchableOpacity>

        {/* BACK BUTTON */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            Vazgeç{" "}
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

  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  logoIcon: { fontSize: 60, marginBottom: 10 },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "#6b7280",
    marginTop: 10,
    textAlign: "center",
    lineHeight: 22,
  },

  formContainer: { paddingHorizontal: 30 },
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    fontSize: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    color: "#1f2937",
  },

  resetButton: {
    backgroundColor: "#ef4444", // Dikkat çekmesi için kırmızı veya marka rengi kullanılabilir
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#ef4444",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
  resetButtonText: { color: "white", fontSize: 18, fontWeight: "bold" },

  backButton: { marginTop: 25, alignItems: "center" },
  backButtonText: { color: "#4b5563", fontSize: 15 },
});
