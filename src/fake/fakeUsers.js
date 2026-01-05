import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS_KEY = "users";

export const fakeDB = {
  async getUsers() {
    const json = await AsyncStorage.getItem(USERS_KEY);
    return json ? JSON.parse(json) : [];
  },

  async findByEmail(email) {
    const users = await this.getUsers();
    return users.find((u) => u.email === email);
  },

  async addUser(user) {
    const users = await this.getUsers();
    users.push(user);
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users));
    return user;
  },
};
