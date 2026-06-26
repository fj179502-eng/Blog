import express from "express";
const router = express.Router();
import { addPost, getAllPost, getPost, updatePost, deletePost } from "../controller/postcontroller.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

router.post("/", verifyToken, allowRoles("admin", "user"), addPost);
router.get("/", verifyToken, allowRoles("admin", "user"), getAllPost);
router.get("/:id", verifyToken, allowRoles("admin", "user"), getPost);
router.put("/:id", verifyToken, allowRoles("admin"), updatePost);
router.delete("/:id", verifyToken, allowRoles("admin"), deletePost);

export default router;
