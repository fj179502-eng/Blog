import React,{useState,useEffect} from "react";
import "../style/style.css";
import { useNavigate } from 'react-router-dom';
const AddPostCategory=()=>{
    const[postId,setPostId]=useState("");
    const[post,setPost]=useState([]);
    const[categoryId,setCategoryId]=useState();
    const[category,setCategory]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setErorr]=useState(null);
    const navigate=useNavigate();

  const onSubmitForm = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErorr(null);
    try {
        const body = {post_id: postId,category_id: categoryId};
        const token = localStorage.getItem("token");
        const result = await fetch("http://localhost:4000/api/pcategory",{
                method: "POST",
                headers: {"Content-Type": "application/json",Authorization: `Bearer ${token}`},
                body: JSON.stringify(body)
            }
        );

        const data = await result.json();
        if (!result.ok) {
            throw new Error(data.message);
        }
        alert("✅ Add Successfully");
        navigate("/admin/view-post-category");
    }
    catch (err) {
        setErorr(err.message);
    }
    finally {
        setLoading(false);
    }
};

    useEffect(()=>{
        const fetchPost=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/post`,{
                    headers:{Authorization:`Bearer ${token}`},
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
                setErorr(err.message);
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
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch category");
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
                setErorr(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchCategory();
    },[]);


    return (
        <div className="container">
           <div className="home1">
            {error && <div className="login-error">⚠️ {error}</div>}
             <h3 className="title">Add Post Category</h3>
             <form onSubmit={onSubmitForm}>
                <div className="form-group">
                    <label htmlFor="postId">Post *</label>
                    <select id="postId" name="postId" required value={postId} onChange={(e)=>setPostId(e.target.value)} >
                        <option value="">Select</option>
                        {post.length>0 ? (
                            post.map((p)=>(
                                <option key={p.post_id} value={p.post_id}>{p.content}</option>
                            ))
                        ):(
                            <option disabled>Post is not found</option>
                        )}
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="categoryId">Category *</label>
                    <select id="categoryid" name="categoryId" required value={categoryId} onChange={(e)=>setCategoryId(e.target.value)}>
                        <option value="">Select</option>
                        {category.length>0 ? (
                            category.map((c)=>(
                                <option key={c.category_id} value={c.category_id}>{c.name}</option>
                            ))
                        ):(
                            <option disabled>Category is not found</option>
                        )}
                    </select>
                </div>
                <br/>
                <button type="submit" className="btn1">Add </button>

             </form>
           </div>
        </div>
    )
}
export default AddPostCategory;