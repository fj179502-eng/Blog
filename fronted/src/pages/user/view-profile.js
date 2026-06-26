import React, { useEffect, useState } from "react";
import "../style/style.css";
import { Link } from "react-router-dom";

const ViewProfile = () => {
    const [user, setUser] = useState([]);
    const [profile, setProfile] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                const reuslt = await fetch(`http://localhost:4000/api/profile`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await reuslt.json();
                if (!reuslt.ok) {
                    throw new Error(data.message || "Failt to fetch profile");
                }
                if (Array.isArray(data)) {
                    setProfile(data);
                }
                else if (Array.isArray(data.data)) {
                    setProfile(data.data);
                }
                else {
                    setProfile([]);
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
        fetchProfile();
    }, [])

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem("token");
                const reuslt = await fetch(`http://localhost:4000/api/users`, {
                    headers: { Authorization: `Bearer ${token}` },
                })
                const data = await reuslt.json();
                if (!reuslt.ok) {
                    throw new Error(data.message || "Faild to fetch User");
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

    const deleteProfile = async (id) => {
        if (!window.confirm(`Are you sure you went to delete the profile`));
        try {
            const token = localStorage.getItem("token");
            const result = await fetch(`http://localhost:4000/api/profile/${id}`, {
                method: "DELETE",
                headers: { Authorization: `Bearer ${token}` },
            })
            const data = await result.json();
            if (!result.ok) {
                throw new Error(data.message || "Profile delete faild");
            }
            setProfile(prev => prev.filter(pro => pro.profile_id !== id));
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
                <h3 className="title">View Profile</h3>
                <table className="table table-bordered table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Sno#</th>
                            <th>User</th>
                            <th>Bio</th>
                            <th>Image</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {profile.length === 0 ? (
                            <tr>
                                <td colSpan="8" align="center">data is not found</td>
                            </tr>
                        ) : (
                            profile.map((pro, index) => {
                                return (
                                    <tr key={pro.profile_id}>
                                        <td>{index + 1}</td>
                                        <td>{
                                            user.find(u => String(u.user_id) === String(pro.user_id))?.name || "N/A"
                                        }
                                        </td>
                                        <td>{pro.bio}</td>
                                        <td>
                                            <img src={`http://localhost:4000/uploads/${pro.image}`} alt="profile" style={{ width: "50px", height: "50px", objectFit: "cover", borderRadius: "50%" }} />
                                        </td>
                                        <td>
                                            <Link to={`/user/update-profile/${pro.profile_id}`} className="btn btn-success" >Edit</Link>&nbsp;
                                            <button onClick={(e) => deleteProfile(pro.profile_id)} className="btn btn-danger">Delete</button>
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
export default ViewProfile