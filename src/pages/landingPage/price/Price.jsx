import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import "./Price.css";

function Price() {
  const priceData = [
    {
      name: "Basic",
      subtitle: "Kichik o‘quv markazlar uchun",
      price: "99,000",
      features: [
        "200 gacha o‘quvchi",
        "15 tagacha o‘qituvchi",
        "To‘lovlar nazorati",
        "Dars jadvali",
        "Davomat nazorati",
      ],
      color: "#2563eb",
    },
    {
      name: "Standard",
      subtitle: "O‘rta o‘quv markazlar uchun",
      price: "299,000",
      features: [
        "500 gacha o‘quvchi",
        "30 tagacha o‘qituvchi",
        "To‘lovlar nazorati",
        "Dars jadvali",
        "Davomat nazorati",
        "SMS xabarnomalar",
        "Hisobotlar",
        "Online imtihonlar",
      ],
      color: "#10b981",
    },
    {
      name: "Premium",
      subtitle: "Katta o‘quv markazlar uchun",
      price: "599,000",
      features: [
        "1000 gacha o‘quvchi",
        "50 tagacha o‘qituvchi",
        "To‘lovlar nazorati",
        "Dars jadvali",
        "Davomat nazorati",
        "SMS xabarnomalar",
        "Hisobotlar",
        "Online imtihonlar",
        "Maxsus funksiyalar",
        "24/7 qo‘llab-quvvatlash",
      ],
      color: "#f59e0b",
    },
  ];

  return (
    <div className="price-section">
      <h2 className="price-title">Tariflar</h2>

      <div className="price-container">
        {priceData.map((plan, index) => (
          <div
            className="price-card"
            key={index}
            style={{ borderTop: `6px solid ${plan.color}` }}
          >
            <h3 className="price-name">{plan.name}</h3>
            <p className="price-subtitle">{plan.subtitle}</p>
            <p className="price-amount">{plan.price} / oyiga</p>

            <ul className="price-features">
              {plan.features.map((feature, i) => (
                <li key={i} className="feature-item">
                  <FaCheckCircle className="check-icon" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Price;
