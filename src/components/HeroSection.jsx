import React from 'react';

function HeroSection() {
  return (
    <div className="bg-red-600 text-white py-20 px-6 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Save Lives. Support Thalassemia Warriors.
      </h1>
      <p className="text-lg md:text-xl mb-6">
        Join our mission to connect blood donors with those who need them most.
      </p>
      <div className="flex justify-center gap-4">
        <button className="bg-white text-red-600 font-semibold px-6 py-3 rounded hover:bg-gray-100">
          Request Blood
        </button>
        <button className="border border-white font-semibold px-6 py-3 rounded hover:bg-white hover:text-red-600 transition">
          Become a Donor
        </button>
      </div>
    </div>
  );
}

export default HeroSection;
