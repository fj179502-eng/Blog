import React, { useState, useContext } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from "../../auth/AuthContext";
import "../style/style.css"
const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const { login } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = { email: email, password: password };

            const result = await fetch(`http://localhost:4000/api/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            })
            const data = await result.json();
            if (result.ok) {
                localStorage.setItem("token", data.token);
                const userData = {
                    user_id: data.user?.user_id || "",
                    name: data.user?.name || "",
                    email: data.user?.email || "",
                    role: data.user?.role || "",
                };
                login(userData);
                if (data.user?.role === "admin") {
                    navigate("/admin/admindashboard")
                }
                else if (data.user?.role === "user") {
                    navigate("/user/userdashboard");
                }
                else {
                    navigate("/");
                }
            }
            else {
                setError(typeof data === "string" ? data : data.message || "Login Failed please try again");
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

    return (
        <section className="hero">
            <div className="container">
                <div className="home">
                    <h3 className="title">Welome To Login System</h3>

                    <form onSubmit={onSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="email">Email *</label>
                            <input type="email" name="email" required placeholder="Enter..." value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password *</label>
                            <input type="password" name="password" required placeholder="Enter..." value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>

                        <button type="submit" className="btn1">Login</button><br />
                        <p className="title1">Do not have Account ? <Link to="/admin/registration">Registration</Link> </p>

                        <p><br /></p>
                        {error && <div className="alert alert-danger">⚠️ {error}</div>}

                    </form>

                </div>
            </div>
        </section>
    )
}
export default Login;