import express from "express";
const router=express.Router();
import { addPostCategory,getAllPostCategory,getPostCategory,updatePostCategory,deletePostCategory } from "../controller/postCategoryController.js";
import{verifyToken} from "../middleware/authMiddleware.js";
import {allowRoles} from "../middleware/roleMiddleware.js";

router.post("/",verifyToken,allowRoles("admin"),addPostCategory);
router.get("/",verifyToken,allowRoles("admin"),getAllPostCategory);
router.get("/:id",verifyToken,allowRoles("admin"),getPostCategory);
router.put("/:id",verifyToken,allowRoles("admin"),updatePostCategory);
router.delete("/:id",verifyToken,allowRoles("admin"),deletePostCategory);

export default router;