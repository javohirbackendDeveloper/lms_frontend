// Landing.jsx
import React, { useRef } from "react";
import Header from "../header/Header";
import Info from "../../pages/landingPage/info/Info";
import Statistic from "../../pages/landingPage/statistic/Statistic";
import Price from "../../pages/landingPage/price/Price";
import Chance from "../../pages/landingPage/chance/Chance";
import Contact from "../../pages/landingPage/contact/Contact";
import Panels from "../../pages/landingPage/panels/Panels";
import Security from "../../pages/landingPage/security/Security";

const Landing = () => {
  const infoRef = useRef(null);
  const panelsRef = useRef(null);
  const statsRef = useRef(null);
  const priceRef = useRef(null);
  const chanceRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <Header
        onNavClick={(section) => {
          switch (section) {
            case "info":
              scrollToSection(infoRef);
              break;
            case "panels":
              scrollToSection(panelsRef);
              break;
            case "stats":
              scrollToSection(statsRef);
              break;
            case "price":
              scrollToSection(priceRef);
              break;
            case "chance":
              scrollToSection(chanceRef);
              break;
            case "contact":
              scrollToSection(contactRef);
              break;
            default:
              break;
          }
        }}
      />

      <section ref={infoRef} style={{ height: "100vh", padding: "50px" }}>
        <Info />
      </section>

      <section ref={panelsRef} style={{ height: "100vh", padding: "10px" }}>
        <Panels />
      </section>
      <section ref={statsRef} style={{ height: "100vh", padding: "50px" }}>
        <Statistic />
      </section>

      <section ref={priceRef} style={{ height: "100vh", padding: "50px" }}>
        <Price />
      </section>

      <section
        ref={chanceRef}
        style={{ height: "100vh", padding: "50px", marginBottom: "300px" }}
      >
        <Chance />
      </section>

      <section ref={contactRef} style={{ height: "50vh", padding: "20px" }}>
        <Contact />
      </section>
      <section ref={contactRef}>
        <Security />
      </section>
    </div>
  );
};

export default Landing;
