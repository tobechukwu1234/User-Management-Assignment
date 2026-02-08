import express from 'express';
import { getAllUsers, createUser, updateUser, deleteUser } from '../controllers/user.controller.js';
export const router = express.Router();

router.route("/").get(getAllUsers).post(createUser)
router.route("/:id").put(updateUser).patch(updateUser).delete(deleteUser)