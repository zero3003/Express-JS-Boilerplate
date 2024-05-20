import { Knex } from "knex";
import { LPSEInterface } from "../../interfaces/lpse.interface";

export async function seed(knex: Knex): Promise<void> {

    // Deletes ALL existing entries
    await knex("lpse").del();

    const data: LPSEInterface[] = [
        {
            nama: 'LPSE TVRI',
            is_active: true,
            link: 'http://lpse.tvri.co.id'
        },
        {
            nama: 'LPSE Surakarta',
            is_active: true,
            link: 'https://lpse.surakarta.go.id'
        },
    ];

    // Inserts seed entries
    await knex<LPSEInterface>("lpse").insert(data);
};
