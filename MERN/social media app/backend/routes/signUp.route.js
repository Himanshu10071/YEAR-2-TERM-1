import { signUp } from "../controllers/auth.controllers.js";
import express from "express";

const signUpRouter = express.Router();

signUpRouter.post('/', signUp);

export default signUpRouter;

