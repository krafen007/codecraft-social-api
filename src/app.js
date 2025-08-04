import express from "express";
import morgan from "morgan";
import cors from "cors";
import userRoute from "./Routes/usrRoute.js";
import postRoute from "./Routes/postRoute.js"

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cors());

app.use("/api/users/", userRoute);
app.use("/api/posts/", postRoute)

export default app;
