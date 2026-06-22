import React from 'react';

function Footer() {
  return (
    <footer className="bg-[#1a4d2e] text-white py-12 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Simple Logo */}
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">🌱</span>
          <span className="font-bold text-xl tracking-tight">SoilFarming</span>
        </div>

        {/* Copyright */}
        <p className="text-xs text-green-100/40 border-t border-white/10 pt-8 w-full text-center">
          &copy; {new Date().getFullYear()} Ujjawal Yadav. All rights reserved.
        </p>
        
      </div>
    </footer>
  );
}

export default Footer;