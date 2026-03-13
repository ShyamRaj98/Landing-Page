import React from "react";
import { Award } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#e0e3e8] text-gray-300 p-2 text-sm">
      <div className="bg-gray-900 py-8 rounded-2xl">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center ">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Award className="w-5 h-5 text-amber-500" />
            <span className="font-serif text-white">
              Golden Grove by Pressana Infra
            </span>
          </div>
          <div className="flex space-x-6">
            <span>Privacy</span>
            <span>Terms</span>
            <span>© 2025 Pressana Infra</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
