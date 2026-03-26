import React from "react";
import bgImage from "../../../assets/bg-shadow.png";
import battingImage from "../../../assets/banner-main.png";

const Banner = () => {
  return (
    <>
      <div
        className="min-h-[60vh] max-w-8xl mx-auto bg-black flex items-center justify-center rounded-2xl bg-no-repeat bg-cover"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="flex flex-col gap-5 items-center">
          <div>
            <img src={battingImage} alt="" />
          </div>
          <div className="text-center space-y-3">
            <h2 className="text-3xl text-white font-bold">
              Assemble Your Ultimate Dream 11 Cricket Team
            </h2>
            <p className="text-lg text-white opacity-50">Beyond Boundaries Beyond Limits</p>
            <div className="border border-[#E7FE29] p-1 rounded-xl max-w-fit mx-auto">
              <button className="btn btn-soft bg-[#E7FE29] rounded-xl">Claim Free Credit</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Banner;

