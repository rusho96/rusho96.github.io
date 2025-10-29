
import React, { useState } from 'react';
import { FaHeart, FaGithub, FaLinkedin, FaFacebook, FaEnvelope, FaCopy } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const handleEmailClick = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText('rashedmrt222@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section  */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Rusho</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Web Developer passionate about full-stack development and backend systems. 
              Currently expanding expertise in system architecture and scalable solutions.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/rusho96" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded transition transform hover:scale-105"
                title="GitHub"
              >
                <FaGithub className="text-xl" />
              </a>
              {/* LinkedIn commented out as you don't have one yet */}
              {/* <a 
                href="https://linkedin.com/in/yourprofile" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded transition transform hover:scale-105"
                title="LinkedIn"
              >
                <FaLinkedin className="text-xl" />
              </a> */}
              <a 
                href="https://www.facebook.com/rasida.tbaki" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded transition transform hover:scale-105"
                title="Facebook"
              >
                <FaFacebook className="text-xl" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=rashedmrt222@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 p-2 rounded transition"
                title="Send Email via Gmail"
              >
                <FaEnvelope className="text-xl" />
              </a>
            </div>
            {copied && (
              <p className="text-green-400 text-sm mt-2 flex items-center">
                <FaCopy className="mr-1" /> Email copied to clipboard!
              </p>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition hover:underline">Home</a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition hover:underline">About</a>
              </li>
              <li>
                <a href="#projects" className="text-gray-300 hover:text-white transition hover:underline">Projects</a>
              </li>
              <li>
                <a href="#skills" className="text-gray-300 hover:text-white transition hover:underline">Skills</a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-white transition hover:underline">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Focus Areas</h4>
            <ul className="space-y-2">
              <li className="text-gray-300 hover:text-white transition cursor-default">Full-Stack Development</li>
              <li className="text-gray-300 hover:text-white transition cursor-default">Backend Systems</li>
              <li className="text-gray-300 hover:text-white transition cursor-default">Web Applications</li>
              <li className="text-gray-300 hover:text-white transition cursor-default">System Design</li>
              <li className="text-gray-300 hover:text-white transition cursor-default">API Development</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © {currentYear} Rusho. All rights reserved.
          </p>
          <div className="flex items-center text-gray-300 text-sm">
            <span>Made with</span>
            <FaHeart className="text-red-500 mx-1" />
            <span>by Rusho</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;