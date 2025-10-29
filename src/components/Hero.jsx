
import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6">
          Hi, I'm <span className="text-primary">Rusho</span>
        </h1>
        <h2 className="text-2xl md:text-3xl text-gray-600 mb-8">
          Full-Stack Web Developer
        </h2>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-12">
          I create beautiful, functional web applications using modern technologies like React, Node.js, and MongoDB.
        </p>
        <div className="space-x-4">
          <a href="#projects" className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
            View My Work
          </a>
          <a href="#contact" className="border border-primary text-primary px-8 py-3 rounded-lg hover:bg-blue-50 transition">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;