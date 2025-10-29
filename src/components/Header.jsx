
import React from 'react';

const Header = () => {
  return (
    <header className="fixed top-0 w-full bg-white shadow-lg z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">
            Rusho
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="hover:text-primary transition">Home</a>
            <a href="#about" className="hover:text-primary transition">About</a>
            <a href="#projects" className="hover:text-primary transition">Projects</a>
            <a href="#skills" className="hover:text-primary transition">Skills</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;