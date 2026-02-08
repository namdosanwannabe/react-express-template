import express from "express"
import { createUser, deleteUser, getAllUsers, getUserById, updateUser } from "../controllers/userController.js";

const route = express.Router();

route.get("/", getAllUsers);
route.get("/:id", getUserById);
route.post("/", createUser);
route.patch("/:id", updateUser);
route.delete("/:id", deleteUser);

export default route;