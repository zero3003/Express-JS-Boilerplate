import { AuditInterface } from "./basic.interface";
import { RoleInterface } from "./role.interface";

export interface UserInterface extends AuditInterface {
  id?: number | string,
  name: string,
  email: string,
  phone_number: string,
  username: string,
  password?: string,
  is_active: boolean,
  roles?: RoleInterface[],
  role?: RoleInterface,
}