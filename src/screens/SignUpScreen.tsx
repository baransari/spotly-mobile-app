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

//CUSTOM HOOKS
import { useAuth } from "../hooks/useAuth";


export default function SignupScreen({ navigation }: any) {
  //STATES
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  //CUSTOM HOOKS
  const { isLoading, signup } = useAuth();

  //SIGNUP FUNCTION
  const handleSignUp = async () => {
    const isSuccess = await signup(email, password);

    if(isSuccess){
      navigation.replace('Home');
    }
  }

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
          disabled={isLoading} //Yüklenirken butona tekrar basılmasını engeller
        >
          {isLoading ? (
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
