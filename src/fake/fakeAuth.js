import { fakeDB } from "./fakeUsers";

export const fakeRegister = async ({
  fullName,
  email,
  phoneNumber,
  password,
}) => {
  const existingUser = await fakeDB.findByEmail(email);

  if (existingUser) {
    return { success: false, message: "Email sudah terdaftar" };
  }

  const newUser = {
    id: Date.now().toString(),
    fullName,
    email,
    phoneNumber,
    password,
    createdAt: new Date().toISOString(),
  };

  await fakeDB.addUser(newUser);
  console.log("registered", newUser);

  return { success: true, user: newUser };
};

export const fakeLogin = async ({ email, password }) => {
  const user = await fakeDB.findByEmail(email);

  if (!user) return { success: false, message: "Email tidak terdaftar" };
  if (user.password !== password)
    return { success: false, message: "Password salah" };

  return { success: true, user };
};
