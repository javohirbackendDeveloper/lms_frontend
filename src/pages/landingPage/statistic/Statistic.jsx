import React from "react";
import {
  Users,
  Home,
  TrendingUp,
  LifeBuoy,
  BookOpen,
  CheckCircle,
  Calendar,
  DollarSign,
  Star,
} from "lucide-react";
import "./Statistic.css";

function Statistic() {
  const statsData = [
    {
      title: "O‘quvchilar",
      icon: <Users size={28} />,
      number: "1,250",
      color: "#2563eb",
    },
    {
      title: "O‘quv markazlar",
      icon: <Home size={28} />,
      number: "50+",
      color: "#10b981",
    },
    {
      title: "O‘sish",
      icon: <TrendingUp size={28} />,
      number: "75%",
      color: "#f59e0b",
    },
    {
      title: "Qo'llab-quvvatlash",
      icon: <LifeBuoy size={28} />,
      number: "24/7",
      color: "#ef4444",
    },
    {
      title: "Kurslar",
      icon: <BookOpen size={28} />,
      number: "100+",
      color: "#8b5cf6",
    },
    {
      title: "Ma'lumotlar xavfsizligi",
      icon: <CheckCircle size={28} />,
      number: "100%",
      color: "#f97316",
    },
    {
      title: "Viloyat bo'ylab xizmat",
      icon: <Calendar size={28} />,
      number: "12",
      color: "#0ea5e9",
    },
    {
      title: "Moliyaviy ko‘rsatkich",
      icon: <DollarSign size={28} />,
      number: "$12k",
      color: "#14b8a6",
    },
    {
      title: "Mijoz mamnuniyati",
      icon: <Star size={28} />,
      number: "88%",
      color: "#eab308",
    },
  ];

  return (
    <div className="statistic-section">
      <h2 className="statistic-title">Bizning tizim raqamlarda</h2>
      <div className="statistic-container">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="stat-card"
            style={{
              borderTop: `4px solid ${stat.color}`,
              borderRight: `4px solid ${stat.color}`,
              borderBottom: `4px solid ${stat.color}`,
              borderLeft: `4px solid ${stat.color}`,
              background: `linear-gradient(145deg, ${stat.color}15, ${stat.color}05)`,
            }}
          >
            <div className="stat-icon" style={{ color: stat.color }}>
              {stat.icon}
            </div>
            <h3 className="stat-number">{stat.number}</h3>
            <p className="stat-title">{stat.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Statistic;
