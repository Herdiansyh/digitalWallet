import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function LogoutAlert({ visible, onCancel, onConfirm }) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      statusBarTranslucent
    >
      <View style={styles.alertOverlay}>
        <View style={styles.alertBox}>
          <Text style={styles.alertTitle}>Konfirmasi Logout</Text>
          <Text style={styles.alertMessage}>Yakin mau keluar dari akun?</Text>

          <View style={styles.alertActions}>
            <TouchableOpacity
              style={styles.alertCancel}
              onPress={onCancel}
              activeOpacity={0.8}
            >
              <Text style={styles.alertCancelText}>Batal</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.alertConfirm}
              onPress={onConfirm}
              activeOpacity={0.8}
            >
              <Text style={styles.alertConfirmText}>Logout</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  alertOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.45)",
    justifyContent: "center",
    alignItems: "center",
  },

  alertBox: {
    width: "80%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
  },

  alertTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    textAlign: "center",
  },

  alertMessage: {
    fontSize: 13,
    color: "#475569",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 20,
  },

  alertActions: {
    flexDirection: "row",
    gap: 12,
  },

  alertCancel: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
  },

  alertCancelText: {
    fontWeight: "700",
    color: "#334155",
  },

  alertConfirm: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#DC2626",
    alignItems: "center",
  },

  alertConfirmText: {
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
