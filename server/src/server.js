import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./config/db.js";

dotenv.config();

const port = process.env.PORT || 5000;

connectDB(process.env.MONGODB_URI);

app.listen(port, () => {
  console.log(`ManaBazaar API running on port ${port}`);
});
