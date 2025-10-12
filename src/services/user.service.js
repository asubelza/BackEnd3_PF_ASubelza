import { userDBManager } from "../dao/userDBManager.js"; // reemplaza user.dao.js
import bcrypt from "bcrypt";

const UserService = new userDBManager();

export default {
  register: async (userData) => {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = await UserService.createUser({ ...userData, password: hashedPassword });
    return user;
  },

  login: async (email, password) => {
    const user = await UserService.getUserByEmail(email);
    if (!user) throw new Error("Usuario no encontrado");

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new Error("Contraseña incorrecta");

    return user;
  },

  getCurrent: async (user) => {
    // Devuelve solo campos seguros
    const { password, ...safeUser } = user;
    return safeUser;
  },
};



