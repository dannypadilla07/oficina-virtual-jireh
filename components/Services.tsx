import React from 'react';
import type { Service } from '../types';
import VisaIcon from './icons/VisaIcon';
import PassportIcon from './icons/PassportIcon';
import WeddingIcon from './icons/WeddingIcon';
import FbiIcon from './icons/FbiIcon';
import NotaryIcon from './icons/NotaryIcon';
import RenapIcon from './icons/RenapIcon';

const services: Service[] = [
  {
    icon: <VisaIcon />,
    title: 'Trámites de Visas',
    description: ['Visa Americana', 'Visa Mexicana'],
  },
  {
    icon: <PassportIcon />,
    title: 'Pasaportes',
    description: [
      'Guatemalteco (en Guate y USA)',
      'Americano (en USA y en el extranjero)',
    ],
  },
  {
    icon: <WeddingIcon />,
    title: 'Servicios Civiles',
    description: ['Bodas', 'Divorcios'],
  },
  {
    icon: <FbiIcon />,
    title: 'Inmigración USA',
    description: [
      'Ciudadanía',
      'Perdón migratorio',
      'Asilo',
      'Permiso de trabajo',
      'Ajuste de estatus',
      'Visa de prometido',
      'Récord Migratorio',
      'Antecedentes con el FBI y Policíacos',
    ],
  },
  {
    icon: <NotaryIcon />,
    title: 'Servicios Notariales (Guate y USA)',
    description: [
      'Apostillas',
      'Notarizaciones',
      'Cambios de nombre',
      'Doble ciudadanía',
      'Mandatos',
    ],
  },
  {
    icon: <RenapIcon />,
    title: 'Trámites de Guatemala',
    description: [
      'Certificados de nacimiento',
      'Trámites RENAP',
      'Antecedentes penales y policiacos',
      'Arraigos',
      'Pago de energía y teléfonos celulares (Tigo y Claro)',
    ],
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col items-center text-center h-full">
    <div className="bg-sky-100 text-sky-700 p-4 rounded-full mb-6">
      {service.icon}
    </div>
    <h3 className="text-xl font-bold text-slate-800 mb-4">{service.title}</h3>
    <ul className="text-slate-600 text-left space-y-2 flex-grow w-full">
      {service.description.map((item, index) => (
        <li key={index} className="flex items-start">
          <svg className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);


const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-sky-800">Nuestros Servicios</h2>
          <p className="text-lg text-slate-600 mt-2 max-w-2xl mx-auto">
            Soluciones integrales para tus trámites más importantes entre Guatemala y Estados Unidos.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;