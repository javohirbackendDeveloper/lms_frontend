import React from "react";
import { FaTelegramPlane, FaInstagram, FaYoutube } from "react-icons/fa";
import "./Security.css";

function Security() {
  return (
    <footer className="security-section">
      <div className="security-container">
        {/* About EduFlow */}
        <div className="footer-column">
          <h3>EduFlow CRM</h3>
          <p>
            EduFlow CRM bilan o‘quv markazingizni samarali boshqaring.
            Talabalar, o‘qituvchilar va direktorlar uchun barcha zarur
            funksiyalar bir joyda.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Linklar</h3>
          <a href="#price">Tariflar</a>
          <a href="#panels">Boshqaruv panellar</a>
          <a href="#chance">Imkoniyatlar</a>
          <a href="#contact">Bog‘lanish</a>
        </div>

        {/* Contact Info */}
        <div className="footer-column">
          <h3>Aloqa</h3>
          <p>Email: info@eduflow.uz</p>
          <p>Telefon: +998 88 926 08 20</p>
          <p>Manzil: Toshkent, O‘zbekiston</p>
        </div>

        {/* Social Media */}
        <div className="footer-column">
          <h3>Ijtimoiy tarmoqlar</h3>
          <div className="social-icons">
            <a href="https://t.me/yourchannel" target="_blank" rel="noreferrer">
              <FaTelegramPlane size={24} />
              Telegram
            </a>
            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noreferrer"
            >
              <FaInstagram size={24} />
              Instagram
            </a>
            <a
              href="https://youtube.com/yourchannel"
              target="_blank"
              rel="noreferrer"
            >
              <FaYoutube size={24} />
              YouTube
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; 2025 EduFlow CRM. Barcha huquqlar himoyalangan.</span>
        <div className="footer-legal">
          <a href="#privacy">Maxfiylik siyosati</a>
          <a href="#terms">Foydalanish shartlari</a>
        </div>
      </div>
    </footer>
  );
}

export default Security;
