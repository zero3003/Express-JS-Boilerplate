import express from "express";
import authController from "../controller/auth.controller";
import { body, param, query } from 'express-validator';
import { verifyJwt } from "../utils/jwt.utils";

const authRouter = express.Router();

// middleware that is specific to this
authRouter.use((req, res, next) => {
    next()
})

authRouter.post('/login', [
    body('username', 'username must be specified').notEmpty(),
    body('password', 'password must be specified').notEmpty(),
], authController.login);

export default authRouter;