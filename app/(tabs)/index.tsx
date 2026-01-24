import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import BottomNav from "../../src/components/BottomNav";
import { getMe } from "../../src/services/authServices";

export default function HomeScreen() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await getMe();
        setUser(data);
        console.log("User berhasil diambil:", data);
      } catch (error) {
        console.log("Gagal ambil user", error.response?.data);
      }
    };

    fetchUser();
  }, []);
  console.log(user);
  const router = useRouter();
  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity onPress={() => router.push("/(tabs)/profile")}>
              <Image
                source={require("../../assets/images/profile.png")}
                style={{ width: 40, height: 40, borderRadius: 10 }}
              />
            </TouchableOpacity>
            <View>
              <Text style={styles.welcome}>Welcome back</Text>
              <Text style={styles.name}>{user ? user.name : "Loading..."}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.bell}>
            <Ionicons name="notifications-outline" size={22} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Balance Card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Total Balance</Text>
          <Text style={styles.balanceAmount}>Rp.12.450.000</Text>
        </View>
        <View
          style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-around",
          }}
        >
          <View
            style={{
              width: 60, // container cukup besar
              height: 60,
              backgroundColor: "white",
              borderRadius: 10, // setengah dari width/height untuk bulat
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              display: "flex",
            }}
          >
            <TouchableOpacity
              style={{
                borderRadius: 10,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#edeef8ff",
                padding: 7,
              }}
            >
              <MaterialIcons name="send" size={24} color="#224299ff" />{" "}
            </TouchableOpacity>{" "}
          </View>
          <View
            style={{
              width: 60, // container cukup besar
              height: 60,
              backgroundColor: "white",
              borderRadius: 10, // setengah dari width/height untuk bulat
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              display: "flex",
            }}
          >
            <TouchableOpacity
              style={{
                borderRadius: 10,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#edeef8ff",
                padding: 7,
              }}
            >
              <MaterialIcons name="send" size={24} color="#224299ff" />{" "}
            </TouchableOpacity>{" "}
          </View>
          <View
            style={{
              width: 60, // container cukup besar
              height: 60,
              backgroundColor: "white",
              borderRadius: 10, // setengah dari width/height untuk bulat
              alignItems: "center",
              justifyContent: "center",
              padding: 10,
              display: "flex",
            }}
          >
            <TouchableOpacity
              style={{
                borderRadius: 10,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#edeef8ff",
                padding: 7,
              }}
            >
              <MaterialIcons name="send" size={24} color="#224299ff" />{" "}
            </TouchableOpacity>{" "}
          </View>
        </View>
      </ScrollView>
      <View style={styles.navBottom}>
        <BottomNav />
      </View>
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FB",
    padding: 20,
  },
  navBottom: {
    position: "absolute", // gunakan absolute
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    paddingHorizontal: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  welcome: {
    fontSize: 14,
    color: "#6B7280",
  },

  name: {
    fontSize: 20,
    fontWeight: "700",
  },

  bell: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 12,
  },

  balanceCard: {
    backgroundColor: "#1E3A8A",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  balanceLabel: {
    color: "#E0E7FF",
    fontSize: 14,
  },

  balanceAmount: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "700",
    marginVertical: 10,
  },

  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  cardNumber: {
    color: "#E0E7FF",
  },

  cardType: {
    color: "#E0E7FF",
    fontWeight: "600",
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  actionBtn: {
    backgroundColor: "#fff",
    width: "30%",
    paddingVertical: 15,
    borderRadius: 16,
    alignItems: "center",
  },

  actionText: {
    marginTop: 6,
    fontSize: 13,
    fontWeight: "600",
  },

  saveCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 20,
  },

  saveTitle: {
    fontWeight: "700",
  },

  saveDesc: {
    color: "#6B7280",
    fontSize: 12,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  sectionTitle: {
    fontWeight: "700",
    fontSize: 16,
  },

  seeAll: {
    color: "#4F46E5",
    fontWeight: "600",
  },

  transaction: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  transTitle: {
    fontWeight: "600",
  },

  transSub: {
    color: "#6B7280",
    fontSize: 12,
  },

  transAmount: {
    fontWeight: "700",
  },
});
