import pool from "../config/db.js";

export const addFollower=async(req,res)=>{
    try{
        const {follower_user_id,following_user_id}=req.body;
        if(!follower_user_id || !following_user_id){
            return res.status(400).json({message:"All Fileds are required"});
        }
        const result=await pool.query(`INSERT INTO followers(follower_user_id,following_user_id)VALUES($1,$2)RETURNING *`,[follower_user_id,following_user_id]);
        return res.status(200).json({message:"your follower add successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const getAllFollower=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM followers`);
         return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const getFollower=async(req,res)=>{
    try{
        const {id}=req.params;
        const result=await pool.query(`SELECT * FROM followers WHERE follower_id=$1`,[id]);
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

export const updateFollower=async(req,res)=>{
    try{
        const {id}=req.params;
        const {follower_user_id,following_user_id}=req.body;
        if(!follower_user_id || !following_user_id){
            return res.status(400).json({message:"All Fileds are required"});
        }
        const result=await pool.query(`UPDATE followers SET follower_user_id=$1,following_user_id=$2 WHERE follower_id=$3 RETURNING *`,[follower_user_id,following_user_id,id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"your follower update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const deleteFollower=async(req,res)=>{
    try{
        const {id}=req.params;
        const result=await pool.query(`DELETE FROM followers WHERE follower_id=$1 RETURNING *`,[id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"Follower delete successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}