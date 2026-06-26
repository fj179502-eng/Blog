import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../auth/AuthContext";
import { FaComment, FaHeart, FaSave, FaUserFriends, FaUserPlus, FaUserAlt, FaPlus } from "react-icons/fa";
import "../style/style.css";

const UserDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({ comments: 0, likes: 0, savedPosts: 0, followers: 0, following: 0 });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!user) return;
        const fetchStatsData = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };
                const [commentsRes, likesRes, savesRes, followersRes] = await Promise.all([
                    fetch("http://localhost:4000/api/comment", { headers }),
                    fetch("http://localhost:4000/api/like", { headers }),
                    fetch("http://localhost:4000/api/savepost", { headers }),
                    fetch("http://localhost:4000/api/follower", { headers })
                ]);

                const comments = await commentsRes.json();
                const likes = await likesRes.json();
                const saves = await savesRes.json();
                const followers = await followersRes.json();

                const userId = String(user.user_id);
                const userCommentsCount = Array.isArray(comments) ? comments.filter(c => String(c.user_id) === userId).length : 0;

                const userLikesCount = Array.isArray(likes) ? likes.filter(l => String(l.user_id) === userId).length : 0;

                const userSavesCount = Array.isArray(saves) ? saves.filter(s => String(s.user_id) === userId).length : 0;

                const followersCount = Array.isArray(followers) ? followers.filter(f => String(f.following_user_id) === userId).length : 0;

                const followingCount = Array.isArray(followers) ? followers.filter(f => String(f.follower_user_id) === userId).length : 0;

                setStats({ comments: userCommentsCount, likes: userLikesCount, savedPosts: userSavesCount, followers: followersCount, following: followingCount });
            }
            catch (err) {
                console.error("Error fetching user stats:", err);
                setError("Failed to load dashboard metrics");
            }
            finally {
                setLoading(false);
            }
        };

        fetchStatsData();
    }, [user]);

    const getInitials = (name) => {
        if (!name) return "U";
        return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2 className="dashboard-welcome">Welcome back, {user?.name || "User"}! 👋</h2>
                <p className="dashboard-subtitle">Here is what is happening with your blog activities today.</p>
            </div>

            {error && <div className="alert alert-danger">⚠️ {error}</div>}

            {/* Profile Summary Card */}
            <div className="profile-summary-card">
                <div className="profile-avatar">
                    {getInitials(user?.name)}
                </div>
                <div className="profile-details">
                    <h4>{user?.name}</h4>
                    <p>📧 {user?.email}</p>
                    <span className="badge-role">{user?.role}</span>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: "40px", fontSize: "18px", color: "#64748b" }}>
                    Loading your stats metrics...
                </div>
            ) : (
                <>
                    {/* Stats Cards Grid */}
                    <div className="stats-grid">
                        <div className="stat-card comments">
                            <div className="stat-info">
                                <span className="stat-title">My Comments</span>
                                <span className="stat-value">{stats.comments}</span>
                            </div>
                            <FaComment className="stat-icon" />
                        </div>

                        <div className="stat-card likes">
                            <div className="stat-info">
                                <span className="stat-title">Likes Given</span>
                                <span className="stat-value">{stats.likes}</span>
                            </div>
                            <FaHeart className="stat-icon" />
                        </div>

                        <div className="stat-card saves">
                            <div className="stat-info">
                                <span className="stat-title">Saved Posts</span>
                                <span className="stat-value">{stats.savedPosts}</span>
                            </div>
                            <FaSave className="stat-icon" />
                        </div>

                        <div className="stat-card followers">
                            <div className="stat-info">
                                <span className="stat-title">Followers</span>
                                <span className="stat-value">{stats.followers}</span>
                            </div>
                            <FaUserFriends className="stat-icon" />
                        </div>

                        <div className="stat-card">
                            <div className="stat-info">
                                <span className="stat-title">Following</span>
                                <span className="stat-value">{stats.following}</span>
                            </div>
                            <FaUserPlus className="stat-icon" />
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <h3 className="actions-section-title">Quick Actions</h3>
                    <div className="actions-grid">
                        <Link to="/user/add-comment" className="action-card">
                            <FaComment className="action-icon" />
                            <span>Comment on Post</span>
                        </Link>
                        <Link to="/user/add-like" className="action-card">
                            <FaHeart className="action-icon" />
                            <span>Like a Post</span>
                        </Link>
                        <Link to="/user/add-save-post" className="action-card">
                            <FaSave className="action-icon" />
                            <span>Save a Post</span>
                        </Link>
                        <Link to="/user/add-profile" className="action-card">
                            <FaUserAlt className="action-icon" />
                            <span>Create Profile</span>
                        </Link>
                        <Link to="/user/add-follower" className="action-card">
                            <FaPlus className="action-icon" />
                            <span>Add Follower</span>
                        </Link>
                    </div>
                </>
            )}
        </div>
    );
};

export default UserDashboard;
