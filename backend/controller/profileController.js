import pool from "../config/db.js";

export const addProfile = async (req, res) => {
    try {
        console.log(req.user);
        const { user_id } = req.user;
        const { bio } = req.body;
        const image = req.file ? req.file.filename : null;

        if (!user_id || !bio || !image) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`INSERT INTO profiles(user_id,bio,image) VALUES($1,$2,$3) RETURNING *`, [user_id, bio, image]);

        return res.status(200).json({ message: "Profile added successfully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const getAllProfile = async (req, res) => {
    try {
        const result = await pool.query(`SELECT * FROM profiles`);
        return res.status(200).json(result.rows);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const getProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`SELECT * FROM profiles WHERE profile_id=$1`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }
        return res.status(200).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.user);
        const { user_id } = req.user;
        const { bio } = req.body;

        let image = req.body.image; // Keep existing image if not uploading a new one
        if (req.file) {
            image = req.file.filename;
        }

        if (!user_id || !bio || !image) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const result = await pool.query(`UPDATE profiles SET user_id=$1,bio=$2,image=$3 WHERE profile_id=$4 RETURNING *`, [user_id, bio, image, id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data is not found" });
        }

        return res.status(200).json({ message: "Profile update successfully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};


export const deleteProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM profiles WHERE profile_id=$1 RETURNING *`, [id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Data not found" });
        }

        return res.status(200).json({ message: "Profile deleted successfully", data: result.rows[0] });

    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};