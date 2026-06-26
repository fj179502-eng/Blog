import React,{useState, useContext} from "react";
import "../style/style.css";
import {Link, useNavigate} from "react-router-dom";
import logo from "../IMG.jpg";
import {FaPodcast, FaRegCircle, FaTachometerAlt,FaComment,FaHeart,FaUserAlt,FaSave,FaNewspaper,FaHeartBroken, FaSignOutAlt} from 'react-icons/fa';
import { AuthContext } from "../../auth/AuthContext";
const UserSidebar=({sidebarOpen,setSidebarOpen})=>{
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);
    
    const closeSidebar=async()=>{
        setSidebarOpen && setSidebarOpen(false);
    }

    const handleLogout = () => {
        logout();
        navigate("/admin/login");
    };

    const [commentOpen,setCommentOpen]=useState("");
    const[likeOpen,setLikeOpen]=useState("");
    const[profileOpen,setProfileOpen]=useState("");
    const[savePostOpen,setSavePostOpen]=useState("");
    const[notificationOpen,setNotificationOpen]=useState("");
    const[followerOpen,setFollowerOpen]=useState("");

    const toggleComment=()=>{
        setCommentOpen(!commentOpen);
        setLikeOpen(false);
        setProfileOpen(false);
        setSavePostOpen(false);
        setNotificationOpen(false);
        setFollowerOpen(false);
    }
    const toggleLike=()=>{
        setLikeOpen(!likeOpen);
        setCommentOpen(false);
        setProfileOpen(false);
        setSavePostOpen(false);
        setNotificationOpen(false);
        setFollowerOpen(false);
    }
     const toggleProfile=()=>{
        setProfileOpen(!profileOpen);
        setCommentOpen(false);
        setLikeOpen(false);
        setSavePostOpen(false);
        setNotificationOpen(false);
        setFollowerOpen(false);
    }

      const toggleSavePost=()=>{
        setSavePostOpen(!savePostOpen);
        setCommentOpen(false);
        setLikeOpen(false);
        setProfileOpen(false);
        setNotificationOpen(false);
        setFollowerOpen(false);
    }

     const toggleNotification=()=>{
        setNotificationOpen(!notificationOpen);
        setCommentOpen(false);
        setLikeOpen(false);
        setProfileOpen(false);
        setSavePostOpen(false);
        setFollowerOpen(false);
    }

    const toggleFollower=()=>{
        setFollowerOpen(!followerOpen);
        setCommentOpen(false);
        setLikeOpen(false);
        setProfileOpen(false);
        setSavePostOpen(false);
        setNotificationOpen(false);
    }

    return(
        <>
        {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

        <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>
            <div className="logo-section">
                <img src={logo} alt="image Logo" className="logo" />
                <h3>User</h3>
                </div>

            <div className="sidebar-menu">
                <div className="menu-item">
                    <Link to="/user/userdashboard" onClick={closeSidebar}><span className="icon"><FaTachometerAlt/> </span> User Dashboard</Link>
                </div>
            

            <div className="menu-item dropdown-toggle" onClick={toggleComment}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaComment/> </span>Comment Operation</Link>
            </div>
            {commentOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-comment"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Comment Post</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-comment"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Comment</Link>
                    </div>

                </div>
            )}

            <div className="menu-item dropdown-toggle" onClick={toggleLike}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaHeart/> </span>Like Operation</Link>
            </div>
            {likeOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-like"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Like</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-like"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Like</Link>
                    </div>

                </div>
            )}

             <div className="menu-item dropdown-toggle" onClick={toggleProfile}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaUserAlt/> </span>Profile Operation</Link>
            </div>
            {profileOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-profile"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Profile</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-profile"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Profile</Link>
                    </div>

                </div>
            )}

            
             <div className="menu-item dropdown-toggle" onClick={toggleSavePost}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaSave/> </span>Save Post Operation</Link>
            </div>
            {savePostOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-save-post"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Save Post</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-save-post"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Save Post</Link>
                    </div>

                </div>
            )}

            <div className="menu-item dropdown-toggle" onClick={toggleNotification}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaNewspaper/> </span>Notification Operation</Link>
            </div>
            {notificationOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-notification"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Notification</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-notification"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Notification</Link>
                    </div>

                </div>
            )}

            <div className="menu-item dropdown-toggle" onClick={toggleFollower}>
                <Link to="#" onClick={closeSidebar}><span className="icon"><FaHeartBroken/> </span>Follower Operation</Link>
            </div>
            {followerOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/user/add-follower"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Follower</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/user/view-follower"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Follower</Link>
                    </div>

                </div>
            )}



            </div>

            <div className="logout-container">
                <button onClick={handleLogout} className="btn-logout">
                    <FaSignOutAlt /> Logout
                </button>
            </div>

        </div>

        </>
    )
}
export default UserSidebar;