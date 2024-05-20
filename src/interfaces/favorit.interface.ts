import { AuditInterface } from "./basic.interface";

export interface FavoritInterface extends AuditInterface {
  id?: number,
  user_id?: number,
  name: string,
}