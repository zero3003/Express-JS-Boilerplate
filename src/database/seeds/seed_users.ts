import { Knex } from "knex";
import { UserInterface } from "../../interfaces/user.interface";
import { RoleInterface } from "../../interfaces/role.interface";
import { UserRoleInterface } from "../../interfaces/user-role.interface";
import { hashPassword } from "../../utils/hash";

export async function seed(knex: Knex): Promise<void> {
    // Deletes ALL existing entries
    await knex("users").del();

    const userSeeder: UserInterface[] = [
        {
            name: "Admin",
            email: "admin@pengadaan.com",
            phone_number: "081211112222",
            username: "admin",
            password: await hashPassword("admin"),
            is_active: true,
        },
        {
            name: "Andi",
            email: "andi@pengadaan.com",
            phone_number: "081211113333",
            username: "andi",
            password: await hashPassword("andi"),
            is_active: true,
        }
    ];
    // Inserts seed entries
    await knex<UserInterface>("users").insert(userSeeder);

    await knex("roles").del();
    const roleSeeder: RoleInterface[] = [
        {
            name: "Superadmin",
            is_active: true,
            slug_name: 'superadmin'
        },
        {
            name: "User",
            is_active: true,
            slug_name: 'user'
        }
    ];

    // Inserts seed entries
    await knex<RoleInterface>("roles").insert(roleSeeder);

    await knex("user_roles").del();

    const userRoleSeeder: UserRoleInterface[] = [
        {
            role_id: 1,
            user_id: 1,
        },
        {
            role_id: 2,
            user_id: 2,
        }
    ];

    // Inserts seed entries
    await knex<UserRoleInterface>("user_roles").insert(userRoleSeeder);
};
