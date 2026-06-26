import express from "express";
const router = express.Router();
import { register, login, getUser, getUsers } from "../controller/authController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

router.post("/register", register);
router.post("/login", login);
router.get("/user", verifyToken, getUser);
router.get("/users", verifyToken, getUsers);

export default router;