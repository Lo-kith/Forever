import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 text-sm">
        {/* Logo + About */}
        <div>
          <img src={assets.logo} alt="Logo" className="mb-5 w-32" />
          <p className="w-full md:w-2/3 text-gray-600">
            Your one-stop destination for timeless classics and trending styles. 
            We believe in quality, comfort, and making every day a little more stylish.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>Home</li>
            <li>About</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* Get in Touch */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+91-884-545-7974</li>
            <li>forever@gmail.com</li>
          </ul>
        </div>
      </div>

      {/* Horizontal rule */}
      <hr className="border-gray-300" />

      {/* Bottom bar */}
      <div className="py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Forever. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
