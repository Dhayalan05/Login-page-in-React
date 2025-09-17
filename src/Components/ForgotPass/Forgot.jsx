import React from "react";
import { Link } from "react-router-dom";


function Forgot() {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-4">Forgot Password</h3>

        <form>
          <div className="mb-3">
            <label className="form-label">Enter your Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="email"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            submit
          </button>
        </form>

        <div className="mt-3 text-center">  
        <Link   to= "/" className="text-decoration-none">
          Back to Login
        </Link>
        </div>
      </div>
    </div>
  );
}

export default Forgot;
