import express from "express";
const router=express.Router();
import { addFollower,getAllFollower,getFollower,updateFollower,deleteFollower } from "../controller/followerController.js";
import {verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("user","admin"),addFollower);
router.get("/",verifyToken,allowRoles("user","admin"),getAllFollower);
router.get("/:id",verifyToken,allowRoles("user","admin"),getFollower);
router.put("/:id",verifyToken,allowRoles("user","admin"),updateFollower);
router.delete("/:id",verifyToken,allowRoles("user","admin"),deleteFollower);

export default router;