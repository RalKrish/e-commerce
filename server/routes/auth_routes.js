import express from "express";
import { signup, login, getUsers, deleteUser, createUser, editUser } from "../controllers/user.js";
import { get } from "mongoose";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);

// CRUD operations below
router.post('/createUser', createUser);
router.get("/getUsers", getUsers);
router.put("/editUser/:id", editUser);
router.delete("/deleteUser/:id", deleteUser);

export default router;
