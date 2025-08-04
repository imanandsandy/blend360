import React from "react";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <main className="flex items-center justify-center h-[calc(100vh-80px)] bg-gray-50 px-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-700 mb-4">
            Welcome to EBloodConnect
          </h1>
          <p className="text-lg text-gray-600 max-w-md mx-auto">
            A smarter way to connect donors and patients in need. Your one step
            can save a life.
          </p>
        </div>
      </main>
    </>
  );
};

export default App;
