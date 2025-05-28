import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema
        .alterTable('users', function (table) {
            table.text('profile_image').nullable();
        });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema
        .alterTable('users', function (table) {
            table.dropColumn('profile_image');
        });
}

