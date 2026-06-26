import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../style/style.css";
const AddPost = () => {
    const [userId, setusreId] = useState("");
    const [user, setUser] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
           const body = {user_id: userId,title,content};
           const result = await fetch("http://localhost:4000/api/post",{
            method:"POST",
            headers:{"Content-Type":"application/json",Authorization:`Bearer ${token}`},
        body:JSON.stringify(body)
    });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch Post");
            }
            alert("✅ Add Post successfully");
            navigate("/admin/view-post");
        }
        catch (err) {
            console.error(err);
            return setError(err.message);
        }
        finally {
            setLoading(false);
        }

    }
    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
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
        }
        fetchUser();
    }, [])

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Post</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="userId">User *</label>
                        <select id="userId" name="UserId" required value={userId} onChange={(e) => setusreId(e.target.value)}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => {
                                    return <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                })
                            ) : (
                                <option disabled>User not Aviable</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="title" >Title *</label>
                        <input type="text" name="title" required placeholder="Enter..." value={title} onChange={(e) => setTitle(e.target.value)} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content" >Content *</label>
                        <textArea required placeholder="Enter..." value={content} onChange={(e) => setContent(e.target.value)}></textArea>
                    </div>
                    <br />
                    <button type="submit" className="btn1" >Add Post</button>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}
export default AddPost;