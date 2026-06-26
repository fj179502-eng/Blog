import React, { useState, useEffect } from "react";
import "../style/style.css";
import { useNavigate } from "react-router-dom";
const AddProfile = () => {
    const [userName, setUserName] = useState("");
    const [userId, setUserId] = useState("");
    const [bio, setBio] = useState("");
    const [image, setImage] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const token = localStorage.getItem("token");
            const formData = new FormData();
            formData.append("user_id", userId);
            formData.append("bio", bio);
            formData.append("image", image); // This is now a file object

            const result = await fetch(`http://localhost:4000/api/profile`, {
                method: "POST",
                headers: { Authorization: `Bearer ${token}` },
                body: formData,
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Faild to fetch profile");
            }
            alert("✅ profile add successfully");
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
                <h3 className="title">Add Profile</h3>
                <form onSubmit={onSubmitForm}>
                    <div className="form-group">
                        <label htmlFor="user">User *</label>
                        <input type="text" value={userName} readOnly style={{ background: "#f0f0f0" }} />
                        <input type="hidden" name="user_id" value={userId} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="bio">Bio *</label>
                        <textarea name="bio" required placeholder="Enter..." value={bio} onChange={(e) => setBio(e.target.value)}></textarea>
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image *</label>
                        <input type="file" name="image" required onChange={(e) => setImage(e.target.files[0])} />
                    </div>
                    <br />
                    <button type="submit" className="btn1">Add Profile</button>
                    <p><br /></p>


                </form>
            </div>
        </div>
    )
}
export default AddProfile