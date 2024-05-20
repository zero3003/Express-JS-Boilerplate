import { AuditInterface } from "./basic.interface";

export interface UserRoleInterface extends AuditInterface {
    id?: number,
    user_id: number,
    role_id: number,
  }
    