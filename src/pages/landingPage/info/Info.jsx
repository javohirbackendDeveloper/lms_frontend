import React from "react";
import { Play, Rocket, BarChart2, Smile } from "lucide-react"; // iconlar
import "./Info.css";

function Info() {
  return (
    <div className="info-section">
      <div className="info-container">
        {/* Chap tomoni */}
        <div className="info-left">
          <h2>EduFlow CRM</h2>
          <p>
            EduFlow CRM yordamida o‘quv markazingizni samarali boshqaring.
            Talabalar, o‘qituvchilar va direktorlar uchun barcha zarur
            funksiyalar bir joyda: darslar, to‘lovlar, statistika va vazifalar.
          </p>

          <div className="left-links">
            <a href="register" className="start-btn">
              <Rocket size={20} style={{ marginRight: "8px" }} />
              Boshlash
            </a>
            <a href="#demo" className="demo-btn">
              <Play size={20} style={{ marginRight: "8px" }} />
              Demo ko‘rish
            </a>
          </div>
        </div>

        {/* O‘ng tomoni */}
        <div className="info-right">
          <div className="main-card">
            <h3>
              <BarChart2 size={28} style={{ marginRight: "10px" }} />
              To‘liq nazorat va qulay boshqaruv
            </h3>
            <p>
              EduFlow bilan barcha jarayonlarni avtomatlashtiring: o‘quvchi
              kuzatuvi, vazifalarni tekshirish va to‘lovlarni boshqarish.
            </p>
            <a href="register" className="register-btn">
              Ro‘yxatdan o‘tish
            </a>
          </div>

          {/* 3 ta kichik card */}
          <div className="small-cards">
            <div className="card">
              <h4>
                <Rocket size={20} style={{ marginRight: "8px" }} />
                Samaradorlik
              </h4>
              <p>Jarayonlarni tezlashtirish va vaqtni tejash</p>
            </div>
            <div className="card">
              <h4>
                <BarChart2 size={20} style={{ marginRight: "8px" }} />
                Statistika
              </h4>
              <p>Har doim o‘quvchilar va kurslar holati nazoratida</p>
            </div>
            <div className="card">
              <h4>
                <Smile size={20} style={{ marginRight: "8px" }} />
                Qulaylik
              </h4>
              <p>Foydalanuvchi uchun sodda va tushunarli interfeys</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Info;
