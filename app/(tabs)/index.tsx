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
import { getMe } from "../../src/services/authServices";
import BottomNav from "../components/BottomNav";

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
        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/transactions")}>
            <View style={styles.actionIcon}>
              <MaterialIcons name="add" size={24} color="#224299ff" />
            </View>
            <Text style={styles.actionText}>Add</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/transactions")}>
            <View style={styles.actionIcon}>
              <MaterialIcons name="swap-horiz" size={24} color="#224299ff" />
            </View>
            <Text style={styles.actionText}>Transfer</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionBtn} onPress={() => router.push("/transactions")}>
            <View style={styles.actionIcon}>
              <MaterialIcons name="receipt" size={24} color="#224299ff" />
            </View>
            <Text style={styles.actionText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* Main Features */}
        <Text style={styles.sectionTitle}>Features</Text>
        <View style={styles.featuresGrid}>
          {/* Transactions */}
          <TouchableOpacity style={styles.featureCard} onPress={() => router.push("/transactions")}>
            <View style={styles.featureIcon}>
              <MaterialIcons name="account-balance-wallet" size={28} color="#1E3A8A" />
            </View>
            <Text style={styles.featureTitle}>Transactions</Text>
            <Text style={styles.featureSubtitle}>Manage income & expenses</Text>
          </TouchableOpacity>

          {/* Budget */}
          <TouchableOpacity style={styles.featureCard} onPress={() => router.push("/budget")}>
            <View style={styles.featureIcon}>
              <MaterialIcons name="pie-chart" size={28} color="#1E3A8A" />
            </View>
            <Text style={styles.featureTitle}>Budget</Text>
            <Text style={styles.featureSubtitle}>Track spending limits</Text>
          </TouchableOpacity>

          {/* Savings Goals */}
          <TouchableOpacity style={styles.featureCard} onPress={() => console.log("Savings - Coming soon")}>
            <View style={styles.featureIcon}>
              <MaterialIcons name="savings" size={28} color="#1E3A8A" />
            </View>
            <Text style={styles.featureTitle}>Savings</Text>
            <Text style={styles.featureSubtitle}>Achieve financial goals</Text>
          </TouchableOpacity>

          {/* Reports */}
          <TouchableOpacity style={styles.featureCard} onPress={() => console.log("Reports - Coming soon")}>
            <View style={styles.featureIcon}>
              <MaterialIcons name="bar-chart" size={28} color="#1E3A8A" />
            </View>
            <Text style={styles.featureTitle}>Reports</Text>
            <Text style={styles.featureSubtitle}>View financial insights</Text>
          </TouchableOpacity>
        </View>

        {/* Shopping List */}
        <Text style={styles.sectionTitle}>Shopping</Text>
        <TouchableOpacity style={styles.shoppingCard} onPress={() => console.log("Shopping - Coming soon")}>
          <View style={styles.shoppingIcon}>
            <MaterialIcons name="shopping-cart" size={28} color="#059669" />
          </View>
          <View style={styles.shoppingContent}>
            <Text style={styles.shoppingTitle}>Shopping List</Text>
            <Text style={styles.shoppingSubtitle}>Plan your purchases</Text>
          </View>
          <MaterialIcons name="chevron-right" size={20} color="#9CA3AF" />
        </TouchableOpacity>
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

  // Quick Actions
  quickActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  actionBtn: {
    alignItems: "center",
    flex: 1,
  },

  actionIcon: {
    backgroundColor: "#EDEEF8",
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  actionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#374151",
  },

  // Section Title
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 16,
  },

  // Features Grid
  featuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 24,
  },

  featureCard: {
    backgroundColor: "#FFFFFF",
    width: "48%",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  featureIcon: {
    backgroundColor: "#EFF6FF",
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },

  featureTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
    textAlign: "center",
  },

  featureSubtitle: {
    fontSize: 11,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 14,
  },

  // Shopping Card
  shoppingCard: {
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 100, // Extra space for bottom nav
  },

  shoppingIcon: {
    backgroundColor: "#ECFDF5",
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },

  shoppingContent: {
    flex: 1,
  },

  shoppingTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1F2937",
    marginBottom: 4,
  },

  shoppingSubtitle: {
    fontSize: 13,
    color: "#6B7280",
  },
});
