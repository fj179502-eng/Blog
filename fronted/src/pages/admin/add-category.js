import { React, useState } from 'react';
import "../style/style.css";
import {useNavigate} from "react-router-dom";

const AddCategory=()=>{
    const[name,setname]=useState("");
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const navigate = useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={name:name};
            const result=await fetch(`http://localhost:4000/api/category`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.mesage||"Faild to fetch category");
            }
            alert("✅ Category Add successfully");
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
                <h3 className="title">Add Category</h3>
                <form onSubmit={onSubmitForm}>
                   <div className="form-group">
                        <label htmlFor="name" >Name *</label>
                        <input type="text" name="name" required placeholder="Enter..." value={name} onChange={(e) => setname(e.target.value)}></input>
                    </div>
                    <br/>
                    <button type="submit" className='btn1'>Add Category</button>
                </form>
            </div>
        </div>
    )
}
export default AddCategory;