import express from "express";
import userController from "../controller/user.controller";
import { body, param, query } from 'express-validator';
import rbac, { verifyJwt } from "../utils/jwt.utils";

const profileRouter = express.Router();

// middleware that is specific to this
profileRouter.use(rbac([]));

profileRouter.use(async (req, res, next) => {
    next()
})

profileRouter.get('/', userController.getProfile);

profileRouter.put('/', [
    body('name', 'name must be specified').notEmpty(),
    body('email', 'email must be specified').notEmpty(),
    body('phone_number', 'phone_number must be specified').notEmpty(),
    body('username', 'username must be specified').notEmpty(),
], userController.updateProfile);


profileRouter.post('/change-password/:userId', [
    param('userId', 'userId must be specified').notEmpty(),
    body('old_password', 'old_password must be specified').notEmpty(),
    body('password', 'password must be specified').notEmpty(),
], userController.changePasswordUser);


export default profileRouter;