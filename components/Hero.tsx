import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative bg-sky-900 text-white py-20 md:py-32">
       <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1521790797524-3f203545b844?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')" }}></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 animate-fade-in-down">
          Tu consultoría de confianza entre Guatemala y EE. UU.
        </h1>
        <p className="text-lg md:text-xl text-sky-200 max-w-3xl mx-auto mb-8 animate-fade-in-up">
          Simplificamos sus trámites de migración, visas y pasaportes.
        </p>
        <a
          href="https://wa.me/14152986703"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-amber-500 text-sky-900 font-bold px-8 py-4 rounded-full text-lg hover:bg-amber-400 transition-all transform hover:scale-110 shadow-lg inline-block"
        >
          Contactar por WhatsApp
        </a>
      </div>
    </section>
  );
};

export default Hero;