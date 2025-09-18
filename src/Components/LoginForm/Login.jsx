
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import OtpModal from "../OTP/Otpverify"; // import OTP component

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({ username: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isOtpVisible, setIsOtpVisible] = useState(false);
  const [accessCode, setAccessCode] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!form.username.trim()) {
      newErrors.username = "required";
    }
    if (!form.password.trim()) {
      newErrors.password = "required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    try {
      const res = await axios.post(
        "https://hastin-container.com/staging/app/auth/login",
        {
          userName: form.username,
          password: form.password,
          origin: "AGENT",
          recaptcha: "",
        },
        { headers: { "Content-Type": "application/json" } }
      );

      if (res.status === 200) {
        const { jwt, opaque, accessCode } = res.data.data;

        localStorage.setItem("authToken", jwt);
        localStorage.setItem("opaque", opaque);
        localStorage.setItem("accessCode", accessCode);

        setAccessCode(accessCode);
        setIsOtpVisible(true); // show OTP modal
        toast.success("OTP sent successfully!");
      }
    } catch (error) {
      console.error(error);
      toast.error("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Welcome! Log In</h3>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <div className="mb-3">
            <label className="form-label">UserName</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              className={`form-control ${errors.username ? "is-invalid" : ""}`}
              placeholder=" username"
            />
            {errors.username && (
              <div className="text-danger small">{errors.username}</div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder=" password"
            />
            {errors.password && (
              <div className="text-danger small">{errors.password}</div>
            )}
          </div>

          {/* Show password */}
          <div className="mb-3">
            <label>
              <input
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
              />{" "}
              Show Password
            </label>
          </div>

          {/* Forgot password */}
          <div className="mb-3 text-end">
            <Link to="/forgot" className="text-decoration-none">
              <i className="bi bi-lock"></i> Forgot password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={isLoading}
          >
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>

      {/* OTP Modal */}
      <OtpModal
        isOpen={isOtpVisible}
        onClose={() => setIsOtpVisible(false)}
        accessCode={accessCode}
        onSuccess={() => navigate("/dashboard")} // go next page
      />
    </div>
  );
}

export default Login;
