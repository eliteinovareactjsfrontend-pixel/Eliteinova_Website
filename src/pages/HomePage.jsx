import React from "react";
import Banner from "../components/home/Banner";
import DigitalSolutions from "../components/home/DigitalSolutions";

const HomePage = () => {
  return (
    <div className="hp-root text-white">
      {/* ===================== HERO BANNER ===================== */}
      <Banner />
      {/* ===================== CATEGORIES ===================== */}
      <DigitalSolutions />
    </div>
  );
};

export default HomePage;