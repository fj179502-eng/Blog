import React,{useState, useContext} from "react";
import "../style/style.css";
import {Link, useNavigate} from "react-router-dom";
import logo from "../c4.png";
import {FaPodcast, FaRegCircle, FaTachometerAlt,FaComment,FaCandyCane, FaAccusoft, FaSignOutAlt} from 'react-icons/fa';
import { AuthContext } from "../../auth/AuthContext";
const AdminSidebar=({sidebarOpen,setSidebarOpen})=>{
    const navigate = useNavigate();
    const { logout } = useContext(AuthContext);

    const closeSidebar=async()=>{
        setSidebarOpen && setSidebarOpen(false);
    }

    const handleLogout = () => {
        logout();
        navigate("/admin/login");
    };

    const [postOpen,setPostOpen]=useState("");
    const[categoryOpen,setCategoryOpen]=useState("");
    const[postCategoryOpen,setPostCategoryOpen]=useState("")
    const togglePost=()=>{
        setPostOpen(!postOpen);
        setCategoryOpen(false);
        setPostCategoryOpen(false);
    }

       const toggleCategory=()=>{
        setCategoryOpen(!categoryOpen);
        setPostOpen(false);
        setPostCategoryOpen(false);
    }

       const togglePostCategory=()=>{
        setPostCategoryOpen(!postCategoryOpen);
        setPostOpen(false);
        setCategoryOpen(false);
    }

    return(
        <>
        {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

        <div className={`sidebar ${sidebarOpen ? "open" : "close"}`}>

            <div className="logo-section">
                <img src={logo} alt="image Logo" className="logo" />
                <h3>Admin</h3>
            </div>

            <div className="sidebar-menu">
                <div className="menu-item">
                    <Link to="/admin/admindashboard" onClick={closeSidebar}><span className="icon"><FaTachometerAlt/> </span> Admin Dashboard</Link>
                </div>
            

            <div className="menu-item dropdown-toggle" onClick={togglePost}>
                <Link to="#" onClick={sidebarOpen}><span className="icon"> <FaPodcast/> </span>Post Operation</Link>
            </div>
            {postOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/admin/add-post"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Post</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/admin/view-post"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Post</Link>
                    </div>
                </div>
            )}

          
             <div className="menu-item">
                    <Link to="/admin/view-admin-comment" onClick={closeSidebar}><span className="icon"><FaComment/> </span> View Comment</Link>
                </div>

                  <div className="menu-item dropdown-toggle" onClick={toggleCategory}>
                <Link to="#" onClick={sidebarOpen}><span className="icon"> <FaCandyCane/> </span>Category Operation</Link>
            </div>
            {categoryOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/admin/add-category"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Category</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/admin/view-category"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Category</Link>
                    </div>
                </div>
            )}


             <div className="menu-item dropdown-toggle" onClick={togglePostCategory}>
                <Link to="#" onClick={sidebarOpen}><span className="icon"><FaAccusoft/></span>PostCategoryOperation</Link>
            </div>
            {postCategoryOpen && (
                <div className="dropdown-context open">
                    <div className="dropdown-item">
                        <Link to="/admin/add-post-category"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> Add Post Category</Link>
                    </div>

                     <div className="dropdown-item">
                        <Link to="/admin/view-post-category"  onClick={closeSidebar}> <span className="icon"><FaRegCircle/></span> View Post Category</Link>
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
export default AdminSidebar;