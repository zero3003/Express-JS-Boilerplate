import { AuditInterface } from "./basic.interface";

export interface PaketInterface extends AuditInterface {
    id?: number,
    kode:number,
    nama_paket:string,
    nama_paket_detail:string,
    nama_paket_nilai:string,
    link_detail:string,
    instansi:string,
    tahap_sekarang:string,
    link_jadwal:string,
    hps:string,
    tipe:string,
    lpse_id:number,
    created_at:string,
    updated_at:string,
    
}
