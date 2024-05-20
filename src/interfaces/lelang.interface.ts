import { AuditInterface } from "./basic.interface";

export interface lelangInterface extends AuditInterface {
  id?: number;
  lpse_id: number;
  paket_id: number;
  no: number;
  tahap: string;
  mulai: number;
  selesai: number;
  perubahan: string;
  link_perubahan: string;
  created_at: string;
  updated_at: string;
}
