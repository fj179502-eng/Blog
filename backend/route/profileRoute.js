import express from "express";
const router = express.Router();
import { addProfile, getAllProfile, getProfile, updateProfile, deleteProfile } from "../controller/profileController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

import multer from "multer";
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});
const upload = multer({ storage: storage });
router.post("/", verifyToken, allowRoles("user"), upload.single("image"), addProfile);
router.get("/", verifyToken, allowRoles("user"), getAllProfile);
router.get("/:id", verifyToken, allowRoles("user"), getProfile);
router.put("/:id", verifyToken, allowRoles("user"), upload.single("image"), updateProfile);
router.delete("/:id", verifyToken, allowRoles("user"), deleteProfile);

export default router;