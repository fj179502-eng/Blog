import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate, useParams } from "react-router-dom";

const UpdateFollower = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const [users, setUsers] = useState([]);
    const [formData, setFormData] = useState({ follower_user_id: "", following_user_id: "" });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch the single follower relationship record
    useEffect(() => {
        const fetchFollower = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/follower/${id}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch follower record");
                }
                setFormData({
                    follower_user_id: data.follower_user_id || "",
                    following_user_id: data.following_user_id || "",
                });
            } catch (err) {
                console.error(err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchFollower();
    }, [id]);

    // Fetch all users for dropdown lists
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Failed to fetch users");
                }
                if (Array.isArray(data)) {
                    setUsers(data);
                } else if (Array.isArray(data.data)) {
                    setUsers(data.data);
                } else {
                    setUsers([]);
                }
            } catch (err) {
                console.error(err);
                setError(err.message);
            }
        };
        fetchUsers();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        if (String(formData.follower_user_id) === String(formData.following_user_id)) {
            setError("❌ A user cannot follow themselves.");
            setLoading(false);
            return;
        }
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/follower/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Failed to update follower");
            }
            alert("✅ Follower updated successfully");
            navigate("/user/view-follower");
        } catch (err) {
            console.error(err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Update Follower</h3>
                <form onSubmit={handleUpdate}>
                    <div className="form-group">
                        <label htmlFor="follower_user_id">Follower *</label>
                        <select
                            id="follower_user_id"
                            name="follower_user_id"
                            required
                            value={formData.follower_user_id}
                            onChange={handleChange}
                        >
                            <option value="">Select Follower</option>
                            {users.map((u) => (
                                <option key={u.user_id} value={u.user_id}>
                                    {u.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="following_user_id">Following *</label>
                        <select
                            id="following_user_id"
                            name="following_user_id"
                            required
                            value={formData.following_user_id}
                            onChange={handleChange}
                        >
                            <option value="">Select Following</option>
                            {users.map((u) => (
                                <option key={u.user_id} value={u.user_id}>
                                    {u.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <br />
                    <button type="submit" className="btn1">
                        Update Follower
                    </button>
                    <p><br /></p>
                </form>
            </div>
        </div>
    );
};

export default UpdateFollower;