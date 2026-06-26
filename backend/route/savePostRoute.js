import express from "express";
const router=express.Router();
import { addSavePost,getAllSavePost,getSavePost,updateSavePost,deleteSavePost } from "../controller/savepostController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user"),addSavePost);
router.get("/",verifyToken,allowRoles("user"),getAllSavePost);
router.get("/:id",verifyToken,allowRoles("user"),getSavePost);
router.put("/:id",verifyToken,allowRoles("user"),updateSavePost);
router.delete("/:id",verifyToken,allowRoles("user"),deleteSavePost);

export default router;
