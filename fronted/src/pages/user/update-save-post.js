import React,{useState,useEffect} from "react";
import "../style/style.css";
import { useNavigate,useParams } from "react-router-dom";
const UpdateSavePost=()=>{
    const { id } = useParams();
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);
    const[userId,setUserId]=useState("");
    const[userName,setUserName]=useState("");
    const[post,setPost]=useState([]);
    const navigate=useNavigate();
    const[formData,setFormdata]=useState({user_id:"",post_id:""});

    useEffect(()=>{
        const fetchSavePost=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/savepost/${id}`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.mesage||"Faild to fetch save post");
                }
                setFormdata({
                    user_id:data.user_id||"",
                    post_id:data.post_id|| "",
                })
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
        }
        fetchSavePost();
    },[id]);

    const handleEditChange=async(e)=>{
        const{name,value}=e.target;
        setFormdata(prev=>({...prev,[name]:value}));
    }

    const handleUpdate=async(e)=>{
        e.preventDefault(e);
        setLoading(true);
        setError(null);
        try{
            const token=localStorage.getItem("token");
            const result=await fetch(`http://localhost:4000/api/savepost/${id}`,{
                method:"PUT",
                headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
                body:JSON.stringify(formData)
            })
            const data=await result.json();
            if(!result.ok){
                throw new Error(data.message||"save post update faild");
            }
            alert("✅ Save Post update successfully");
            navigate("/user/view-save-post");
            

        }
        catch(err){
            console.error(err);
            setError(err.message);
        }
        finally{
            setLoading(false);
        }
    }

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
   
        useEffect(()=>{
           const fetchUser=async()=>{
               try{
                   const token=localStorage.getItem("token");
                   const result=await fetch(`http://localhost:4000/api/user`,{
                       headers:{Authorization:`Bearer ${token}`},
                   });
                   const data=await result.json();
                   if(!result.ok){
                       throw new Error(data.message||"Faild to fetch User");
                   }
                 setUserName(data.name);
                 setUserId(data.user_id);
               }
               catch(err){
                   console.error(err.message);
               }
               finally{
                   setLoading(false);
               }
           }
           fetchUser();
       },[])
       
       return(
           <div className="container">
               <div className="home1">
                   {error && <div className="login-error">⚠️ {error}</div>}
                   <h3 className="title">Update Save Post</h3>
                   <form onSubmit={handleUpdate}>
                       <div className="form-group">
                           <label htmlFor="userId">User * </label>
                           <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                           <input type="hidden" name="user_id" value={userId} />
                       </div>
   
                        <div className="form-group">
                           <label htmlFor="post">Post </label>
                           <select name="post_id" value={formData.post_id} onChange={handleEditChange} required>
                               <option value="">Select Post</option>
                               {post.map((p) => (
                                   <option key={p.post_id} value={p.post_id}>{p.content}</option>
                               ))}
                           </select>
                       </div>
                       <br/>
                       <button type="submit" className="btn1">Update Save Post</button>
                   </form>
               </div>
           </div>
       )
}
export default UpdateSavePost;