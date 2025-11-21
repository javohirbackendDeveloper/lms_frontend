import React, { useState } from "react";
import { Eye, EyeOff, Shield, Lock } from "lucide-react";
import "./StudentLogin.css";

function StudentLogin() {
  const [formData, setFormData] = useState({
    login: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log("Login data:", formData);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="student-login-container">
      <div className="student-login-card">
        <div
          className="login-image-section"
          style={{
            background: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
          }}
        >
          <div className="image-placeholder">
            <div className="student-icon">
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                  stroke="#6a11cb"
                  strokeWidth="2"
                />
                <path
                  d="M20 22C20 19.2386 16.4183 17 12 17C7.58172 17 4 19.2386 4 22"
                  stroke="#6a11cb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Student Platform</h3>
            <p>O'quvchilar uchun maxsus platformaga xush kelibsiz</p>
          </div>
        </div>

        <div className="login-form-section">
          <div className="login-header">
            <div className="security-icons">
              <Shield
                size={24}
                className="security-icon"
                style={{ color: "#6a11cb" }}
              />
              <Lock
                size={20}
                className="security-icon"
                style={{ color: "#6a11cb" }}
              />
            </div>
            <h2>Student paneliga kirish</h2>
            <p>Hisobingizga kirish uchun ma'lumotlaringizni kiriting</p>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="login">Login</label>
              <input
                type="text"
                id="login"
                name="login"
                value={formData.login}
                onChange={handleInputChange}
                required
                placeholder="behruz12"
              />
            </div>

            <div className="form-group password-group">
              <label htmlFor="password">Parol</label>
              <div className="password-input-container">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="Parolingizni kiriting"
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={togglePasswordVisibility}
                  style={{ color: "#6a11cb" }}
                >
                  {!showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button type="submit" className="login-btn">
              Kirish
            </button>
          </form>

          <div className="privacy-notice" style={{ color: "#6a11cb" }}>
            <p>
              Siz kirish orqali <a href="#">maxfiylik siyosati</a>ga rozilik
              bildirasiz
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentLogin;
