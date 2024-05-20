import { Model } from "objection";
import { softDelete } from "../utils/objection.util";
import { BaseModel } from "./base.model";

class UserRoleModel extends softDelete(BaseModel) {
    static get tableName() {
        return 'user_roles';
    }

}

export default UserRoleModel;