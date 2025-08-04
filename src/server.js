import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./Config/connectDB.js";

dotenv.config();

const PORT = process.env.PORT;

connectDB();

app.listen(PORT, () =>
  console.log(`Server Running At http://localhost:${PORT}`)
);
