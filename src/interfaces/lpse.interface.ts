import { AuditInterface } from "./basic.interface";

export interface LPSEInterface extends AuditInterface {
    id?: number,
    nama: string,
    link: string,
    last_sync_at?: string,
    is_active: boolean,
    provinsi_id?: number,
}
