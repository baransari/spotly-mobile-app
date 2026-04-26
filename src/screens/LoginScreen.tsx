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
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../config/firebase";

export default function LoginScreen({ navigation }: any) {
  //STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  //LOGIN FUNCTION
  const handleLogin = async () => {
    //1. GÜVENLİK KONTROLÜ
    if (!email.trim() || !password.trim()) {
      Alert.alert(
        "Hata!",
        "Lütfen e-posta ve şifre alanlarını boş bırakmayınız!",
      );
      return;
    }

    setLoading(true);

    try {
      //FIREBASE CONTROL
      await signInWithEmailAndPassword(auth, email, password);

      //Hata vermezse kod buraya düşer.Yani giriş başarılı!
      navigation.replace("Home");
    } catch (error: any) {
      let msg = "Giriş yaparken bir hata oluştu.";
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        msg = "E-posta veya şifre yanlış.";
      } else if (error.code === "auth/invalid-email") {
        msg = "Lütfen geçerli bir e-posta adresi giriniz.";
      }

      Alert.alert("Giriş Başarısız!", msg);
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
        <Text style={styles.title}>Spotly'e Hoş Geldin</Text>
        <Text style={styles.subtitle}>Giriş Yap</Text>
      </View>

      <View style={styles.formContainer}>
        <TextInput
          style={styles.input}
          placeholder="E-posta Adresi"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholderTextColor="#9ca3af"
        />

        <TextInput
          style={styles.input}
          placeholder="Şifre"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#9ca3af"
        />

        {/* FORGOT PASSWORD BUTTON */}
        <TouchableOpacity
          style={styles.forgotPassword}
          onPress={() => navigation.navigate("ForgotPassword")}
        >
          <Text style={styles.forgotPasswordText}>Şifremi Unuttum</Text>
        </TouchableOpacity>

        {/* LOGIN BUTTON */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.loginButtonText}>Giriş Yap</Text>
          )}
        </TouchableOpacity>

        {/* SIGNUP REDIRECT */}
        <TouchableOpacity
          style={styles.signupRedirect}
          onPress={() => navigation.navigate("Signup")}
        >
          <Text style={styles.signupRedirectText}>
            Hesabın yok mu?{" "}
            <Text style={{ fontWeight: "bold", color: "#6366f1" }}>
              Kayıt Ol
            </Text>
          </Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

// DESİGN
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb", justifyContent: "center" },

  headerContainer: { alignItems: "center", marginBottom: 40 },
  logoIcon: { fontSize: 60, marginBottom: 10 },
  title: { fontSize: 32, fontWeight: "800", color: "#111827" },
  subtitle: { fontSize: 16, color: "#6b7280", marginTop: 5 },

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

  forgotPassword: { alignSelf: "flex-end", marginBottom: 20 },
  forgotPasswordText: { color: "#6b7280", fontSize: 14, fontWeight: "600" },

  loginButton: {
    backgroundColor: "#111827", // Giriş butonu siyah/koyu gri olsun, Kayıt ol butonu (mor) ile ayrışsın
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  loginButtonText: { color: "white", fontSize: 18, fontWeight: "bold" },

  signupRedirect: { marginTop: 25, alignItems: "center" },
  signupRedirectText: { color: "#4b5563", fontSize: 15 },
});
