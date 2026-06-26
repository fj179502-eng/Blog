import pool from "../config/db.js";

export const addNotification = async (req, res) => {
    try {
        const sender_id = req.user.user_id;
        const { post_id, type } = req.body;
        const adminResult = await pool.query(`SELECT user_id FROM users WHERE role='admin' LIMIT 1`);
        const receiver_id = adminResult.rows[0].user_id;
        if (!sender_id || !receiver_id || !post_id || !type) {
            return res.status(400).json({ message: "Missing fields" });
        }

        const result = await pool.query(`INSERT INTO notifications (sender_id, receiver_id, post_id, type)VALUES ($1, $2, $3, $4) RETURNING *`,[sender_id, receiver_id, post_id, type]
        );

        return res.status(201).json({
            message: "Notification added successfully",data: result.rows[0]
        });

    } 
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Database Error" });
    }
};

export const getAllNotification=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM notifications`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"database Error"});
    }
}


export const getNotification=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM notifications WHERE notification_id=$1`,[id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"database Error"});
    }
}

export const updateNotification=async(req,res)=>{
    try{
       const sender_id = req.user.user_id;
        const { post_id, type } = req.body;
        const adminResult = await pool.query(`SELECT user_id FROM users WHERE role='admin' LIMIT 1`);
        const receiver_id = adminResult.rows[0].user_id;
        const{id}=req.params
        // const{received_id,post_id,type}=req.body;
        if(!sender_id || !receiver_id || !post_id || !type){
            return res.status(400).json({message:"Data is not found"});
        }
        const result=await pool.query(`Update notifications SET sender_id=$1,receiver_id=$2,post_id=$3,type=$4  WHERE notification_id=$5 RETURNING *`,[sender_id,receiver_id,post_id,type,id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"notification update successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const deleteNotification=async(req,res)=>{
    try{
        const {id}=req.params;
        const result=await pool.query(`DELETE FROM notifications WHERE notification_id=$1`,[id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"notification delete successfully",data :result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"database Error"});
    }
}