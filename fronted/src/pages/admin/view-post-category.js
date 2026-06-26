import React,{useState,useEffect} from "react";
import "../style/style.css";
import {Link} from "react-router-dom";
const ViewPostCategory=()=>{
    const[postCategory,setPostCategory]=useState([]);
    const[post,setPost]=useState([]);
    const[category,setCategory]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);

    useEffect(()=>{
        const fetchPostCategory=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result = await fetch("http://localhost:4000/api/pcategory",{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch post category");
                }
                if(Array.isArray(data)){
                    setPostCategory(data);
                }
                else if(Array.isArray(data.data)){
                    setPostCategory(data.data);
                }
                else{
                    setPostCategory();
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchPostCategory();
    },[]);

    useEffect(()=>{
        const fetchPost=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/post`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch post");
                }
                if(Array.isArray(data)){
                    setPost(data);
                }
                else if(Array.isArray(data.data)){
                    setPost(data.data);
                }
                else{
                    setPost([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchPost();
    },[]);


    useEffect(()=>{
        const fetchCategory=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/category`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Failtd to fetch category");
                }
                if(Array.isArray(data)){
                    setCategory(data);
                }
                else if(Array.isArray(data.data)){
                    setCategory(data.data);
                }
                else{
                    setCategory([]);
                }
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchCategory();
    },[]);

    const deletePostCategory=async(id)=>{
        if(!window.confirm("Are you sure you went to delete the post category ")) return;
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/pcategory/${id}`,{
                method:"DELETE",
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"post category faild");
            }
            setPostCategory(prev=>prev.filter(pc=>String(pc.pc_id) !== String(id)));
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }



    return (
        <div className="container">
            <div className="home2">
                 {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Post Category</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Post</th>
                            <th>Category</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {postCategory.length===0 ? (
                            <tr>
                                <td colSpan="8" align="center">Data is not found</td>
                            </tr>
                        ):(
                            postCategory.map((pc,index)=>{
                                return (
                                    <tr key={pc.pc_id}>
                                        <td>{index+1}</td>
                                        <td>{
                                            post.find(p=>p.post_id === pc.post_id)?.content||"N/A"
                                            }
                                        </td>

                                           <td>{
                                            category.find(c=>c.category_id === pc.category_id)?.name||"N/A"
                                            }
                                        </td>
                                        <td>
                                            <Link to={`/admin/update-post-category/${pc.pc_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                             <button onClick={()=>deletePostCategory(pc.pc_id)} className="btn btn-danger">Delete</button>
                                        </td>

                                    </tr>
                                )
                            })
                        )}
                    </tbody>

                </table>

            </div>
        </div>
    )
}
export default ViewPostCategory;