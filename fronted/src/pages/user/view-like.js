import React, { useState, useEffect } from "react";
import "../style/style.css";
import { Link } from "react-router-dom";
const ViewLike = () => {
    const [user, setUser] = useState([]);
    const [post, setPost] = useState([]);
    const [like, setLike] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchLike = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/like`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch like");
                }
                if (Array.isArray(data)) {
                    setLike(data);
                }
                else if (Array.isArray(data.data)) {
                    setLike(data.data);
                }
                else {
                    setLike([]);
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
        fetchLike();
    }, []);


    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/post`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "faild to fetch post");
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
                setLoading(true);
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` }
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

    const deleteLike = async (id) => {
        if (!window.confirm("Are you sure you went to delete the like"));
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/like/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Like delete faild");
            }
            setLike(prev => prev.filter(li => String(li.like_id) !== String(id)));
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
                <h3 className="title">View Like</h3>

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
                        {like.length === 0 ? (
                            <tr>
                                <td colSpan="8" align="center">Data is not found</td>
                            </tr>
                        ) : (
                            like.map((li, index) => {
                                return (
                                    <tr key={li.like_id}>
                                        <td>{index + 1}</td>
                                        <td>
                                            {
                                                user.find(u => String(u.user_id) === String(li.user_id))?.name || "N/A"
                                            }
                                        </td>
                                        <td>
                                            {
                                                post.find(p => String(p.post_id) === String(li.post_id))?.content || "N/A"
                                            }
                                        </td>
                                        <td>
                                            <Link to={`/user/update-like/${li.like_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={() => deleteLike(li.like_id)} className="btn btn-danger">Delete</button>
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
export default ViewLike;
