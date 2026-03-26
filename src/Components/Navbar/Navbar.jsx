import React from "react";
import dollarImg from "../../assets/dollar_1.png";
import logoPng from "../../assets/logo.png";

const Navbar = ({ coin }) => {
  return (
    <div className="navbar bg-base-100 shadow-sm container mx-auto">
      <div className="flex-1">
        <img src={logoPng} alt="" />
      </div>

      <div className="flex gap-7 mr-7">
        <a href="#">Home</a>
        <a href="#">Fixture</a>
        <a href="#">Teams</a>
        <a href="#">Schedules</a>
      </div>

      <div className="flex-none border border-[#E7FE29] p-2 rounded-xl">
        <button className="flex justify-between items-center gap-2 font-bold text-xl">
          {coin} Coins
          <img src={dollarImg} alt="" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
