import express from "express"
import cors from "cors"
import logger from "./middleware/logger.js";
import userRoutes from "./routes/userRoutes.js"
import "./config/database.js"

const app = express();

app.use(cors({
    origin: [`http://localhost:5173`],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
}))
app.use(express.json());
app.use(logger);

app.use("/api/users", userRoutes)

export default app;