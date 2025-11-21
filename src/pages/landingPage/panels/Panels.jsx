import React from "react";
import { User, BookOpen, UserCheck, Shield } from "lucide-react";
import "./Panels.css";

function Panels() {
  const panelsData = [
    {
      title: "Student Panel",
      icon: <User size={28} />,
      desc: "Talabalar uchun qulay boshqaruv",
      items: ["Shaxsiy malumotlar", "Guruhlar", "Baholar"],
      color: "#2563eb",
      link: "/studentLogin",
    },
    {
      title: "Teacher Panel",
      icon: <BookOpen size={28} />,
      desc: "O'qituvchilar uchun qulay baholash",
      items: ["Dars jadvali", "Baholash", "Vazifalar"],
      color: "#10b981",
      link: "/teacherLogin",
    },
    {
      title: "Manager Panel",
      icon: <UserCheck size={28} />,
      desc: "Boshqaruv va nazorat uchun",
      items: ["Studentlar", "Teacherlar", "Hisobotlar"],
      color: "#f59e0b",
      link: "/managerLogin",
    },
    {
      title: "Direktor Panel",
      icon: <Shield size={28} />,
      desc: "Markazning to‘liq nazorati",
      items: ["Statistika", "Moliyaviy hisobot", "Xodimlar"],
      color: "#ef4444",
      link: "/directorLogin",
    },
  ];

  return (
    <div className="panels-section">
      <h2 className="panels-title">Boshqaruv panellar</h2>
      <div className="panels-container">
        {panelsData.map((panel, index) => (
          <div
            key={index}
            className="panel-card"
            style={{ borderTop: `6px solid ${panel.color}` }}
          >
            <div className="panel-icon" style={{ color: panel.color }}>
              {panel.icon}
            </div>
            <h3 className="panel-title">{panel.title}</h3>
            <p className="panel-desc">{panel.desc}</p>
            <ul className="panel-items">
              {panel.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <a
              href={panel.link}
              className="panel-link"
              style={{ background: panel.color }}
            >
              Kirish
              <User size={16} style={{ marginLeft: "6px" }} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Panels;
