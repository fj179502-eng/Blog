import React, { useState, useEffect } from "react";
import "../style/style.css";
import { Link } from "react-router-dom";

const ViewPost = () => {
    const [post, setPost] = useState([]);
    const [user, setUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/post`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild To Fetch Post");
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
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await result.json();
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

    const deletePost = async (id) => {
        if (!window.confirm("Are you sure you went to delete the post")) return;
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/post/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.mesage || "post delete faild");
            }
            setPost(prev => prev.filter(p => String(p.post_id) !== String(id)));
        }
        catch (err) {
            console.error(err);
            setError(err.message);
        }

    }

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Post</h3>

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Title</th>
                            <th>Content</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {post.length === 0 ? (
                            <tr>
                                <td colSpan="8" align="center">Data is not found</td>
                            </tr>
                        ) : (
                            post.map((p, index) => {
                                return (
                                    <tr key={p.post_id}>
                                        <td>{index + 1}</td>
                                        <td>{
                                            user.find(u => String(u.user_id) === String(p.user_id))?.name || "N/A"
                                        }</td>
                                        <td>{p.title}</td>
                                        <td>{p.content}</td>
                                        <td>
                                            <Link to={`/admin/update-post/${p.post_id}`} className="btn btn-success">Update</Link>&nbsp;
                                            <button onClick={() => deletePost(p.post_id)} className="btn btn-danger">Delete</button>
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
export default ViewPost;