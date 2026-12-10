import { randomBytes, createHash } from "crypto";

//generate a secure refresh token
export const generateRefreshToken = () => {
  return randomBytes(32).toString("hex");
};

//convert the refresh token into to secure hash
export const hashRefreshToken = (token) => {
  return createHash("sha256").update(token).digest;
};
