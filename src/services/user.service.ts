import { db } from "../config/database";
import UserModel from "../model/user.model";

const userServices = {
    async getUserByUsername(username: string) {
        const result = await UserModel.query().where('username', username).withGraphFetched('role').first();
        return result;
    },
    async getUserById(id: string | number) {
        const result = await UserModel.query().where('id', id).withGraphFetched('role').first();
        
        return result;
    },
    async getRoleByUserId(id: string | number) {
        const result = await db("roles as r").select('r.*')
            .leftJoin('user_roles as ur', 'ur.role_id', 'r.id')
            .where('ur.user_id', id).whereNull('ur.deleted_at').first();
        return result;
    },
}

export default userServices;