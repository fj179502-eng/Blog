import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate } from 'react-router-dom';
const AddComment = () => {
    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState("");
    const [postId, setPostId] = useState("");
    const [post, setPost] = useState([]);
    const [comment, setComment] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const body = { user_id: userId, post_id: postId, comment };
            const result = await fetch(`http://localhost:4000/api/comment`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch comment");
            }
            alert("✅ Add Commment post successfully");
            navigate("/user/view-comment");
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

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
            finally {
                setLoading(false);
            }
        }
        fetchPost();
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/user`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch user");
                }
                setUserName(data.name);
                setUserId(data.user_id);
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
    }, [])


    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Comment</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user">User </label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                        <input type="hidden" name="user_id" value={userId} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="post">Post </label>
                        <select value={postId} onChange={(e) => setPostId(e.target.value)} required >
                            <option value="">Select Post</option>
                            {post.map((p) => (
                                <option key={p.post_id} value={p.post_id}>{p.title}</option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="comment">Comment </label>
                        <textarea
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            placeholder="Enter your comment"
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn1">Add Comment</button>
                </form>
            </div>
        </div>
    )
}
export default AddComment;