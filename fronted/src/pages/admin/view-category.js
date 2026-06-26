import React,{useState,useEffect} from "react";
import "../style/style.css";
import {Link,} from "react-router-dom";
const ViewCategory=()=>{
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[category,setCategory]=useState([]);

   useEffect(()=>{
    const fetchCategory=async()=>{
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/category`,{
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||":Faild to fetch category");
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
            setError(err);
        }
        finally{
            setLoading(false);
        }
    }
    fetchCategory();
   },[]);

   const deleteCategory=async(id)=>{
    if(!window.confirm("Are you sure you went to delete category")) return ;
    try{
        const token=localStorage.getItem("token");
        const result=await fetch(`http://localhost:4000/api/category/${id}`,{
            method:"DELETE",
            headers:{Authorization:`Bearer ${token}`},

        })
        const data=await result.json();
        if(!result.ok){
            throw new Error(data.message||"Category Update category");
        }
        setCategory(prev => prev.filter(cat => cat.category_id !== id));
    }
    catch(err){
        console.error(err);
        setError(err.message);
    }
    finally{
        setLoading(false);
    }
   }

    return(
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Category</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Name</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {category.length==0 ?(
                            <tr>
                                <td colSpan="7" align="center">Data is not found</td>
                            </tr>
                        ):(
                            category.map((cat,index)=>{
                                return(
                                    <tr key={cat.category_id}>
                                        <td>{index+1}</td>
                                        <td>{cat.name}</td>
                                        <td>
                                            <Link to={`/admin/update-category/${cat.category_id}`} className="btn btn-success">Edit</Link> &nbsp;
                                            <button onClick={()=>deleteCategory(cat.category_id)} className="btn btn-danger">Delete</button>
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
export default ViewCategory;