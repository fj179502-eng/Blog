import pool from "../config/db.js";

export const addComment = async (req, res) => {
    try {
        console.log(req.user);
        const { user_id } = req.user;
        const { post_id, comment } = req.body;
        if (!user_id || !post_id || !comment) {
            return res.status(400).json({ message: "All field are required" });
        }
        const result = await pool.query(`INSERT INTO comments(user_id,post_id,comment)VALUES($1,$2,$3) RETURNING *`, [user_id, post_id, comment]);
        return res.status(200).json({ message: "Comment Add Sucessfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getAllComment = async (req, res) => {
    try {
        const result = await pool.query(`SELECT *, id as comment_id FROM comments`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const getComment = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(
            `SELECT c.*, c.id as comment_id, u.name as user_name, p.title as post_title 
             FROM comments c 
             JOIN users u ON c.user_id = u.user_id 
             JOIN posts p ON c.post_id = p.post_id 
             WHERE c.id=$1`,
            [id]
        );
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const updateComment = async (req, res) => {
    try {
        console.log(req.user);
        const { user_id, post_id, comment } = req.body;
        const { id } = req.params;
        if (!user_id || !post_id || !comment) {
            return res.status(400).json({ message: "All field are required" });
        }
        const result = await pool.query(`UPDATE comments SET user_id=$1,post_id=$2,comment=$3 WHERE id=$4 RETURNING *, id as comment_id`, [user_id, post_id, comment, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json({ message: "Comment Update Sucessfully", data: result.rows[0] });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
}

export const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM comments WHERE id=$1 RETURNING *`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data is not found" });
        }
        return res.status(200).json({ message: "Comment deleted successfully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Database Error"
        });
    }
}