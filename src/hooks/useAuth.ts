import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { useState } from "react";
import { Alert } from "react-native";
import { auth } from "../config/firebase";

export const useAuth = () => {
  // Yükleniyor durumu artık sadece burada yönetilecek
  const [isLoading, setIsLoading] = useState(false);

  // 1. GİRİŞ MOTORU
  const login = async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Hata", "Lütfen e-posta ve şifreni gir!");
      return false; // Başarısız olduğunu arayüze bildiriyoruz
    }
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return true; // Başarılı!
    } catch (error: any) {
      let msg = "Giriş yapılamadı. Lütfen tekrar dene.";
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        msg = "E-posta veya şifre hatalı!";
      } else if (error.code === "auth/invalid-email") {
        msg = "Geçersiz e-posta formatı!";
      }
      Alert.alert("Giriş Başarısız", msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // 2. KAYIT MOTORU
  const signup = async (email: string, password: string) => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Hata", "Lütfen e-posta ve şifre alanlarını doldur!");
      return false;
    }
    setIsLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Başarılı! 🎉", "Aramıza hoş geldin kaşif!");
      return true;
    } catch (error: any) {
      let msg = "Kayıt olurken bir hata oluştu.";
      if (error.code === "auth/email-already-in-use")
        msg = "Bu e-posta zaten kullanımda!";
      if (error.code === "auth/weak-password")
        msg = "Şifre en az 6 karakter olmalı!";
      if (error.code === "auth/invalid-email")
        msg = "Geçersiz e-posta formatı!";
      Alert.alert("Kayıt Hatası", msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // 3. ÇIKIŞ MOTORU
  const logout = async () =>{
    setIsLoading(true);
    try {
      await signOut(auth);
      return true;
    }catch(error) {
      Alert.alert('Hata!', 'Çıkış yapılırken bir sorun oluştu.')
    }finally{
      setIsLoading(false);
    }
  }

  // 4. ŞİFRE SIFIRLAMA MOTORU
  const resetPassword = async (email: string) => {
    if (!email.trim()) {
      Alert.alert("Hata", "Lütfen kayıtlı e-posta adresini gir!");
      return false;
    }
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert(
        "E-posta Gönderildi! 📧",
        "Şifre sıfırlama bağlantısı gönderildi.",
      );
      return true;
    } catch (error: any) {
      let msg = "İşlem başarısız oldu. Lütfen tekrar dene.";
      if (error.code === "auth/user-not-found")
        msg = "Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.";
      Alert.alert("Hata", msg);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // UI (Arayüz) dosyalarının kullanabilmesi için dışarıya aletleri veriyoruz
  return { isLoading, login, signup, resetPassword, logout };
};
