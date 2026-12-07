import express from "express"; // creating express application
import dotenv from "dotenv";
import cors from "cors"; //for api allowing to frontend
import cookieParser from "cookie-parser"; //for request cookie reading
import authRoutes from "./routes/authRoutes.js";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

//middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
//testing route
app.get("/", (req, res) => {
  res.send("hello from backend");
});
app.listen(PORT, () => {
  console.log("server is runnning on port 5000");
});
