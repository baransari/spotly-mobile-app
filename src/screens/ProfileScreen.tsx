import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

//CUSTOM HOOKS
import { useAuth } from "../hooks/useAuth";
import { useProfile } from "../hooks/useProfile";

export default function ProfileScreen({ navigation }: any) {
  //1.ÇIKIŞ YAPMA FONKSİYONU
  const { logout, isLoading } = useAuth();

  //2.PROFIL VERİLERİNİ ÇEKME
  const { userEmail, bucketList, handleRemoveSpot } = useProfile();

  const handleLogout = async () => {
    const isSucces = await logout();

    if (isSucces) {
      navigation.replace("Auth");
    }
  };

  return (
    <View style={styles.container}>
      {/* HEADER : KULLANICI BİLGİLERİ */}
      <View style={styles.header}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>
            {userEmail?.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.emailText}>{userEmail}</Text>
        <Text style={styles.statsText}>
          {bucketList.length} Mekan Keşfedilmeyi Bekliyor..
        </Text>
      </View>

      {/* ORTA KISIM : GİDİLECEK YERLER LİSTESİ(REDUX) */}
      <View style={styles.listContainer}>
        <Text style={styles.listTitle}>Gidilecekler Listem</Text>

        {bucketList.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Listen şu an boş. Hemen yeni mekanlar keşfetmeye başla!
            </Text>
          </View>
        ) : (
          <FlatList
            data={bucketList}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.spotCard}>
                <View style={styles.spotInfo}>
                  <Text style={styles.spotTitle}>{item.title}</Text>
                  <Text style={styles.spotDesc}>{item.description}</Text>
                </View>

                {/* Listeden çıkarma butonu */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleRemoveSpot(item.id)}
                >
                  <Text style={styles.deleteIcon}>Sil</Text>
                </TouchableOpacity>
              </View>
            )}
          />
        )}
      </View>

      {/* FOOTER : ÇIKIŞ YAPMA BUTONU */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.logoutText}>Çıkış Yap</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

// TASARIM
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },

  header: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderColor: "#f3f4f6",
  },
  avatarCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#6366f1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  avatarText: { fontSize: 32, color: "white", fontWeight: "bold" },
  emailText: { fontSize: 20, fontWeight: "bold", color: "#111827" },
  statsText: { fontSize: 14, color: "#6b7280", marginTop: 5 },

  listContainer: { flex: 1, padding: 20 },
  listTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#374151",
    marginBottom: 15,
  },
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: {
    color: "#9ca3af",
    fontStyle: "italic",
    textAlign: "center",
    paddingHorizontal: 20,
  },

  spotCard: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  spotInfo: { flex: 1, paddingRight: 10 },
  spotTitle: { fontSize: 16, fontWeight: "bold", color: "#1f2937" },
  spotDesc: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  deleteButton: { padding: 5 },
  deleteIcon: { fontSize: 18 },

  footer: { padding: 20, paddingBottom: 30, backgroundColor: "white" },
  logoutButton: {
    backgroundColor: "#ef4444",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  logoutText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
