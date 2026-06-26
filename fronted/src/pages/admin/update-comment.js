import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../style/style.css";

const UpdateComment = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [post, setPost] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        user_id: "",
        post_id: "",
        comment: "",
        user_name: ""
    });

    useEffect(() => {
        const fetchComment = async () => {
            setLoading(true);
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/comment/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch comment");
                }
                setFormData({
                    user_id: data.user_id || "",
                    post_id: data.post_id || "",
                    comment: data.comment || "",
                    user_name: data.user_name || ""
                });
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
            finally {
                setLoading(false);
            }

        }
        fetchComment();
    }, [id]);

    const handleEditChnage = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/comment/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify({
                    user_id: formData.user_id,
                    post_id: formData.post_id,
                    comment: formData.comment
                })
            });

            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Comment update failed");
            }
            alert("✅ Update Comment Successfully");
            navigate("/admin/view-admin-comment");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/post`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch post");
                }
                if (Array.isArray(data)) {
                    setPost(data);
                }
                else if (Array.isArray(data.data)) {
                    setPost(data.data);
                }
                else {
                    setPost([]);
                }
            }
            catch (err) {
                console.error(err);
                setError(err.message);
            }
        }
        fetchPost();
    }, []);

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Comment</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="user">User </label>
                        <input
                            type="text"
                            name="user_name"
                            value={formData.user_name}
                            readOnly
                            style={{ background: "#f0f0f0" }}
                        />
                        <input type="hidden" name="user_id" value={formData.user_id} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="post">Post </label>
                        <select
                            name="post_id"
                            value={formData.post_id}
                            onChange={handleEditChnage}
                            required
                        >
                            <option value="">Select Post</option>
                            {post.map((p) => (
                                <option key={p.post_id} value={p.post_id}>{p.content}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="comment">Comment </label>
                        <textarea
                            name="comment"
                            value={formData.comment}
                            onChange={handleEditChnage}
                            placeholder="Enter your comment"
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn1" disabled={loading}>
                        {loading ? "Updating..." : "Update Comment"}
                    </button>
                </form>
            </div>
        </div>
    )
}
export default UpdateComment;