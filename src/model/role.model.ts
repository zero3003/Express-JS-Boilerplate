import { softDelete } from "../utils/objection.util";
import { BaseModel } from "./base.model";

class RoleModel extends softDelete(BaseModel) {
    static get tableName() {
        return 'roles';
    }

}

export default RoleModel;