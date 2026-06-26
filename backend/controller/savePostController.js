import pool from "../config/db.js";

export const addSavePost = async (req, res) => {
    try {
        console.log(req.user);

        const { user_id } = req.user;   // ✅ FIX HERE
        const { post_id } = req.body;

        if (!user_id || !post_id) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const result = await pool.query(
            `INSERT INTO saved_posts(user_id, post_id) VALUES($1, $2) RETURNING *`,
            [user_id, post_id]
        );

        return res.status(201).json({
            message: "Save post successfully",
            data: result.rows[0]
        });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const getAllSavePost=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM saved_posts`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}


export const getSavePost=async(req,res)=>{
    try{
        const{id}=req.params
        const result=await pool.query(`SELECT * FROM saved_posts WHERE saved_post_id=$1`,[id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const updateSavePost=async(req,res)=>{
    try{
        console.log(req.user);
        const { user_id } = req.user;
        const{id}=req.params
        const{post_id}=req.body;
        if(!user_id || !post_id){
            return res.status(400).json({message:"All fileds are required"});
        }
        const result=await pool.query(`UPDATE saved_posts SET user_id=$1,post_id=$2 WHERE saved_post_id=$3 RETURNING *`,[user_id,post_id,id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"})
        }
        return res.status(200).json({message:"Save post successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const deleteSavePost=async(req,res)=>{
    try{
        const{id}=req.params
        const result=await pool.query(`DELETE FROM saved_posts WHERE saved_post_id=$1 RETURNING *`,[id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"save post delete succesfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}