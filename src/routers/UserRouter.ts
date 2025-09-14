import { Router } from "express";
import { userController } from "../controllers/UserController.js";

const router = Router();
router.get("/", userController.getUsers);
router.get("/:id", userController.getUser);
router.post("/", userController.createUser);

export default router;