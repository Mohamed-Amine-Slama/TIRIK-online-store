import React from "react";
import Banner from "../../components/Banner/Banner";
import Portfolio from "../../components/home/Portfolio/Portfolio";
import Sale from "../../components/home/Sale/Sale";
import Maps from "../../components/home/Maps/Maps";

const Home = () => {
  return (
    <div className="w-full mx-auto">
      <Banner />
      <div className="max-w-container mx-auto px-4">
        <Sale />
        <Portfolio />
        <Maps />
      </div>
    </div>
  );
};

export default Home;
