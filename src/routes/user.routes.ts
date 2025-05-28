import express from "express";
import userController from "../controller/user.controller";
import { body, param, query } from 'express-validator';
import rbac, { verifyJwt } from "../utils/jwt.utils";
import { Role } from "../config/app.config";

const userRouter = express.Router();

// middleware that is specific to this
userRouter.use(rbac([Role.Superadmin]));

userRouter.use(async (req, res, next) => {
    next()
})


userRouter.get('/', userController.getUsers);

userRouter.post('/', [
    body('name', 'name must be specified').notEmpty(),
    body('email', 'email must be specified').notEmpty(),
    body('phone_number', 'phone_number must be specified').notEmpty(),
    body('username', 'username must be specified').notEmpty(),
    body('password', 'password must be specified').notEmpty(),
], userController.createUser);

userRouter.put('/:userId', [
    param('userId', 'userId must be specified').notEmpty(),
    body('name', 'name must be specified').notEmpty(),
    body('email', 'email must be specified').notEmpty(),
    body('phone_number', 'phone_number must be specified').notEmpty(),
    body('username', 'username must be specified').notEmpty(),
], userController.updateUser);

userRouter.delete('/:userId', [
    param('userId', 'userId must be specified').notEmpty(),
], userController.deleteUser);

userRouter.post('/change-password/:userId', [
    param('userId', 'userId must be specified').notEmpty(),
    body('old_password', 'old_password must be specified').notEmpty(),
    body('password', 'password must be specified').notEmpty(),
], userController.changePassword);


export default userRouter;