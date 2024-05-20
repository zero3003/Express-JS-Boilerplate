import { handleAsync } from "../utils/async";
import { NextFunction, Request, Response } from 'express';
import { comparePassword } from "../utils/hash";
import helper from "../utils/helper.utils";
import userServices from "../services/user.service";
import { generateJwt } from "../utils/jwt.utils";

const authController = {
    login: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { username, password } = req.body;

            let checkUser:any = await userServices.getUserByUsername(username);
            checkUser = checkUser?.toJSON();
            if (!checkUser) {
                throw new Error('User not found!');
            }
            
            const comparedPass = await comparePassword(password, checkUser.password);
            if (!comparedPass) {
                throw new Error('Password incorrect!');
            }
            
            const role = await userServices.getRoleByUserId(checkUser.id);

            checkUser.role_id = role.id;
            checkUser.role_slug = role.slug_name;
            checkUser.token = await generateJwt(checkUser);

            let result = checkUser;

            return helper.returnSuccess(result);
        } catch (error) {
            return helper.catchError(error);
        }
    }),
}

export default authController;