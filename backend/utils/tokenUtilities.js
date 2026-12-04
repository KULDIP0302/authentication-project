import jwt from "jsonwebtoken";

//generate token

export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: "15m",
  });
};

//verify token
export const verifyToken = (Token) => {
  return jwt.verify(Token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
};
