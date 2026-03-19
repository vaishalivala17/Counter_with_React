import { useState, useEffect } from 'react';
import './OTPCountdown.css';

const OTPCountdown = () => {
  const [countdown, setCountdown] = useState(30);
  const [isResendEnabled, setIsResendEnabled] = useState(false);

  useEffect(() => {
    // Start countdown when component mounts
    if (countdown > 0) {
      const timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);

      // Cleanup timer on unmount
      return () => clearInterval(timer);
    } else {
      // Enable resend button when countdown reaches 0
      setIsResendEnabled(true);
    }
  }, [countdown]);

  const handleResendOTP = () => {
    // Reset countdown and disable resend
    console.log('OTP Resent!');
    setCountdown(30);
    setIsResendEnabled(false);
    // OTP resend call
  };

  return (
    <div className="otp-container">
      <div className="otp-card">
        <h2 className="otp-title">OTP Verification</h2>
        <p className="otp-subtitle">
          Enter the 4-digit code sent to your phone
        </p>
        
        <div className="otp-input-group">
          <input type="text" maxLength={1} className="otp-input" id='form-input-1'/>
          <input type="text" maxLength={1} className="otp-input" id='form-input-2'/>
          <input type="text" maxLength={1} className="otp-input" id='form-input-3'/>
          <input type="text" maxLength={1} className="otp-input" id='form-input-4'/>
        </div>

        <button className="verify-btn">Verify OTP</button>

        <div className="resend-section">
          {!isResendEnabled ? (
            <p className="countdown-text">
              Resend OTP in <span className="countdown-number">{countdown}</span> seconds
            </p>
          ) : (
            <button 
              className="resend-btn" 
              onClick={handleResendOTP}
            >
              Resend OTP
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OTPCountdown;
