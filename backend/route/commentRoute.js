import express from "express";
const router = express.Router();
import { addComment, getAllComment, getComment, updateComment, deleteComment } from "../controller/commentController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

router.post("/", verifyToken, allowRoles('user'), addComment);
router.get("/", verifyToken, getAllComment);
router.get("/:id", verifyToken, allowRoles('admin', 'user'), getComment);
router.put("/:id", verifyToken, allowRoles('admin', 'user'), updateComment);
router.delete("/:id", verifyToken, allowRoles('admin', 'user'), deleteComment);
 
export default router;