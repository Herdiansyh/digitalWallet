import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "./api";

export const login = async ({ email, password }) => {
  try {
    const response = await api.post("/login", {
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

export const register = async (formData) => {
  try {
    const response = await api.post("/register", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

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

export const getMe = async () => {
  const response = await api.get("/me");
  return response.data;
};
