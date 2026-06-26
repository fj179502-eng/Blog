import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../auth/AuthContext";
import { FaUsers, FaNewspaper, FaComment, FaTags, FaPlus, FaEye, FaAlignLeft } from "react-icons/fa";
import "../style/style.css";

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const [stats, setStats] = useState({
        users: 0,
        posts: 0,
        comments: 0,
        categories: 0
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAdminStats = async () => {
            try {
                setLoading(true);
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };

                // Fetch users, posts, comments, and categories
                const [usersRes, postsRes, commentsRes, categoriesRes] = await Promise.all([
                    fetch("http://localhost:4000/api/users", { headers }),
                    fetch("http://localhost:4000/api/post", { headers }),
                    fetch("http://localhost:4000/api/comment", { headers }),
                    fetch("http://localhost:4000/api/category", { headers })
                ]);

                const users = await usersRes.json();
                const posts = await postsRes.json();
                const comments = await commentsRes.json();
                const categories = await categoriesRes.json();

                setStats({
                    users: Array.isArray(users) ? users.length : 0,
                    posts: Array.isArray(posts) ? posts.length : 0,
                    comments: Array.isArray(comments) ? comments.length : 0,
                    categories: Array.isArray(categories) ? categories.length : 0
                });
            } catch (err) {
                console.error("Error fetching admin stats:", err);
                setError("Failed to load admin dashboard metrics");
            } finally {
                setLoading(false);
            }
        };

        fetchAdminStats();
    }, []);

    const getInitials = (name) => {
        if (!name) return "A";
        return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-header">
                <h2 className="dashboard-welcome">Admin Console</h2>
                <p className="dashboard-subtitle">Monitor posts, categories, comments, and users performance.</p>
            </div>

            {error && <div className="alert alert-danger">⚠️ {error}</div>}

            {/* Profile Summary Card */}
            <div className="profile-summary-card">
                <div className="profile-avatar" style={{ background: "#ef4444" }}>
                    {getInitials(user?.name)}
                </div>
                <div className="profile-details">
                    <h4>{user?.name} (Administrator)</h4>
                    <p>📧 {user?.email}</p>
                    <span className="badge-role" style={{ background: "#fee2e2", color: "#991b1b" }}>{user?.role}</span>
                </div>
            </div>

            {loading ? (
                <div style={{ textAlign: "center", padding: "40px", fontSize: "18px", color: "#64748b" }}>
                    Loading system metrics...
                </div>
            ) : (
                <>
                    {/* Stats Cards Grid */}
                    <div className="stats-grid">
                        <div className="stat-card" style={{ borderLeftColor: "#3b82f6" }}>
                            <div className="stat-info">
                                <span className="stat-title">Total Users</span>
                                <span className="stat-value">{stats.users}</span>
                            </div>
                            <FaUsers className="stat-icon" />
                        </div>

                        <div className="stat-card" style={{ borderLeftColor: "#ef4444" }}>
                            <div className="stat-info">
                                <span className="stat-title">Total Posts</span>
                                <span className="stat-value">{stats.posts}</span>
                            </div>
                            <FaNewspaper className="stat-icon" />
                        </div>

                        <div className="stat-card" style={{ borderLeftColor: "#10b981" }}>
                            <div className="stat-info">
                                <span className="stat-title">Total Comments</span>
                                <span className="stat-value">{stats.comments}</span>
                            </div>
                            <FaComment className="stat-icon" />
                        </div>

                        <div className="stat-card categories">
                            <div className="stat-info">
                                <span className="stat-title">Categories</span>
                                <span className="stat-value">{stats.categories}</span>
                            </div>
                            <FaTags className="stat-icon" />
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <h3 className="actions-section-title">Quick Actions</h3>
                    <div className="actions-grid">
                        <Link to="/admin/add-post" className="action-card">
                            <FaPlus className="action-icon" />
                            <span>Add New Post</span>
                        </Link>
                        <Link to="/admin/view-post" className="action-card">
                            <FaEye className="action-icon" />
                            <span>View All Posts</span>
                        </Link>
                        <Link to="/admin/add-category" className="action-card">
                            <FaPlus className="action-icon" />
                            <span>Add Category</span>
                        </Link>
                        <Link to="/admin/view-category" className="action-card">
                            <FaTags className="action-icon" />
                            <span>View Categories</span>
                        </Link>
                        <Link to="/admin/view-admin-comment" className="action-card">
                            <FaComment className="action-icon" />
                            <span>View Comments</span>
                        </Link>
                    </div>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;