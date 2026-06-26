import express from "express";
const router=express.Router();
import { addNotification,getAllNotification,getNotification,updateNotification,deleteNotification } from "../controller/notificationController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user"),addNotification);
router.get("/", verifyToken, getAllNotification);
// router.get("/:id",verifyToken,allowRoles("user,admin"),getNotification);
router.get("/:id",verifyToken,getNotification);
router.put("/:id",verifyToken,allowRoles("user"),updateNotification);
router.delete("/:id",verifyToken,allowRoles("admin"),deleteNotification);

export default router;
