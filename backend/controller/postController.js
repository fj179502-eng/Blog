import pool from "../config/db.js";

export const addPost = async (req, res) => {
    try {
        const { user_id, title, content } = req.body;
        if (!user_id || !title || !content) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await pool.query(`INSERT INTO posts (user_id,title,content)VALUES($1,$2,$3) RETURNING *`, [user_id, title, content]);
        return res.status(200).json({ message: "Post add successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getAllPost = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM posts`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getPost = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM posts WHERE post_id=$1`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const updatePost = async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id, title, content } = req.body;
        if (!user_id || !title || !content) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`UPDATE posts SET user_id=$1,title=$2,content=$3 WHERE post_id=$4 RETURNING *`, [user_id, title, content, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json({ message: "Post update successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM posts WHERE post_id=$1 RETURNING *`, [id]);
        if (result.rows.length == 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json({ message: "Post delete successfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}