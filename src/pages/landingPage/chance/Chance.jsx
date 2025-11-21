import React from "react";
import {
  Users,
  BookOpen,
  Calendar,
  CheckCircle,
  DollarSign,
  TrendingUp,
  LifeBuoy,
  Star,
  Home,
  Clipboard,
  CreditCard,
  Shield,
} from "lucide-react";
import "./Chance.css";

function Chance() {
  const chanceData = [
    {
      title: "O‘quvchi boshqaruvi",
      icon: <Users size={28} />,
      color: "#2563eb",
    },
    {
      title: "Kurslar nazorati",
      icon: <BookOpen size={28} />,
      color: "#10b981",
    },
    { title: "Dars jadvali", icon: <Calendar size={28} />, color: "#f59e0b" },
    {
      title: "Baholash tizimi",
      icon: <CheckCircle size={28} />,
      color: "#ef4444",
    },
    {
      title: "Moliyaviy hisob",
      icon: <DollarSign size={28} />,
      color: "#8b5cf6",
    },
    { title: "Statistika", icon: <TrendingUp size={28} />, color: "#f97316" },
    {
      title: "Qo‘llab-quvvatlash",
      icon: <LifeBuoy size={28} />,
      color: "#0ea5e9",
    },
    { title: "Mijoz mamnuniyati", icon: <Star size={28} />, color: "#14b8a6" },
    { title: "O‘quv markazlar", icon: <Home size={28} />, color: "#eab308" },
    {
      title: "Vazifalar nazorati",
      icon: <Clipboard size={28} />,
      color: "#d946ef",
    },
    { title: "To‘lovlar", icon: <CreditCard size={28} />, color: "#f43f5e" },
    { title: "Xavfsizlik", icon: <Shield size={28} />, color: "#8b5cf6" },
  ];

  return (
    <div className="chance-section">
      <h2 className="chance-title">Imkoniyatlar</h2>
      <div className="chance-container">
        {chanceData.map((item, index) => (
          <div
            className="chance-card"
            key={index}
            style={{ borderLeft: `6px solid ${item.color}` }}
          >
            <div className="chance-icon" style={{ color: item.color }}>
              {item.icon}
            </div>
            <h3 className="chance-title-card">{item.title}</h3>
            <p className="chance-desc">
              Bizning tizim orqali {item.title.toLowerCase()}ni boshqaring
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Chance;
