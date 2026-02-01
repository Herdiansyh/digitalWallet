import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";

export const login = async ({ email, password }) => {
  try {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    const { token, user } = response.data.data;

    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("user", JSON.stringify(user));

    return {
      success: true,
      user,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Email atau password salah",
    };
  }
};

export const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);

    const { token, user } = response.data.data;

    await AsyncStorage.setItem("token", token);
    await AsyncStorage.setItem("user", JSON.stringify(user));

    return { status: true, data: response.data.data };
  } catch (error) {
    console.log("REGISTER ERROR:", error.response?.data || error.message);
    return {
      status: false,
      message: error.response?.data?.message || "Gagal mendaftar",
    };
  }
};

export const updatePassword = async (passwordData) => {
  try {
    const response = await api.put("/auth/password", passwordData);
    
    return { 
      success: true, 
      message: response.data.message 
    };
  } catch (error) {
    console.log("UPDATE PASSWORD ERROR:", error.response?.data || error.message);
    return {
      success: false,
      message: error.response?.data?.message || "Gagal memperbarui password",
    };
  }
};

export const updateProfile = async (profileData) => {
  try {
    const response = await api.put("/auth/profile", profileData);
    
    // Update stored user data
    await AsyncStorage.setItem("user", JSON.stringify(response.data.data));
    
    return { 
      success: true, 
      data: response.data.data,
      message: response.data.message 
    };
  } catch (error) {
    console.log("UPDATE PROFILE ERROR:", error.response?.data || error.message);
    return {
      success: false,
      message: error.response?.data?.message || "Gagal memperbarui profile",
    };
  }
};

export const getMe = async () => {
  const response = await api.get("/auth/me");
  return response.data.data;
};
