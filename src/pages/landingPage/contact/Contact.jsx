import React from "react";
import {
  FaTelegramPlane,
  FaInstagram,
  FaYoutube,
  FaPhone,
} from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const contacts = [
    {
      name: "Telegram",
      icon: <FaTelegramPlane size={28} />,
      link: "https://t.me/yourchannel",
      color: "#0088cc",
    },
    {
      name: "YouTube",
      icon: <FaYoutube size={28} />,
      link: "https://youtube.com/yourchannel",
      color: "#ff0000",
    },
    {
      name: "Instagram",
      icon: <FaInstagram size={28} />,
      link: "https://instagram.com/yourprofile",
      color: "#e1306c",
    },
    {
      name: "+998 88 926 08 20",
      icon: <FaPhone size={28} />,
      link: "tel:+998901234567",
      color: "#10b981",
    },
  ];

  return (
    <div className="contact-section">
      <h2 className="contact-title">Bog‘lanish</h2>
      <div className="contact-container">
        {contacts.map((item, index) => (
          <a
            href={item.link}
            target="_blank"
            rel="noreferrer"
            key={index}
            className="contact-card"
            style={{ borderColor: item.color }}
          >
            <div className="contact-icon" style={{ color: item.color }}>
              {item.icon}
            </div>
            <span className="contact-name">{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export default Contact;
