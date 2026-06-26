import React, { useState, useEffect } from "react";
import "../style/style.css";
import { Link } from "react-router-dom";
const ViewAdminComment = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [post, setPost] = useState([]);
    const [user, setUser] = useState([]);
    const [comment, setComment] = useState([]);

    useEffect(() => {
        const fetchCommnet = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/comment`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch comment");
                }
                if (Array.isArray(data)) {
                    setComment(data);
                }
                else if (Array.isArray(data.data)) {
                    setComment(data.data);
                }
                else {
                    setComment([]);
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
        fetchCommnet();
    }, []);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch user");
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

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/post`, {
                    headers: { Authorization: `Bearer ${token}` },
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

    const deleteComment = async (id) => {
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/comment/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to delete comment");
            }
            alert("✅ Delete Comment Successfully");
            setComment(prev => prev.filter(c => c.comment_id !== id));
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }
        finally {
            setLoading(false);
        }
    }

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Comment</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Post</th>
                            <th>Comment</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {comment.length === 0 ? (
                            <tr>
                                <td colSpan="7" align="center">Data is nt found</td>
                            </tr>
                        ) : (
                            comment.map((com, index) => {
                                return (
                                    <tr key={com.comment_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(com.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            {
                                                post.find(p => String(p.post_id) === String(com.post_id))?.content || "N/A"
                                            }
                                        </td>
                                        <td>{com.comment}</td>
                                        <td>
                                            <Link to={`/admin/update-comment/${com.comment_id}`} className="btn btn-success">Update</Link> &nbsp;
                                            <button onClick={() => deleteComment(com.comment_id)} className="btn btn-danger">Delete</button>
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
export default ViewAdminComment;