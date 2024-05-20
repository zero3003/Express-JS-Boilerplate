import { AuditInterface } from "./basic.interface";

export interface RoleInterface extends AuditInterface {
    id?: number,
    name: string,
    slug_name: string,
    is_active: boolean,
  }
  