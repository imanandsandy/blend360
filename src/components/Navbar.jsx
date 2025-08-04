import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between items-center shadow-md">
      <div className="flex items-center gap-2">
        <img
  src="/logo.png"
  alt="Logo"
  className="h-8 w-8 md:h-10 md:w-10 object-contain rounded-full"
/>

        <span className="text-xl font-semibold tracking-wide">EBloodConnect</span>
      </div>
      <div className="space-x-6 hidden md:flex">
        <a href="#" className="hover:text-gray-200">Home</a>
        <a href="#" className="hover:text-gray-200">About</a>
        <a href="#" className="hover:text-gray-200">Donate</a>
        <a href="#" className="hover:text-gray-200">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
