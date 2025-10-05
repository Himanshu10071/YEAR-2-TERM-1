import { signIn } from "../controllers/auth.controllers.js";
import express from "express";


const signInRouter = express.Router();

signInRouter.post('/', signIn);

export  default signInRouter ;

