import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              alt="Equipo profesional de Oficina Jireh" 
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-sky-800 mb-4">Compromiso, Experiencia y Dedicación a su Servicio</h2>
            <p className="text-slate-600 mb-4 text-lg leading-relaxed">
              En Oficina Jireh, nuestra misión es guiar a cada cliente a través de procesos que a menudo pueden ser complejos y abrumadores. Entendemos la importancia de cada caso y nos dedicamos personalmente a asegurar que cada detalle sea manejado con el máximo cuidado y profesionalismo.
            </p>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              No solo gestionamos documentos; construimos puentes hacia sus metas. Su confianza es nuestro mayor activo y trabajamos incansablemente para merecerla en cada paso del camino.
            </p>
            <a href="#contact" className="bg-sky-700 text-white font-bold py-3 px-6 rounded-full hover:bg-sky-800 transition-colors">
              Hablemos de su caso
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;