import jwt from "jsonwebtoken";

export const generateAccessToken = (payload) => {
  const secret = process.env.JWT_SECRET;
  const expiredIn = process.env.JWT_EXPIRES_IN || "15m";
  return jwt.sign(payload, secret, { expiresIn: expiredIn });
};

export const generateRefreshToken = (payload) => {
  const secret = process.env.JWT_REFRESH_SECRET;
  const expiredIn = process.env.JWT_REFRESH_EXPIRES_IN || "7d";
  return jwt.sign(payload, secret, { expiresIn: expiredIn });
};

export const verifyAccessToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(token, process.env.JWT_REFRESH_SECRET);
};
