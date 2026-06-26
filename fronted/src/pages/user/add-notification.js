import React,{useState,useEffect} from "react";
import "../style/style.css";
import {useNavigate} from "react-router-dom";

const AddNotification=()=>{
    const[userName,setUserName]=useState("");
    const[userId,setUserId]=useState("");
    const[post,setPost]=useState([]);
    const[postId,setPostId]=useState("");
    const[type,setType]=useState("");
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const onSubmitForm=async(e)=>{
        e.preventDefault();
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const body={sender_id:userId,post_id:postId,type:type};
            const result=await fetch(`http://localhost:4000/api/notification`,{
                method:"POST",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(body),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch notification");
            }
            alert("✅ Notification Add Successfully");
            navigate("/user/view-notification");
        }
        catch(err){
            console.error(err.message);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }

    useEffect(()=>{
        const fetchUser=async()=>{
            try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/user`,{
                headers:{Authorization:`Bearer ${token}`}
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Faild to fetch user");
            }
            setUserId(data.name);
            setUserName(data.name); 
        }
  
    catch(err){
        console.error(err);
        setError(err.message);
    }
    finally{
        setLoading(false);
    }
      }
        fetchUser();
    },[]);

        useEffect(()=>{
            const fetchPost=async()=>{
                 try{
                     const token=localStorage.getItem("token");
                     const result=await fetch(`http://localhost:4000/api/post`,{
                         headers:{Authorization:`Bearer ${token}`},
                     });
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
                     console.error(err.message);
                 }
                 finally{
                     setLoading(false);
                 }
             }
             fetchPost();
         },[]);

    return(
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Notification</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user">Sender By *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }}  />
                        <input type="hidden" name="user_id" value={userId} />
                    </div>

                  
                     <div className="form-group">
                        <label htmlFor="post">Post *</label>
                        <select value={postId} onChange={(e) => setPostId(e.target.value)} required >
                            <option value="">Select Post</option>
                            {post.map((p) => (
                                <option key={p.post_id} value={p.post_id}>{p.content}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="type">Type *</label>
                        <input type="text" name="type" required placeholder="Enter..." value={type} onChange={(e)=>setType(e.target.value)} />
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Add Notification</button>
                    <p><br/></p>

                </form>
            </div>
        </div>
    )
}
export default AddNotification;