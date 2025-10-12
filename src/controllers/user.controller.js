import UserService from "../services/user.service.js";
import { generateToken } from "../utils/generateToken.js";
import UserDTO from "../dto/user.dto.js";

class UserController {
  async register(req, res, next) {
    try {
      const user = await UserService.register(req.body);
      const token = generateToken(user);
      const safeUser = new UserDTO(user);

      res.status(201).json({ status: "success", payload: safeUser, token });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const user = await UserService.login(email, password);

      const token = generateToken(user);
      const safeUser = new UserDTO(user);

      res.json({ status: "success", payload: safeUser, token });
    } catch (error) {
      next(error);
    }
  }

  async getCurrent(req, res, next) {
    try {
      const safeUser = new UserDTO(req.user);
      res.json({ status: "success", payload: safeUser });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();

