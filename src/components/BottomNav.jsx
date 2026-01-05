import { StyleSheet, TouchableOpacity, View } from "react-native";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";

export default function BottomNav() {
  return (
    <View style={styles.navContainer}>
      <View style={styles.navWrapper}>
        {/* Home */}
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="home" size={28} color="#94A3B8" />
        </TouchableOpacity>

        {/* Receipt / Transactions */}
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="receipt-long" size={28} color="#2563EB" />
          <View style={styles.dot} />
        </TouchableOpacity>

        {/* Center QR Button */}
        <View style={styles.centerButtonWrapper}>
          <TouchableOpacity style={styles.centerButton}>
            <MaterialIcons name="qr-code-scanner" size={32} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Wallet */}
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons
            name="account-balance-wallet"
            size={28}
            color="#94A3B8"
          />
        </TouchableOpacity>

        {/* Profile */}
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="person" size={28} color="#94A3B8" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255,255,255,0.95)",
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    display: "flex",
    gap: 10,
  },
  navWrapper: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    height: 80,
  },
  navItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#2563EB",
    marginTop: 2,
  },
  centerButtonWrapper: {
    position: "relative",
    top: -20,
  },
  centerButton: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 4,
    borderColor: "#fff",
  },
});
