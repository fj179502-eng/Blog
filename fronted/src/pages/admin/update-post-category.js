import React,{useState,useEffect} from "react";
import "../style/style.css";
import {useNavigate,useParams}from "react-router-dom";
const UpdatePostCategory=()=>{
    const{id}=useParams();
    const[post,setPost]=useState([]);
    const[category,setCategory]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const[formData,setFormData]=useState({post_id:"",category_id:""});

    useEffect(()=>{
        const fetchCategory=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/pcategory/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch Post Category");
                }
                setFormData({
                    post_id:data.post_id||"",
                    category_id:data.category_id||"",
                })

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
    },[id]);

    const handleEditChnage=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }
    const UpdatePostCategory=async(e)=>{
        e.preventDefault(e);
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
           const result = await fetch(`http://localhost:4000/api/pcategory/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"post category update faild");
            }
            alert("✅ Post Category Update successfully");
            navigate("/admin/view-post-category");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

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
                setError(err.message);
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
             <h3 className="title">Update Post Category</h3>
             <form onSubmit={UpdatePostCategory}>
                <div className="form-group">
                    <label htmlFor="post_id">Post *</label>
                    <select id="post_id" name="post_id" required value={formData.post_id} onChange={handleEditChnage} >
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
                    <label htmlFor="category_id">Category *</label>
                    <select id="category_id" name="category_id" required value={formData.category_id} onChange={handleEditChnage}>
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
                <button type="submit" className="btn1">Update </button>

             </form>
           </div>
        </div>
    )
}
export default UpdatePostCategory;