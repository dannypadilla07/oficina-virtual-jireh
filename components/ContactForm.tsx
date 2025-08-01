import React, { useState } from 'react';
import WhatsAppIcon from './icons/WhatsAppIcon';

const ContactForm: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const [status, setStatus] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        // Here you would typically handle form submission, e.g., send to an API
        console.log('Form submitted:', formData);
        setStatus('Gracias por su mensaje. Nos pondremos en contacto con usted a la brevedad.');
        setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    };


  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="lg:flex lg:items-center lg:gap-12">
            <div className="lg:w-1/2 mb-10 lg:mb-0">
                <h2 className="text-4xl font-bold text-sky-800">Inicie su Consulta</h2>
                <p className="mt-4 text-lg text-slate-600">
                    ¿Listo para dar el siguiente paso? Complete el formulario o contáctenos por WhatsApp. Estamos aquí para ayudarle.
                </p>
                <div className="mt-8 space-y-4 text-slate-700">
                   <p className="flex items-center">
                        <a href="https://wa.me/14152986703" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-sky-700">
                            <WhatsAppIcon />
                            <span className="ml-3">+1 (415) 298-6703</span>
                        </a>
                    </p>
                    <p className="flex items-center">
                        <svg className="w-6 h-6 mr-3 text-sky-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                        <span>padillanotarypublic@gmail.com</span>
                    </p>
                </div>
            </div>
            <div className="lg:w-1/2">
                <div className="bg-slate-50 p-8 rounded-xl shadow-lg">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                             <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Nombre Completo</label>
                                <input type="text" name="name" id="name" required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500" value={formData.name} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Correo Electrónico</label>
                                <input type="email" name="email" id="email" required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500" value={formData.email} onChange={handleChange} />
                            </div>
                             <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Teléfono</label>
                                <input type="tel" name="phone" id="phone" className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500" value={formData.phone} onChange={handleChange} />
                            </div>
                            <div>
                                <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">Servicio de Interés</label>
                                <select name="service" id="service" required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500 bg-white" value={formData.service} onChange={handleChange}>
                                    <option value="">Seleccione un servicio</option>
                                    <option value="visas">Trámites de Visas</option>
                                    <option value="passports">Pasaportes</option>
                                    <option value="civil">Servicios Civiles</option>
                                    <option value="immigration">Inmigración USA</option>
                                    <option value="notary">Servicios Notariales (Guate y USA)</option>
                                    <option value="guatemala">Trámites de Guatemala</option>
                                    <option value="other">Otro</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-6">
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Mensaje</label>
                            <textarea name="message" id="message" rows={4} required className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500" value={formData.message} onChange={handleChange}></textarea>
                        </div>
                        <div>
                             <button type="submit" className="w-full bg-amber-500 text-sky-900 font-bold py-3 px-6 rounded-full hover:bg-amber-400 transition-colors text-lg">
                                Enviar Mensaje
                            </button>
                        </div>
                         {status && <p className="mt-4 text-center text-green-700 bg-green-100 p-3 rounded-md">{status}</p>}
                    </form>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;