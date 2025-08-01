import React, { useState } from 'react';
import PlaneIcon from './icons/PlaneIcon';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: '#services', label: 'Servicios' },
    { href: '#about', label: 'Sobre Nosotros' },
    { href: '#testimonials', label: 'Testimonios' },
    { href: '#contact', label: 'Contacto' },
  ];

  return (
    <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 text-2xl font-bold text-sky-800 hover:text-sky-600 transition-colors">
          <PlaneIcon />
          <span>Oficina Jireh</span>
        </a>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-600 hover:text-sky-700 font-medium transition-colors">
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/14152986703"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-sky-700 text-white px-5 py-2 rounded-full hover:bg-sky-800 transition-transform hover:scale-105 shadow-sm"
          >
            Contactar
          </a>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-700 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-slate-600 hover:text-sky-700 font-medium" onClick={() => setIsMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/14152986703"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sky-700 text-white px-5 py-2 rounded-full hover:bg-sky-800 transition-transform hover:scale-105"
               onClick={() => setIsMenuOpen(false)}
            >
              Contactar
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;