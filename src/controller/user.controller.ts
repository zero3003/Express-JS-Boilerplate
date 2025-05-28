import { handleAsync } from "../utils/async";
import { NextFunction, Request, Response } from 'express';
import { comparePassword, hashPassword } from "../utils/hash";
import { UserInterface } from "../interfaces/user.interface";
import helper from "../utils/helper.utils";
import userServices from "../services/user.service";
import { getUserData } from "../utils/jwt.utils";
import UserModel from "../model/user.model";
import { db } from "../config/database";
import dayjs from "dayjs";
import UserRoleModel from "../model/user-role.model";

const userController = {
    getUsers: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const page: any = req.query.page || 1;
            const pageSize: any = req.query.pageSize || 10;

            const users = await UserModel.query().withGraphFetched('role').page(page - 1, pageSize);


            return helper.returnSuccess(users);
        } catch (error) {
            return helper.catchError(error);
        }
    }),

    getProfile: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userData = getUserData(req);
            const userId = userData.id;

            const users = await userServices.getUserById(userId);
            if (!users) {
                return helper.returnFail('User not found!');
            }

            return helper.returnSuccess(users);
        } catch (error) {
            return helper.catchError(error);
        }
    }),
    updateProfile: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, email, phone_number, username } = req.body;
            const userData = getUserData(req);
            const userId = req.user!.id;
            const checkUser = await userServices.getUserById(userId);

            if (!checkUser) {
                return helper.returnFail('User not found!');
            } else if (checkUser && checkUser?.username != username) {
                const checkUsername = await userServices.getUserByUsername(username);
                if (checkUsername && checkUsername.id != userId) {
                    return helper.returnFail('Username already used!');
                }
            }

            const user = {
                name: name,
                email: email,
                phone_number: phone_number,
                username: checkUser?.username != username ? username : undefined,
                updated_by: userData.id
            };

            const result = await UserModel.query().where('id', userId).update(user);
            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),

    createUser: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { name, email, phone_number, username, password, is_active, role_id } = req.body;
            const userData = getUserData(req);
            const checkUser = await userServices.getUserByUsername(username);
            if (checkUser) {
                return helper.returnFail('Username already used!');
            }

            const user: UserInterface = {
                name: name,
                email: email,
                phone_number: phone_number,
                username: username,
                password: await hashPassword(password),
                is_active: is_active ?? true,
                created_by: userData.id,
            };
            console.log(user);

            let result;
            await db.transaction(async (trx) => {

                result = await UserModel.query(trx).insert(user);

                if (role_id) {
                    await UserRoleModel.query(trx).insert({
                        'user_id': result.id,
                        'role_id': role_id,
                        'created_by': userData.id,
                    });
                }
            });

            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),

    updateUser: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { userId } = req.params;
            const { name, email, phone_number, username, is_active, role_id } = req.body;
            const userData = getUserData(req);
            const checkUser = await userServices.getUserById(userId);

            if (!checkUser) {
                return helper.returnFail('User not found!');
            } else if (checkUser && checkUser != username) {
                const checkUsername = await userServices.getUserByUsername(username);
                if (checkUsername && checkUsername.id != userId) {
                    return helper.returnFail('Username already used!');
                }
            }

            const user: UserInterface = {
                name: name,
                email: email,
                phone_number: phone_number,
                username: username,
                is_active: is_active ?? true,
                updated_by: userData.id
            };

            let result;
            await db.transaction(async (trx) => {

                if (role_id) {
                    const findUserRole = await UserRoleModel.query(trx).where('user_id', checkUser!.id).first();

                    if (findUserRole != null) {
                        await UserRoleModel.query(trx).where('user_id', checkUser!.id).update({
                            'role_id': role_id,
                            'created_by': userData.id,
                        });
                    } else {
                        await UserRoleModel.query(trx).insert({
                            'user_id': checkUser!.id,
                            'role_id': role_id,
                            'updated_by': userData.id,
                        });
                    }
                }

                result = await UserModel.query().where('id', userId).update(user);
            });

            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),

    deleteUser: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { userId } = req.params;
            const checkUser = await userServices.getUserById(userId);

            if (!checkUser) {
                return helper.returnFail('User not found!');
            }

            await db.transaction(async (trx) => {
                await UserModel.query(trx).where('id', userId).update({
                    'username': `${checkUser?.username}_deleted_${dayjs().valueOf()}`
                });
                await UserModel.query(trx).deleteById(userId).context({ deleted_by: req.user?.id });
            });

            return helper.returnSuccess({}, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),

    changePasswordUser: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { old_password, password } = req.body;

            const userData = getUserData(req);
            const userId = userData.id;

            const checkUser = await userServices.getUserById(userId);
            if (!checkUser) {
                return helper.returnFail('User not found!');
            }

            const comparedPass = await comparePassword(old_password, checkUser.password!);
            if (!comparedPass) {
                return helper.returnFail('Old password incorrect!');
            }

            const user = {
                password: await hashPassword(password)
            };

            const result = await UserModel.query().where('id', userId).update(user);

            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),
    changePassword: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            const { userId } = req.params;
            const { old_password, password } = req.body;

            const checkUser = await userServices.getUserById(userId);
            if (!checkUser) {
                return helper.returnFail('User not found!');
            }

            const comparedPass = await comparePassword(old_password, checkUser.password!);
            if (!comparedPass) {
                return helper.returnFail('Old password incorrect!');
            }

            const user = {
                password: await hashPassword(password)
            };

            const result = await UserModel.query().where('id', userId).update(user);

            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),
    updatePhotos: handleAsync(async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (!req.file) {
                return helper.returnFail('File not found!');
            }

            const userData = getUserData(req);
            const userId = userData.id;

            const checkUser = await userServices.getUserById(userId);

            if (!checkUser) {
                return helper.returnFail('User not found!');
            }

            const user = {
                profile_image: req.file.path
            };

            const result = await UserModel.query().where('id', userId).update(user);

            return helper.returnSuccess(result, 'Processed');
        } catch (error) {
            return helper.catchError(error);
        }
    }),
}

export default userController;