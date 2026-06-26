import pool from "../config/db.js";
export const addPostCategory=async(req,res)=>{
    try{
        const {post_id,category_id}=req.body;
        if(!post_id || !category_id){
            return res.status(400).json({message:"Data is not found"});
        }
          const result = await pool.query(`INSERT INTO post_categories (post_id, category_id) VALUES ($1, $2) RETURNING *`,[post_id, category_id]);
         return res.status(200).json({message:"Post Category Add Successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}

export const getAllPostCategory=async(req,res)=>{
    try{
        const result=await pool.query(`SELECT * FROM post_categories`);
        return res.status(200).json(result.rows);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"})
    }
}

export const getPostCategory=async(req,res)=>{
    try{
        const{id}=req.params;
        const result=await pool.query(`SELECT * FROM post_categories WHERE pc_id=$1`,[id]);
        if(result.rows.length==0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json(result.rows[0]);
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"})
    }
}


export const updatePostCategory=async(req,res)=>{
    try{
        const{id}=req.params;
        const {post_id,category_id}=req.body;
        if(!post_id || !category_id){
            return res.status(400).json("Data is not found");
        }
        const result=await pool.query(`UPDATE post_categories SET post_id=$1,category_id=$2 WHERE pc_id=$3 RETURNING *`,[post_id,category_id,id]);
        if(result.rows.length===0){
            return res.status(404).json({message:"Data is not found"});
        }
        return res.status(200).json({message:"Post Category Update Successfully",data:result.rows[0]});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message:"Database Error"});
    }
}


export const deletePostCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await pool.query(`DELETE FROM post_categories WHERE pc_id = $1 RETURNING *`,[id]);

        if (result.rows.length === 0) {
            return res.status(404).json({message: "Data is not found"});
        }
        return res.status(200).json({message: "Post category deleted successfully",data: result.rows[0]});

    } 
    catch (err) {
        console.error(err);
        return res.status(500).json({message: "Database Error"});
    }
};