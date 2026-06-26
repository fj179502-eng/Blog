import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate, useParams } from "react-router-dom";
const UpdateProfile = () => {
    const { id } = useParams();
    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ user_id: "", bio: "", image: "" });
    const [file, setFile] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await fetch(`http://localhost:4000/api/profile/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                })
                const data = await result.json();
                if (!result.ok) {
                    throw new Error(data.message || "Faild to fetch profile");
                }
                setFormData({
                    user_id: data.user_id || "",
                    bio: data.bio || "",
                    image: data.image || "",
                })
            }
            catch (err) {
                console.error(err.message);
            }
        }
        fetchProfile();
    }, [id]);
    const handleEditChnage = async (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    }
    const UpdateProfile = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const dataToSend = new FormData();
            dataToSend.append("user_id", userId);
            dataToSend.append("bio", formData.bio);

            if (file) {
                dataToSend.append("image", file);
            } else {
                dataToSend.append("image", formData.image);
            }

            const result = await fetch(`http://localhost:4000/api/profile/${id}`, {
                method: "PUT",
                headers: { Authorization: `Bearer ${token}` },
                body: dataToSend,
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "profile update faild");
            }
            alert("✅ Profile update succesfully");
            navigate("/user/view-profile");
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
                <h3 className="title">Update Profile</h3>
                <form onSubmit={UpdateProfile}>
                    <div className="form-group">
                        <label htmlFor="user">User *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                        <input type="hidden" name="user_id" value={userId} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="bio">Bio *</label>
                        <textarea name="bio" required placeholder="Enter..." value={formData.bio} onChange={handleEditChnage}></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image</label>
                        <input type="file" name="image" onChange={(e) => setFile(e.target.files[0])} />
                        {formData.image && <p><small>Current: {formData.image}</small></p>}
                    </div>
                    <br />
                    <button type="submit" className="btn1" disabled={loading}>
                        {loading ? "Updating..." : "Update Profile"}
                    </button>
                    <p><br /></p>


                </form>
            </div>
        </div>
    )
}
export default UpdateProfile