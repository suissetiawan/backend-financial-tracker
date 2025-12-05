import express from "express";
import { registerUser, loginUser, refreshToken, getProfile, updateProfile } from "./user.controller.js";
import { protect } from "../../middlewares/auth.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/refresh", refreshToken);

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

export default router;
