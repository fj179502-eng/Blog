import React,{useState,useEffect} from "react";
import "../style/style.css";
import { Link, useNavigate } from "react-router-dom";
const ViewSavePost=()=>{
    const[savePost,setSavePost]=useState([]);
    const[user,setUser]=useState([]);
    const[post,setPost]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState(null);


    useEffect(()=>{
        const fetchSavePost=async()=>{
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/savepost`,{
                    headers:{Authorization:`Bearer ${token}`}
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Faild to fetch save post");
                }
                if(Array.isArray(data)){
                    setSavePost(data);
                }
                else if(Array.isArray(data.data)){
                    setSavePost(data);
                }
                else{
                    setSavePost([]);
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
        fetchSavePost();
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
                    throw new Error(data.message||"Faild to fetch  post");
                }
                if(Array.isArray(data)){
                    setPost(data);
                }
                else if(Array.isArray(data.data)){
                    setPost(data);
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

       useEffect(() => {
              const fetchUser = async () => {
                  try {
                      const token = localStorage.getItem("token");
                      const reuslt = await fetch(`http://localhost:4000/api/users`, {
                          headers: { Authorization: `Bearer ${token}` },
                      })
                      const data = await reuslt.json();
                      if (!reuslt.ok) {
                          throw new Error(data.message || "Faild to fetch User");
                      }
                      if (Array.isArray(data)) {
                          setUser(data);
                      }
                      else if (Array.isArray(data.data)) {
                          setUser(data.data);
                      }
                      else {
                          setUser([]);
                      }
                  }
                  catch (err) {
                      console.error(err);
                      setError(err.message);
                  }
                  finally {
                      setLoading(false);
                  }
              }
              fetchUser();
          }, []);

          const deleteSavePost=async(id)=>{
            if(!window.confirm("Are you sure you went to delete the save post")) return;
            try{
                const token=localStorage.getItem("token");
                const result=await fetch(`http://localhost:4000/api/savepost/${id}`,{
                    method:"DELETE",
                    headers:{Authorization:`Bearer ${token}`},
                })
                const data=await result.json();
                if(!result.ok){
                    throw new Error(data.message||"Save post delete faild");
                }
                setSavePost(prev=>prev.filter(sp=>sp.saved_post_id !==id));
            }
            catch(err){
                console.error(err);
                setError(err.message);
            }
          }


    return(
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Save Post</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Post</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            savePost.length===0 ? (
                                <tr>
                                    <td colSpan="7" align="center">data is not found</td>
                                </tr>
                            ):(
                                savePost.map((sp,index)=>{
                                    return(
                                        <tr key={sp.saved_post_id}>
                                            <td>{index+1}</td>
                                           <td>{
                                             user.find(u => String(u.user_id) === String(sp.user_id))?.name || "N/A"
                                             }
                                            </td>

                                             <td>{
                                               post.find(p=>String(p.post_id) ===String(sp.post_id))?.content||"N/A"
                                               }
                                            </td>
                                            <td>
                                                <Link to={`/user/update-save-post/${sp.saved_post_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                                <button onClick={()=>deleteSavePost(sp.saved_post_id)} className="btn btn-danger">Delete</button>
                                            </td>

                                        </tr>
                                    )
                                })
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}
export default ViewSavePost;