import React, { useState, useEffect } from "react";
import "../style/style.css";
import { Link } from "react-router-dom";

const ViewFollower = () => {
    const [user, setUser] = useState([]);
    const [followers, setFollowers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFollowers = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/follower`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch followers");
                }
                if (Array.isArray(data)) {
                    setFollowers(data);
                } else if (Array.isArray(data.data)) {
                    setFollowers(data.data);
                } else {
                    setFollowers([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchFollowers();
    }, []);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch users");
                }
                if (Array.isArray(data)) {
                    setUser(data);
                } else if (Array.isArray(data.data)) {
                    setUser(data.data);
                } else {
                    setUser([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const deleteFollower = async (id) => {
        if (!window.confirm("Are you sure you want to delete this follower relation?")) {
            return;
        }
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/follower/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` }
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to delete follower");
            }
            alert("✅ Follower deleted successfully");
            setFollowers(prev => prev.filter(f => String(f.follower_id) !== String(id)));
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    };

    return (
        <div className="container">
            <div className="home2">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">View Follower</h3>

                {loading && <div style={{ textAlign: "center", marginBottom: "15px" }}>Loading data...</div>}

                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>Follower</th>
                            <th>Following</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {followers.length === 0 ? (
                            <tr>
                                <td colSpan="4" align="center">No followers data found</td>
                            </tr>
                        ) : (
                            followers.map((f, index) => {
                                const followerName = user.find(u => String(u.user_id) === String(f.follower_user_id))?.name || "N/A";
                                const followingName = user.find(u => String(u.user_id) === String(f.following_user_id))?.name || "N/A";
                                return (
                                    <tr key={f.follower_id}>
                                        <td>{index + 1}</td>
                                        <td>{followerName}</td>
                                        <td>{followingName}</td>
                                        <td>
                                            <Link to={`/user/update-follower/${f.follower_id}`} className="btn btn-success">Edit</Link>&nbsp;
                                            <button onClick={() => deleteFollower(f.follower_id)} className="btn btn-danger">Delete</button>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ViewFollower;