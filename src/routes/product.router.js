import { Router } from "express";
import passport from "passport";
import { authorizeRoles } from "../middlewares/authorization.js";
import uploader from "../utils/multerUtil.js"; // ✅ default import
import ProductController from "../controllers/product.controller.js";

const router = Router();



// 🔹 Consultas públicas
router.get("/", ProductController.getAll);
router.get("/:pid", ProductController.getById);

// 🔹 Operaciones solo admins
router.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  authorizeRoles("admin"),
  uploader.array("thumbnails", 3),
  ProductController.create
);

router.put(
  "/:pid",
  passport.authenticate("jwt", { session: false }),
  authorizeRoles("admin"),
  uploader.array("thumbnails", 3),
  ProductController.update
);

router.delete(
  "/:pid",
  passport.authenticate("jwt", { session: false }),
  authorizeRoles("admin"),
  ProductController.delete
);

export default router;










