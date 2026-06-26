import pool from "./backend/config/db.js";

async function test() {
    try {
        const users = await pool.query("SELECT user_id, name, email, role FROM users");
        console.log("Users:", users.rows);
        const followers = await pool.query("SELECT * FROM followers");
        console.log("Followers:", followers.rows);
    } catch (err) {
        console.error(err);
    } finally {
        process.exit();
    }
}
test();
