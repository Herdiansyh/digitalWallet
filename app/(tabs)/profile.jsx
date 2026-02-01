import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import LogoutAlert from "../../src/components/LogoutAlert";
import { getMe } from "../../src/services/authServices";
import BottomNav from "../components/BottomNav";

export default function Profile() {
  const [faceId, setFaceId] = useState(true);
  const router = useRouter();
  const [showLogoutAlert, setShowLogoutAlert] = useState(false);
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
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerIcon}
          onPress={() => router.push("/")}
        >
          <Text style={styles.icon}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <TouchableOpacity style={styles.headerIcon}>
          <Text style={styles.icon}>⚙️</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Avatar */}
        <View style={styles.profileSection}>
         
          <Text style={styles.name}>{user ? user.name : "Loading..."}</Text>
          <Text style={styles.email}>{user ? user.email : "loading"}</Text>
        </View>

        {/* Account Settings */}
        <Text style={styles.sectionTitle}>Account Settings</Text>
        <View style={styles.listCard}>
          <Divider />
          <ListItem
            title="Edit Profile"
            subtitle="Update your information"
            onPress={() => router.push("/(tabs)/edit-profile")}
          />
          <Divider />
          <ListItem title="Change Password" subtitle="Update your password"  onPress={()=> router.push("/(tabs)/edit-password")}/>
          <Divider />
          <ListItem title="Privacy & Security" />
        </View>

        {/* Preferences */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.listCard}>
          <View style={styles.listRow}>
            <Text style={styles.listTitle}>Face ID Login</Text>
            <Switch value={faceId} onValueChange={setFaceId} />
          </View>
          <Divider />
          <ListItem title="Help & Support" />
          <Divider />
          <ListItem title="About" subtitle="App version and info" />
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={() => setShowLogoutAlert(true)}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>DompetDigital v1.0.0</Text>
      </ScrollView>
      
      {/* Bottom Navigation */}
      <BottomNav />
      
      <LogoutAlert
        visible={showLogoutAlert}
        onCancel={() => setShowLogoutAlert(false)}
        onConfirm={() => {
          setShowLogoutAlert(false);
          router.replace("/(auth)/loginscreen");
        }}
      />
    </SafeAreaView>
  );
}

/* ===== Helper Components ===== */
const ListItem = ({ title, subtitle, onPress }) => (
  <TouchableOpacity style={styles.listRow} onPress={onPress}>
    <View>
      <Text style={styles.listTitle}>{title}</Text>
      {subtitle && <Text style={styles.listSubtitle}>{subtitle}</Text>}
    </View>
    <Text style={styles.chevron}>›</Text>
  </TouchableOpacity>
);

const Divider = () => <View style={styles.divider} />;

/* ===== Styles ===== */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  header: {
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderColor: "#E2E8F0",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0F172A",
  },

  headerIcon: {
    width: 40,
    alignItems: "center",
  },

  icon: {
    fontSize: 18,
  },

  content: {
    padding: 20,
    paddingBottom: 120, // Extra space for bottom nav
  },

  profileSection: {
    alignItems: "center",
    marginBottom: 28,
  },

  avatarWrapper: {
    position: "relative",
    marginBottom: 12,
  },

  avatar: {
    width: 112,
    height: 112,
    borderRadius: 56,
  },

  editBadge: {
    position: "absolute",
    bottom: 4,
    right: 4,
    backgroundColor: "#0F172A",
    borderRadius: 12,
    padding: 6,
  },

  editIcon: {
    color: "#FFFFFF",
    fontSize: 12,
  },

  name: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
  },

  username: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 2,
  },

  badge: {
    marginTop: 10,
    paddingHorizontal: 14,
    paddingVertical: 6,
    backgroundColor: "#F1F5F9",
    borderRadius: 999,
  },

  badgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
  },

  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },

  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#0F172A",
  },

  statLabel: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 4,
  },

  qrCard: {
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 20,
    marginBottom: 28,
  },

  qrTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  qrSubtitle: {
    fontSize: 13,
    color: "#CBD5E1",
    marginTop: 4,
  },

  qrButton: {
    marginTop: 14,
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },

  qrButtonText: {
    fontWeight: "700",
    color: "#0F172A",
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 10,
  },

  listCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 24,
    overflow: "hidden",
  },

  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },

  listTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0F172A",
  },

  listSubtitle: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 2,
  },

  chevron: {
    fontSize: 20,
    color: "#94A3B8",
  },

  divider: {
    height: 1,
    backgroundColor: "#E2E8F0",
    marginLeft: 16,
  },

  logoutButton: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },

  logoutText: {
    color: "#DC2626",
    fontWeight: "700",
  },

  version: {
    marginTop: 16,
    fontSize: 11,
    color: "#94A3B8",
    textAlign: "center",
    fontWeight: "600",
  },
});
