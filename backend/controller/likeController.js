import pool from "../config/db.js";

export const addLike=async(req,res)=>{
    try{
        const {user_id,post_id}=req.body;
        if(!user_id || !post_id){
            return res.status(400).json("All fields are required");
        }
        const result=await pool.query(`INSERT INTO likes(user_id,post_id)VALUES($1,$2)RETURNING *`,[user_id,post_id]);
        return res.status(200).json({message:"Like add successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const getAllLike=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM likes`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const getLike=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM likes WHERE like_id=$1`,[id])
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        };
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const updateLike=async(req,res)=>{
    try{
        const{id}=req.params;
        const {user_id,post_id}=req.body;
        if(!user_id || !post_id){
            return res.status(400).json("All fields are required");
        }
        const result=await pool.query(`UPDATE likes SET user_id=$1,post_id=$2 WHERE like_id=$3 RETURNING *`,[user_id,post_id,id]);
        if(result.rows.length==0){
            return res.status(400).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"Like update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json("Database Error");
    }
}

export const deleteLike=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`DELETE FROM likes WHERE like_id=$1 RETURNING *`,[id])
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        };
        return res.status(200).json({message:"Like delete Succesfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}