import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate } from "react-router-dom";
const AddFollower = () => {
    const [followerUserId, setFollowerUserId] = useState("");
    const [user, setUser] = useState([]);
    const [followingUserId, setFollowingUserId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const navigate = useNavigate();
    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        if (String(followerUserId) === String(followingUserId)) {
            setError("❌ A user cannot follow themselves.");
            setLoading(false);
            return;
        }
        try {
            const token = localStorage.getItem("token");
            const body = { follower_user_id: followerUserId, following_user_id: followingUserId };
            const result = await fetch(`http://localhost:4000/api/follower`, {
                method: "POST",
                headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                body: JSON.stringify(body),
            });
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to Fetch Follower");
            }
            alert("✅ Your follower add successfully");
            navigate("/user/view-follower");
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
        const fetchUser = async () => {
            try {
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
    }, [])


    return (
        <div className="container">
            <div className="home1">
                {error && <div className="login-error">⚠️ {error}</div>}
                <h3 className="title">Add Follower</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user">Follower *</label>
                        <select id="followerUserId" name="followerUserId" required value={followerUserId} onChange={(e) => setFollowerUserId(e.target.value)}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>
                                ))
                            ) : (
                                <option disabled>Flollower Not Found</option>
                            )}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="user">Following *</label>
                        <select id="followingUserId" name="followingUserId" required value={followingUserId} onChange={(e) => setFollowingUserId(e.target.value)}>
                            <option value="">Select</option>
                            {user.length > 0 ? (
                                user.map((u) => (
                                    <option key={u.user_id} value={u.user_id}>{u.name}</option>))
                            ) : (
                                <option disabled>Following not found</option>
                            )}
                        </select>
                    </div>
                    <br />
                    <button type="submit" className="btn1">Add</button>
                    <p><br /></p>

                </form>
            </div>
        </div>
    )
}
export default AddFollower;