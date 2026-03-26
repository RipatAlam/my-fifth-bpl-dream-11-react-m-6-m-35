import React from "react";
import footerLogo from "../../assets/logo-footer.png";

const FooterSection = () => {
  return (
    <div className="relative mt-32">
      {/* 🔥 Floating Newsletter Card */}
      <div className="absolute left-1/2 -top-24 transform -translate-x-1/2 w-full px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl p-8 text-center relative overflow-hidden">
          {/* gradient effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200 via-white to-orange-200 opacity-70"></div>

          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">
              Subscribe to our Newsletter
            </h2>
            <p className="text-gray-500 mb-6">
              Get the latest updates and news right in your inbox!
            </p>

            <div className="flex flex-col md:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-2 rounded-lg border w-full md:w-80"
              />
              <button className="px-5 py-2 rounded-lg bg-gradient-to-r from-pink-400 to-yellow-400 text-black font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 🔥 Footer */}
      <div className="bg-[#020617] text-white pt-40 pb-10 px-6">
        <div className="max-w-6xl mx-auto">
          {/* logo */}
          <div className="mb-10">
            <img className="mx-auto" src={footerLogo} alt="" />
          </div>

          {/* grid */}
          <div className="grid md:grid-cols-3 gap-8 text-sm">
            {/* About */}
            <div>
              <h3 className="font-semibold mb-3">About Us</h3>
              <p className="text-gray-400">
                We are a passionate team <br /> dedicated to providing the best{" "}
                <br />
                services to our customers.
              </p>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold mb-3">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Home</li>
                <li>Services</li>
                <li>About</li>
                <li>Contact</li>
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="font-semibold mb-3">Subscribe</h3>
              <p className="text-gray-400 mb-3">
                Subscribe to our newsletter for the latest updates.
              </p>

              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="px-3 py-2 rounded-l-lg w-full bg-white text-black"
                />
                <button className="px-4 py-2 rounded-r-lg bg-gradient-to-r from-pink-400 to-yellow-400 text-black font-semibold">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* bottom */}
          <div className="text-center text-gray-500 mt-10 text-xs">
            <hr className="mb-5 opacity-20" />
            ©2024 Your Company All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
