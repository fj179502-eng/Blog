import React, { useState, useContext } from "react";
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from "../../auth/AuthContext";
const Registration = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("");
    const { login } = useContext(AuthContext);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    const onSubmitForm = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            const body = { name: name, email: email, password: password, role: role };

            const result = await fetch(`http://localhost:4000/api/register`, {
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
                alert("your Registration is Successfully");
                navigate("/admin/login");
            }
            else {
                setError(typeof data === "string" ? data : data.message || "Registration Failed please try again");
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
                    <h3 className="title">Welome To Registration System</h3>

                    <form onSubmit={onSubmitForm}>
                        <div className="form-group">
                            <label htmlFor="name">Name *</label>
                            <input type="text" name="name" required placeholder="Enter..." value={name} onChange={(e) => setName(e.target.value)} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email *</label>
                            <input type="email" name="email" required placeholder="Enter..." value={email} onChange={(e) => setEmail(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="role">Role *</label>
                            <select name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
                                <option value="">Select Role</option>
                                <option value="admin">Admin</option>
                                <option value="user">User</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password *</label>
                            <input type="password" name="password" required placeholder="Enter..." value={password} onChange={(e) => setPassword(e.target.value)} />
                        </div>

                        <button type="submit" className="btn1">Register</button><br />
                        <p className="title1">have you already Account please Login ? <Link to="/admin/login">Login</Link> </p>

                        <p><br /></p>
                        {error && <div className="alert alert-danger">⚠️ {error}</div>}

                    </form>

                </div>
            </div>
        </section>
    )
}
export default Registration;