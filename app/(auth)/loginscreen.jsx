import { useRouter } from "expo-router";
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import CustomAlert from "../../src/components/CustomAlert";
import { fakeLogin } from "../../src/fake/fakeAuth";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocused, setEmailFocused] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertData, setAlertData] = useState({
    title: "",
    message: "",
    type: "success", // success | error
  });

  const router = useRouter();

  // Fungsi login async
  const handleLogin = async () => {
    if (!email || !password) {
      setAlertData({
        title: "Oops",
        message: "Email dan password wajib diisi",
        type: "error",
      });
      setAlertVisible(true);
      return;
    }

    try {
      const result = await fakeLogin({ email, password });

      if (!result.success) {
        setAlertData({
          title: "Gagal",
          message: result.message,
          type: "error",
        });
        setAlertVisible(true);
        return;
      }

      setAlertData({
        title: "Berhasil",
        message: `Selamat datang, ${result.user.fullName}`,
        type: "success",
      });
      setAlertVisible(true);

      // redirect ke home / dashboard setelah modal alert
      setTimeout(() => {
        router.replace("/(tabs)");
      }, 500);
    } catch (error) {
      console.log(error);
      setAlertData({
        title: "Error",
        message: "Terjadi kesalahan saat login",
        type: "error",
      });
      setAlertVisible(true);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Text style={styles.logoIcon}>📱</Text>
          </View>
          <Text style={styles.appName}>DompetDigital</Text>
          <Text style={styles.subtitle}>
            Kelola keuanganmu dengan mudah dan aman
          </Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          {/* Email Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Email</Text>
            <View
              style={[
                styles.inputContainer,
                emailFocused && styles.inputContainerFocused,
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
                onFocus={() => setEmailFocused(true)}
                onBlur={() => setEmailFocused(false)}
              />
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Password</Text>
            <View
              style={[
                styles.inputContainer,
                passwordFocused && styles.inputContainerFocused,
              ]}
            >
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                placeholder="••••••••"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPassword}
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                onFocus={() => setPasswordFocused(true)}
                onBlur={() => setPasswordFocused(false)}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Text style={styles.eyeIcon}>{showPassword ? "👁️" : "👁️‍🗨️"}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Lupa password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            style={styles.loginButton}
            activeOpacity={0.8}
            onPress={handleLogin} // pakai async function
          >
            <Text style={styles.loginButtonText}>Masuk</Text>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>atau masuk dengan</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Social Login Buttons */}
          <View style={styles.socialButtonsContainer}>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialButtonText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.7}>
              <Text style={styles.socialIconFb}>f</Text>
              <Text style={styles.socialButtonText}>Facebook</Text>
            </TouchableOpacity>
          </View>

          {/* Register Link */}
          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>Belum punya akun? </Text>
            <TouchableOpacity
              onPress={() => router.push("/(auth)/registerscreen")}
            >
              <Text style={styles.registerLink}>Daftar sekarang</Text>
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
        onClose={() => setAlertVisible(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9", // slate-100
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  /* ===== Header ===== */
  header: {
    alignItems: "center",
    marginBottom: 36,
  },

  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    backgroundColor: "#1E3A8A", // deep blue
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
    elevation: 8,
  },

  logoIcon: {
    fontSize: 30,
    color: "#FFFFFF",
  },

  appName: {
    fontSize: 30,
    fontWeight: "800",
    color: "#0F172A", // slate-900
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: "#64748B", // slate-500
    textAlign: "center",
    paddingHorizontal: 30,
    lineHeight: 20,
  },

  /* ===== Card ===== */
  formCard: {
    backgroundColor: "rgba(255,255,255,0.95)",
    borderRadius: 24,
    padding: 26,
    shadowColor: "#0F172A",
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    elevation: 10,
  },

  /* ===== Input ===== */
  inputWrapper: {
    marginBottom: 22,
  },

  label: {
    fontSize: 12,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 8,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
  },

  inputContainerFocused: {
    borderColor: "#1E3A8A",
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  inputIcon: {
    fontSize: 18,
    marginRight: 12,
    color: "#64748B",
  },

  input: {
    flex: 1,
    fontSize: 15,
    fontWeight: "600",
    color: "#0F172A",
  },

  eyeButton: {
    paddingLeft: 8,
  },

  eyeIcon: {
    fontSize: 18,
  },

  /* ===== Forgot ===== */
  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 26,
  },

  forgotPasswordText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1E3A8A",
  },

  /* ===== Login Button ===== */
  loginButton: {
    height: 56,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 28,
    backgroundColor: "#1E3A8A",
    shadowColor: "#1E3A8A",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 18,
    elevation: 8,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    letterSpacing: 0.4,
  },

  /* ===== Divider ===== */
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 26,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#CBD5E1",
  },

  dividerText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#64748B",
    paddingHorizontal: 14,
  },

  /* ===== Social ===== */
  socialButtonsContainer: {
    flexDirection: "row",
    gap: 14,
    marginBottom: 26,
  },

  socialButton: {
    flex: 1,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    backgroundColor: "#FFFFFF",
    gap: 8,
  },

  socialIcon: {
    fontSize: 18,
    fontWeight: "800",
    color: "#4285F4",
  },

  socialIconFb: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1877F2",
  },

  socialButtonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
  },

  /* ===== Register ===== */
  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  registerText: {
    fontSize: 14,
    color: "#64748B",
  },

  registerLink: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E3A8A",
  },
});
