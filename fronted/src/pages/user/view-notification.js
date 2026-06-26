import React,{useState,useEffect} from "react";
import "../style/style.css";
import {Link} from "react-router-dom";
const ViewNotification=()=>{
    const[post,setPost]=useState([]);
    const[user,setUser]=useState([]);
    const[notification,setNotifiction]=useState([]);
    const[error,setError]=useState(null);
    const[loading,setLoading]=useState(true);

    useEffect(()=>{
        const fetchNotifiction=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/notification`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch notification");
                }
                if(Array.isArray(data)){
                    setNotifiction(data);
                }
                else if(Array.isArray(data.data)){
                    setNotifiction(data.data);
                }
                else {
                    setNotifiction([]);
                }
            }
            catch(err){
                console.error(err.message);
                setError(err.message);
            }
            finally{
                setLoading(false);
            }
        }
        fetchNotifiction();
    },[]);
 useEffect(()=>{
        const fetchUser=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/users`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch user");
                }
                if(Array.isArray(data)){
                    setUser(data);
                }
                else if(Array.isArray(data.data)){
                    setUser(data.data);
                }
                else{
                    setUser([]);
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
        fetchUser();
    },[]);

     useEffect(()=>{
        const fetchPost=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/post`,{
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch Post");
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

    return(
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Notification</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Send By</th>
                            <th>Received By</th>
                            <th>Post</th>
                            <th>Type</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {notification.length===0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is not found</td>
                            </tr>
                        ):(
                            notification.map((not,index)=>{
                                return(
                                    <tr key={not.notification_id}>
                                        <td>{index+1}</td>
                                         <td>
                                            {
                                                user.find(u=>String(u.user_id)===String(not.sender_id))?.name || "N/A"
                                            }
                                        </td>

                                        <td>
                                            {
                                                user.find(u=>String(u.user_id)===String(not.receiver_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            {
                                                post.find(p=>String(p.post_id)===String(not.post_id))?.content || "N/A"
                                            }
                                        </td>
                                        <td>{not.type}</td>
                                        <td>
                                            <Link to={`/user/update-notification/${not.notification_id}`} className="btn btn-success">Edit</Link>&nbsp;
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
export default ViewNotification;