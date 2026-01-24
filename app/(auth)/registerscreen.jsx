import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CustomAlert from "../../src/components/CustomAlert";
import { register } from "../../src/services/authServices";
export default function RegisterScreen() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [focusedInput, setFocusedInput] = useState(null);

  const [alertVisible, setAlertVisible] = useState(false);
  const [alertData, setAlertData] = useState({
    title: "",
    message: "",
    type: "success", // success | error
  });

  const router = useRouter();
  const [photo, setPhoto] = useState(null);
  const handleRegister = async () => {
    if (!fullName || !email || !phoneNumber || !password || !confirmPassword) {
      setAlertData({
        title: "Oops",
        message: "Semua field wajib diisi",
        type: "error",
      });
      setAlertVisible(true);
      return;
    }

    if (password !== confirmPassword) {
      setAlertData({
        title: "Oops",
        message: "Password dan konfirmasi tidak sama",
        type: "error",
      });
      setAlertVisible(true);
      return;
    }

    if (!photo) {
      setAlertData({
        title: "Oops",
        message: "Foto profil wajib diisi",
        type: "error",
      });
      setAlertVisible(true);
      return;
    }

    try {
      const formData = new FormData();

      // HARUS SESUAI BACKEND
      formData.append("name", fullName);
      formData.append("email", email);
      formData.append("nomor", phoneNumber);
      formData.append("password", password);

      formData.append("photo_path", {
        uri: photo.uri,
        name: "profile.jpg",
        type: "image/jpeg",
      });

      const result = await register(formData);

      if (!result?.status) {
        setAlertData({
          title: "Gagal",
          message: result?.message || "Registrasi gagal",
          type: "error",
        });
        setAlertVisible(true);
        return;
      }

      setAlertData({
        title: "Berhasil",
        message: "Registrasi berhasil, silakan login",
        type: "success",
      });
      setAlertVisible(true);
    } catch (error) {
      console.log("REGISTER ERROR:", error?.response?.data || error);

      setAlertData({
        title: "Error",
        message: "Terjadi kesalahan saat mendaftar",
        type: "error",
      });
      setAlertVisible(true);
    }
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      setAlertData({
        title: "Izin ditolak",
        message: "Aplikasi perlu izin akses galeri",
        type: "error",
      });
      setAlertVisible(true);
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setPhoto(result.assets[0]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>📱</Text>
          </View>
          <Text style={styles.appName}>Daftar Akun Baru</Text>
          <Text style={styles.subtitle}>
            Mulai kelola keuanganmu dengan lebih baik
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Photo Upload */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Foto Profil</Text>

            <TouchableOpacity style={styles.photoUpload} onPress={pickImage}>
              {photo ? (
                <Image
                  source={{ uri: photo.uri }}
                  style={styles.photoPreview}
                />
              ) : (
                <Text style={styles.photoPlaceholder}>📷 Pilih Foto</Text>
              )}
            </TouchableOpacity>
          </View>

          {/* Full Name */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Nama Lengkap</Text>
            <View
              style={[
                styles.inputContainer,
                focusedInput === "fullName" && styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>👤</Text>
              <TextInput
                placeholder="Masukkan nama lengkap"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                onFocus={() => setFocusedInput("fullName")}
                onBlur={() => setFocusedInput(null)}
              />
            </View>
          </View>

          {/* Email */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <View
              style={[
                styles.inputContainer,
                focusedInput === "email" && styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>📧</Text>
              <TextInput
                placeholder="contoh@email.com"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                onFocus={() => setFocusedInput("email")}
                onBlur={() => setFocusedInput(null)}
              />
            </View>
          </View>

          {/* Phone Number */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Nomor Telepon</Text>
            <View
              style={[
                styles.inputContainer,
                focusedInput === "phone" && styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>📱</Text>
              <TextInput
                placeholder="08xxxxxxxxxx"
                placeholderTextColor="#9CA3AF"
                style={styles.input}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                onFocus={() => setFocusedInput("phone")}
                onBlur={() => setFocusedInput(null)}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Password</Text>
            <View
              style={[
                styles.inputContainer,
                focusedInput === "password" && styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                placeholder="Minimal 8 karakter"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setFocusedInput("password")}
                onBlur={() => setFocusedInput(null)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeIcon}>{showPassword ? "👁️" : "👁️‍🗨️"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Confirm Password */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Konfirmasi Password</Text>
            <View
              style={[
                styles.inputContainer,
                focusedInput === "confirmPassword" &&
                  styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                placeholder="Ulangi password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showConfirmPassword}
                style={styles.input}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                onFocus={() => setFocusedInput("confirmPassword")}
                onBlur={() => setFocusedInput(null)}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeIcon}>
                  {showConfirmPassword ? "👁️" : "👁️‍🗨️"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Terms */}
          <TouchableOpacity
            style={styles.checkboxContainer}
            onPress={() => setAgreeToTerms(!agreeToTerms)}
            activeOpacity={0.7}
          >
            <View
              style={[styles.checkbox, agreeToTerms && styles.checkboxChecked]}
            >
              {agreeToTerms && <Text style={styles.checkmark}>✓</Text>}
            </View>
            <Text style={styles.checkboxText}>
              Saya setuju dengan{" "}
              <Text style={styles.linkText}>Syarat & Ketentuan</Text> dan{" "}
              <Text style={styles.linkText}>Kebijakan Privasi</Text>
            </Text>
          </TouchableOpacity>

          {/* Register Button */}
          <TouchableOpacity
            style={[
              styles.registerButton,
              !agreeToTerms && styles.registerButtonDisabled,
            ]}
            activeOpacity={0.8}
            disabled={!agreeToTerms}
            onPress={handleRegister}
          >
            <Text style={styles.registerButtonText}>Daftar Sekarang</Text>
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Sudah punya akun? </Text>
            <TouchableOpacity
              onPress={() => router.push("/(auth)/loginscreen")}
            >
              <Text style={styles.loginLink}>Masuk</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Custom Alert */}
      <CustomAlert
        visible={alertVisible}
        title={alertData.title}
        message={alertData.message}
        type={alertData.type}
        onClose={() => {
          setAlertVisible(false);
          if (alertData.type === "success") {
            router.replace("/(auth)/loginscreen");
          }
        }}
      />
    </SafeAreaView>
  );
}

// Gunakan styles yang sama dengan versi sebelumnya
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F9FAFB" },
  scrollContent: { flexGrow: 1, paddingHorizontal: 24, paddingVertical: 40 },
  header: { alignItems: "center", marginBottom: 32 },
  logoContainer: {
    width: 56,
    height: 56,
    backgroundColor: "#fff",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  logoIcon: { fontSize: 28 },
  appName: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 8,
  },
  photoUpload: {
    height: 120,
    borderRadius: 12,
    backgroundColor: "#F3F4F6",
    borderWidth: 2,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    alignItems: "center",
  },

  photoPreview: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
  },

  photoPlaceholder: {
    color: "#6B7280",
    fontSize: 14,
  },

  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    paddingHorizontal: 20,
  },
  formCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  inputWrapper: { marginBottom: 16 },
  label: { fontSize: 14, fontWeight: "500", color: "#374151", marginBottom: 8 },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#E5E7EB",
    paddingHorizontal: 14,
  },
  inputContainerFocused: { borderColor: "#2563EB", backgroundColor: "#FFFFFF" },
  inputIcon: { fontSize: 18, marginRight: 10 },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#111827",
    outlineStyle: "none",
  },
  eyeButton: { padding: 4 },
  eyeIcon: { fontSize: 18 },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 24,
    marginTop: 8,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: "#D1D5DB",
    borderRadius: 4,
    marginRight: 12,
    marginTop: 2,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxChecked: { backgroundColor: "#2563EB", borderColor: "#2563EB" },
  checkmark: { color: "#FFFFFF", fontSize: 14, fontWeight: "700" },
  checkboxText: { flex: 1, fontSize: 13, color: "#6B7280", lineHeight: 20 },
  linkText: { color: "#2563EB", fontWeight: "500" },
  registerButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 24,
  },
  registerButtonDisabled: { backgroundColor: "#9CA3AF", opacity: 0.6 },
  registerButtonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "600" },
  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loginText: { fontSize: 14, color: "#6B7280" },
  loginLink: { fontSize: 14, fontWeight: "600", color: "#2563EB" },
});
