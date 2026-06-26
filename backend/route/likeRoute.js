import express from "express";
const router=express.Router();
import { addLike,getAllLike,getLike,updateLike,deleteLike } from "../controller/likeController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user"),addLike);
router.get("/",verifyToken,allowRoles("user"),getAllLike);
router.get("/:id",verifyToken,allowRoles("user"),getLike);
router.put("/:id",verifyToken,allowRoles("user"),updateLike);
router.delete("/:id",verifyToken,allowRoles("user"),deleteLike);

export default router;
