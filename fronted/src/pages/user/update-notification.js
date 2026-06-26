import React,{useState,useEffect} from "react";
import "../style/style.css";
import {useNavigate,useParams} from "react-router-dom";

const UpdateNotification=()=>{
    const{id}=useParams();
    const[userName,setUserName]=useState("");
    const[userId,setUserId]=useState("");
    const[post,setPost]=useState([]);
    const[postId,setPostId]=useState("");

    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const navigate=useNavigate();

    const[formData,setFormData]=useState({sender_id:"",receiver_id:"",post_id:"",type:""});

    useEffect(()=>{
        const fetchNotifiction=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/notification/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild tov fetch Notification");
                }
                setFormData({
                    sender_id:data.sender_id||"",
                    receiver_id:data.receiver_id||"",
                    post_id:data.post_id||"",
                    type:data.type||"",
                });
            }
            catch(err){
                console.error(err);
                setError(err.message);

            }
            finally{
                setLoading(false);
            }
        }
        fetchNotifiction();
    },[id]);

    const handleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormData(prev=>({...prev,[name]:value}));
    }

    const updateNotifiction=async(e)=>{
        e.preventDefault(e);
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
             const result=await fetch(`http://localhost:4000/api/notification/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData),
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"Notification update faild");
            }
            alert("✅ Notificaton Update sucessfully");
            navigate("/user/view-notification");
        }
        catch(err){
            console.error(err);
            setError(err.message);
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
                <h3 className="title">Update Notification</h3>
                <form onSubmit={updateNotifiction}>
                    <div className="form-group">
                        <label htmlFor="user">Sender By *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }}  />
                        <input type="hidden" name="user_id" value={userId} />
                    </div>

                  
                     <div className="form-group">
                        <label htmlFor="post">Post *</label>
                        <select value={formData.post_id} onChange={handleEditChange} required >
                            <option value="">Select Post</option>
                            {post.map((p) => (
                                <option key={p.post_id} value={p.post_id}>{p.content}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="type">Type *</label>
                        <input type="text" name="type" required placeholder="Enter..." value={formData.type} onChange={handleEditChange} />
                    </div>
                    <br/>
                    <button type="submit" className="btn1">Update Notification</button>
                    <p><br/></p>

                </form>
            </div>
        </div>
    )
}
export default UpdateNotification;