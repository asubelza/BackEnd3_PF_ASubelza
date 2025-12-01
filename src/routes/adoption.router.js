import { Router } from "express";
import AdoptionController from "../controllers/adoption.controller.js";

const router = Router();

router.get("/", AdoptionController.getAll);
router.get("/:id", AdoptionController.getById);
router.post("/", AdoptionController.create);
router.put("/:id", AdoptionController.update);
router.delete("/:id", AdoptionController.delete);

export default router;
