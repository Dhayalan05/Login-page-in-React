import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";

function OtpModal({ isOpen, onClose, accessCode, token, onSuccess }) {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);

  // Reset OTP + Timer when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimer(60);
      setOtp(""); // reset OTP field
    }
  }, [isOpen]);

  // Countdown Timer
  useEffect(() => {
    if (timer > 0 && isOpen) {
      const countdown = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(countdown);
    }
  }, [timer, isOpen]);

 

  
  const handleVerify = async () => {
    if (!otp.trim()) {
      toast.error("Please enter OTP");
      return;
    }

    setIsLoading(true);
    try {
      const res = await axios.post(
        "https://hastin-container.com/staging/app/auth/access-code/validate",
        { accessCode,otp },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // 👈 backend requires token
          },
        }
      );

      if (res.status === 200) {
        toast.success("OTP verified successfully!");
        onSuccess(); // navigate → next page
      }
    } catch (err) {
    //   console.error(err);
      toast.error("Invalid or expired OTP");
    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Resend OTP API
  const handleResend = async () => {
    setIsResending(true);
    try {
      const res = await axios.post(
        "https://hastin-container.com/staging/app/auth/access-code/resend",
        { accessCode },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // 👈 resend also needs token
          },
        }
      );

      if (res.status === 200) {
        toast.success("OTP resent successfully!");
        setTimer(60); // reset timer
        setOtp(""); // clear OTP field
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to resend OTP");
    } finally {
      setIsResending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal d-flex align-items-center justify-content-center"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
    >
      <div className="modal-dialog">
        <div className="modal-content p-4">
          <div className="modal-header">
            <h5 className="fw-bold">OTP Verification</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body text-center">
            <p>Please enter the OTP sent to your registered number.</p>

            {/* OTP Input */}
            <input
              type="text"
              className="form-control mb-3 text-center"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
            />

            {/* Timer */}
            <div className="text-muted mb-3">
              ⏳ {Math.floor(timer / 60)}:{String(timer % 60).padStart(2, "0")}
            </div>

            {/* Buttons */}
            <div className="d-flex gap-2">
              <button
                className="btn btn-primary w-50"
                onClick={handleVerify}
                disabled={isLoading || timer === 0}
              >
                {isLoading ? "Verifying..." : "Submit"}
              </button>

              <button className="btn btn-danger w-50" onClick={onClose}>
                Cancel
              </button>
            </div>

            {/* Resend OTP */}
            <button
              className="btn btn-link mt-3"
              onClick={handleResend}
              disabled={isResending || timer > 0}
            >
              {isResending ? "Resending..." : "Resend OTP"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OtpModal;
