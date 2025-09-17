import React, { useState } from "react";
import { Link } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!form.username) {
      newErrors.username = "Username is required";
    }
    if (!form.password) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Welcome! Log In</h3>

        <form onSubmit={handleSubmit}>
        
          <div className="mb-3">
            <label className="form-label">UserName</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className={`form-control ${errors.username ? "is-invalid" : ""}`}
              placeholder="Enter username"/>
            {errors.username && (
              <div className="text-danger small">{errors.username}</div>
            )}
          </div>

       
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter password"/>
            {errors.password && (
              <div className="text-danger small">{errors.password}</div>
            )}
          </div>

       
          <div className="mb-3 text-end">
            <Link to="/forgot" className="text-decoration-none">
              <i className="bi bi-lock"></i> Forgot password?
            </Link>
          </div>

       
          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;



