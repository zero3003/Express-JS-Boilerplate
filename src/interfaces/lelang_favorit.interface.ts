import { AuditInterface } from "./basic.interface";

export interface LelangFavoritInterface extends AuditInterface {
  id?: number,
  user_id?: number,
  lelang_id?: number,
  name: string,
}