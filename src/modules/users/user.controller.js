import asyncHandler from "express-async-handler";
import User from "./user.model.js";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../../utils/token.js";

// @desc Register user
// @route POST /api/users/register
// @access Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please provide name, email and password");
  }
  const exists = await User.findOne({ email });
  if (exists) {
    res.status(400);
    throw new Error("Email already registered");
  }
  const user = await User.create({ name, email, password });
  res.status(201).json({
    id: user._id,
    name: user.name,
    email: user.email,
    token: generateAccessToken({ id: user._id }),
    refreshToken: generateRefreshToken({ id: user._id }),
  });
});

// @desc Login user
// @route POST /api/users/login
// @access Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (user && (await user.matchPassword(password))) {
    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      token: generateAccessToken({ id: user._id }),
      refreshToken: generateRefreshToken({ id: user._id }),
    });
  } else {
    res.status(401);
    throw new Error("Invalid credentials");
  }
});

// @desc Refresh access token
// @route POST /api/users/refresh
// @access Public (requires refresh token)
export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    res.status(400);
    throw new Error("Refresh token required");
  }
  try {
    const payload = verifyRefreshToken(refreshToken);
    const user = await User.findById(payload.id);
    if (!user) {
      res.status(401);
      throw new Error("User not found for refresh");
    }
    res.json({
      token: generateAccessToken({ id: user._id }),
      refreshToken: generateRefreshToken({ id: user._id }),
    });
  } catch (err) {
    res.status(401);
    throw new Error("Invalid refresh token");
  }
});

// @desc Get current user profile
// @route GET /api/users/profile
// @access Private
export const getProfile = asyncHandler(async (req, res) => {
  const user = req.user;
  res.json({
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  });
});

// @desc Update profile
// @route PUT /api/users/profile
// @access Private
export const updateProfile = asyncHandler(async (req, res) => {
  const user = req.user;
  const { name, email, password } = req.body;
  if (name) user.name = name;
  if (email) user.email = email;
  if (password) user.password = password;
  const updated = await user.save();
  res.json({
    id: updated._id,
    name: updated.name,
    email: updated.email,
  });
});
