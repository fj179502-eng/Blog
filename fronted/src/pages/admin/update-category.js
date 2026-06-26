import React,{useState,useEffect } from 'react';
import "../style/style.css";
import {useNavigate, useParams} from "react-router-dom";

const UpdateCategory=()=>{
    const{id}=useParams();
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const navigate = useNavigate();
    const[formData,setFormData]=useState({name:""});

    useEffect(()=>{
        const fetchCategory=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/category/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"faild to fatch category");
                }
                setFormData({
                    name:data.name||"",
                })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchCategory();
    },[])

    const handleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/category/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.mesage||"category update faild");
            }
            alert("✅ Category Update successfully");
            navigate("/admin/view-category");
        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
    }

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Category</h3>
                <form onSubmit={handleUpdate}>
                   <div className="form-group">
                        <label htmlFor="name" >Name *</label>
                        <input type="text" name="name" required placeholder="Enter..." value={formData.name} onChange={handleEditChange}></input>
                    </div>
                    <br/>
                    <button type="submit" className='btn1'>Update Category</button>
                </form>
            </div>
        </div>
    )
}
export default UpdateCategory;