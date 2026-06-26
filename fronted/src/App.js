import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import AuthProvider from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

// admin
import AdminSidebar from "./pages/admin/adminSidebar";
import AdminDashboard from "./pages/admin/admindashboard";
import Login from "./pages/admin/login";
import Registration from "./pages/admin/registration";
import AddPost from "./pages/admin/add-post";
import ViewPost from "./pages/admin/view-post";
import UpdatePost from "./pages/admin/update-post";
import ViewAdminComment from "./pages/admin/view-admin-comment";
import UpdateComment from "./pages/admin/update-comment";
import AddCategory from "./pages/admin/add-category";
import ViewCategory from "./pages/admin/view-category";
import UpdateCategory from "./pages/admin/update-category";
import AddPostCategory from "./pages/admin/add-post-category";
import ViewPostCategory from "./pages/admin/view-post-category";
import UpdatePostCategory from "./pages/admin/update-post-category";

// user
import UserDashboard from "./pages/user/userdashboard";
import UserSidebar from "./pages/user/userSidebar";
import AddComment from "./pages/user/add-comment";
import ViewComment from "./pages/user/view-comment";
import AddLike from "./pages/user/add-like";
import ViewLike from "./pages/user/view-like";
import UpdateLike from "./pages/user/update-like";
import AddProfile from "./pages/user/add-profile";
import ViewProfile from "./pages/user/view-profile";
import UpdateProfile from "./pages/user/update-profile";
import AddSavePost from "./pages/user/add-save-post";
import ViewSavePost from "./pages/user/view-save-post";
import UpdateSavePost from "./pages/user/update-save-post";
import AddNotification from "./pages/user/add-notification";
import ViewNotification from "./pages/user/view-notification";
import UpdateNotification from "./pages/user/update-notification";
import AddFollower from "./pages/user/add-follower";
import ViewFollower from "./pages/user/view-follower";
import UpdateFollower from "./pages/user/update-follower";


function AppContent() {
   const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const location=useLocation();
   const hideSidebarPath = ["/", "/admin/login", "/admin/registration"];
   const isShouldHideSidebar = hideSidebarPath.includes(location.pathname.toLocaleLowerCase());

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isUserRoute = location.pathname.startsWith("/user")


  return (
    
    <AuthProvider>
      {!isShouldHideSidebar && isAdminRoute && (<AdminSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />)}
      {!isShouldHideSidebar && isUserRoute && (<UserSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />)}
      <Routes>

        {/* admoin */}

        <Route path="/" element={<Login />} />
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/registration" element={<Registration />} />
        <Route path="/admin/admindashboard" element={<ProtectedRoute> <AdminDashboard/></ProtectedRoute>} />
        <Route path="/admin/add-post" element={<ProtectedRoute> <AddPost/></ProtectedRoute>} />
        <Route path="/admin/view-post" element={<ProtectedRoute> <ViewPost/></ProtectedRoute>} />
        <Route path="/admin/update-post/:id" element={<ProtectedRoute> <UpdatePost/></ProtectedRoute>} />
        <Route path="/admin/view-admin-comment" element={<ProtectedRoute> <ViewAdminComment/></ProtectedRoute>} />
        <Route path="/admin/update-comment/:id" element={<ProtectedRoute> <UpdateComment/></ProtectedRoute>} />
        <Route path="/admin/add-category" element={<ProtectedRoute> <AddCategory/></ProtectedRoute>} />
        <Route path="/admin/view-category" element={<ProtectedRoute> <ViewCategory/></ProtectedRoute>} />
        <Route path="/admin/update-category/:id" element={<ProtectedRoute> <UpdateCategory/></ProtectedRoute>}/>
        <Route path="/admin/add-post-category" element={<ProtectedRoute> <AddPostCategory/></ProtectedRoute>} />
        <Route path="/admin/view-post-category" element={<ProtectedRoute> <ViewPostCategory/></ProtectedRoute>} />
        <Route path="/admin/update-post-category/:id" element={<ProtectedRoute> <UpdatePostCategory/></ProtectedRoute>} />

        {/* user */}
        <Route path="/user/userdashboard" element={<ProtectedRoute> <UserDashboard/></ProtectedRoute>}/>
        <Route path="/user/add-comment" element={<ProtectedRoute> <AddComment/></ProtectedRoute>} />
        <Route path="/user/view-comment" element={<ProtectedRoute> <ViewComment/></ProtectedRoute>} />
        <Route path="/user/add-like" element={<ProtectedRoute> <AddLike/></ProtectedRoute>} />
        <Route path="/user/view-like" element={<ProtectedRoute> <ViewLike/></ProtectedRoute>} />
        <Route path="/user/update-like/:id" element={<ProtectedRoute> <UpdateLike/></ProtectedRoute>} />
         <Route path="/user/add-profile" element={<ProtectedRoute> <AddProfile/></ProtectedRoute>} />
        <Route path="/user/view-profile" element={<ProtectedRoute> <ViewProfile/></ProtectedRoute>} />
        <Route path="/user/update-profile/:id" element={<ProtectedRoute> <UpdateProfile/></ProtectedRoute>} />
        <Route path="/user/add-save-post" element={<ProtectedRoute> <AddSavePost/></ProtectedRoute>} />
        <Route path="/user/view-save-post" element={<ProtectedRoute> <ViewSavePost/></ProtectedRoute>} />
        <Route path="/user/update-save-post/:id" element={<ProtectedRoute> <UpdateSavePost/></ProtectedRoute>} />
        <Route path="/user/add-notification" element={<ProtectedRoute> <AddNotification/></ProtectedRoute>} />
        <Route path="/user/view-notification" element={<ProtectedRoute> <ViewNotification/></ProtectedRoute>} />
        <Route path="/user/update-notification/:id" element={<ProtectedRoute> <UpdateNotification/></ProtectedRoute>} />
         <Route path="/user/add-follower" element={<ProtectedRoute> <AddFollower/></ProtectedRoute>} />
        <Route path="/user/view-follower" element={<ProtectedRoute> <ViewFollower/></ProtectedRoute>} />
        <Route path="/user/update-follower/:id" element={<ProtectedRoute> <UpdateFollower/></ProtectedRoute>} />
       

      </Routes>
    </AuthProvider>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}
export default App;

