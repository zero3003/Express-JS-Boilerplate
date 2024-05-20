import type { Knex } from "knex";


export async function up(knex: Knex): Promise<void> {
    return knex.schema
        .createTable('users', function (table) {
            table.increments('id');
            table.string('name').notNullable();
            table.string('email');
            table.string('phone_number');
            table.string('username').notNullable().unique();
            table.string('password').notNullable();
            table.boolean('is_active').notNullable().defaultTo(true);
            table.integer('created_by').unsigned().references('id').inTable('users');
            table.datetime('created_at');
            table.integer('updated_by').unsigned().references('id').inTable('users');
            table.datetime('updated_at');
            table.integer('deleted_by').unsigned().references('id').inTable('users');
            table.datetime('deleted_at');
        }).createTable('roles', function (table) {
            table.increments('id');
            table.string('name').notNullable();
            table.string('slug_name');
            table.boolean('is_active').notNullable().defaultTo(true);
            table.integer('created_by').unsigned().references('id').inTable('users');
            table.integer('updated_by').unsigned().references('id').inTable('users');
            table.integer('deleted_by').unsigned().references('id').inTable('users');
            table.datetime('created_at').defaultTo(knex.fn.now());
            table.datetime('updated_at');
            table.datetime('deleted_at');
        }).createTable('user_roles', function (table) {
            table.increments('id');
            table.integer('user_id').unsigned().references('id').inTable('users');
            table.integer('role_id').unsigned().references('id').inTable('roles');
            table.integer('created_by').unsigned().references('id').inTable('users');
            table.integer('updated_by').unsigned().references('id').inTable('users');
            table.integer('deleted_by').unsigned().references('id').inTable('users');
            table.datetime('created_at').defaultTo(knex.fn.now());
            table.datetime('updated_at');
            table.datetime('deleted_at');
        });
}


export async function down(knex: Knex): Promise<void> {
    return knex.schema.dropTable('users').dropTable('roles').dropTable('user_roles');
}

