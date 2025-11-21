import React, { useState } from "react";
import "./DirectorRegister.css";
import { Building } from "lucide-react";
import toast from "react-hot-toast";
function DirectorRegister() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    centerName: "",
    address: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [logoFile, setLogoFile] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileChange = (e) => {
    setLogoFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Parollar bir xil emas");
    } else if (formData.password.length < 6) {
      return toast.error("Parollar kamida 6 belgi bo'lsin");
    }
    console.log("Form data:", formData);
    console.log("Logo file:", logoFile);
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="register-title">
          <Building size={28} /> O'quv Markazini Ro'yxatdan O'tkazish
        </h2>
        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="fullName">F.I.Sh *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                placeholder="To'liq ism, familiya va sharifingiz"
              />
            </div>
            <div className="form-group">
              <label htmlFor="phoneNumber">Telefon raqam *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                required
                placeholder="+998 XX XXX-XX-XX"
                pattern="\+998[0-9]{9}"
              />
              <small className="hint">O'zbekiston raqami (+998XXXXXXXXX)</small>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="centerName">Markaz nomi *</label>
              <input
                type="text"
                id="centerName"
                name="centerName"
                value={formData.centerName}
                onChange={handleInputChange}
                required
                placeholder="O'quv markazingizning nomi"
              />
            </div>
            <div className="form-group">
              <label htmlFor="address">Manzil *</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                placeholder="Markaz manzili"
              />
            </div>
          </div>

          <div className="form-group file-input-group">
            <label htmlFor="logo">Markaz logotipi</label>
            <div className="file-input-container">
              <input
                type="file"
                id="logo"
                name="logo"
                onChange={handleFileChange}
                accept="image/*"
                className="file-input"
              />
              <label htmlFor="logo" className="file-input-label">
                {logoFile ? logoFile.name : "Fayl tanlash"}
              </label>
            </div>
            <small className="hint">
              Ruxsat etilgan formatlar: JPG, PNG, GIF
            </small>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="password">Parol *</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                required
                placeholder="Parol yarating"
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Parolni tasdiqlash *</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required
                placeholder="Parolni qayta kiriting"
              />
            </div>
          </div>

          <div className="terms-group">
            <input
              type="checkbox"
              id="agreeToTerms"
              name="agreeToTerms"
              checked={formData.agreeToTerms}
              onChange={handleInputChange}
              required
            />
            <label htmlFor="agreeToTerms">
              Men{" "}
              <a href="#" className="terms-link">
                maxfiylik siyosati
              </a>{" "}
              va foydalanish shartlariga roziman
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Ro'yxatdan o'tish
          </button>

          <div className="login-link">
            Hisobingiz bormi?{" "}
            <a href="#" className="login-text">
              Kirish
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DirectorRegister;
