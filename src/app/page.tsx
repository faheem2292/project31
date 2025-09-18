import React from "react";

const HomePage = () => {
  return (
    <main className="min-h-screen bg-gray-100 flex flex-col md:flex-row items-center justify-center p-8 gap-8">
      
      <div className="max-w-md text-center md:text-left">
        <h1 className="text-4xl font-bold mb-4">I am Professional</h1>
        <p className="text-gray-700">
          This is my simple and clean portfolio website.
        </p>
      </div>

     
      <img
        src="aaaa.jpg"
        alt="Movie Poster"
        className="w-72 rounded-lg shadow-lg"
      />
    </main>
  );
};

export default HomePage;
