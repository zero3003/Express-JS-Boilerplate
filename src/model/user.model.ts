import { Model, QueryBuilder, QueryContext } from "objection";
import { softDelete } from "../utils/objection.util";
import RoleModel from "./role.model";
import { UserInterface } from "../interfaces/user.interface";
import { RoleInterface } from "../interfaces/role.interface";
import { BaseModel } from "./base.model";

class UserModel extends softDelete(BaseModel) implements UserInterface {
    id!: number | string;
    name!: string;
    email!: string;
    phone_number!: string;
    username!: string;
    password!: string;
    role_id?: string;
    token?: string;
    is_active!: boolean;
    roles!: RoleInterface[];
    role!: RoleInterface;
    profile_image?: string;
    created_at?: string | undefined;
    updated_at?: string | undefined;
    deleted_at?: string | undefined;
    created_by?: number | undefined;
    deleted_by?: number | undefined;
    updated_by?: number | undefined;

    static get tableName() {
        return 'users';
    }

    static get relationMappings() {
        return {
            roles: {
                relation: Model.ManyToManyRelation,
                modelClass: RoleModel,
                join: {
                    from: 'users.id',
                    through: {
                        from: 'user_roles.user_id',
                        to: 'user_roles.role_id'
                    },
                    to: 'roles.id'
                },
                modify: function (query: any) {
                    // Modify the query to select specific columns from the roles table
                    query.select('roles.id', 'roles.name'); // Add columns you want to select from the roles table
                }
            },
            role: {
                relation: Model.HasOneThroughRelation,
                modelClass: RoleModel,
                join: {
                    from: 'users.id',
                    through: {
                        from: 'user_roles.user_id',
                        to: 'user_roles.role_id'
                    },
                    to: 'roles.id'
                },
                modify: function (query: any) {
                    // Modify the query to select specific columns from the roles table
                    query.select('roles.id', 'roles.name'); // Add columns you want to select from the roles table
                }
            }
        };
    }
}

export default UserModel;