import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate, useParams } from "react-router-dom";
const UpdatePost = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [user, setUser] = useState([]);
    const [formData, setFormData] = useState({ user_id: "", title: "", content: "" });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/post/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch post");
                }
                setFormData({
                    user_id: data.user_id || "",
                    title: data.title || "",
                    content: data.content || "",
                })
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchPost();
    }, []);

    const handleEditChange = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/post/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(formData),
            })

            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.mesage || "post update faild");
            }
            alert("✅ Post Update Successfully");
            navigate("/admin/view-post");

        }
        catch (err) {
            console.error(err);
            setError(err.message);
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
                <h3 className="title">Update Post</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="user_id">User *</label>
                        <select id="user_id" name="User_id" required value={formData.user_id} onChange={handleEditChange}>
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
                        <input type="text" name="title" required placeholder="Enter..." value={formData.title} onChange={handleEditChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Content *</label>
                        <textarea name="content" required placeholder="Enter..." value={formData.content} onChange={handleEditChange}></textarea>
                    </div>
                    <br />
                    <button type="submit" className="btn1" >Add Post</button>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}
export default UpdatePost;