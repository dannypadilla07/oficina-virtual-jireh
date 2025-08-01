
import React, { useState } from 'react';
import type { Testimonial } from '../types';
import ReviewForm from './ReviewForm';

const initialTestimonials: Testimonial[] = [
  {
    quote: 'Gracias a Mayra Padilla, el proceso para mi visa de turismo fue increíblemente rápido y sin estrés. Su ayuda fue fundamental y la recomiendo totalmente.',
    author: 'Sofía G.',
    location: 'Visa de Turismo Aprobada',
  },
  {
    quote: 'Increíblemente eficientes. Resolvieron mi trámite de pasaporte en tiempo récord cuando más lo necesitaba. Un servicio de primera.',
    author: 'Carlos R.',
    location: 'Pasaporte Renovado',
  },
  {
    quote: 'Gracias a su ayuda, los trámites de nuestro matrimonio fueron sencillos y rápidos. Nos quitaron un gran peso de encima.',
    author: 'Ana y Luis P.',
    location: 'Casamiento Civil',
  },
];

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
    <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col h-full">
        <p className="text-slate-600 italic mb-6 flex-grow">"{testimonial.quote}"</p>
        <div className="mt-auto">
            <p className="font-bold text-sky-800">{testimonial.author}</p>
            <p className="text-sm text-slate-500">{testimonial.location}</p>
        </div>
    </div>
);


const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);

  const handleAddTestimonial = (newReview: { author: string; quote: string }) => {
    const newTestimonial: Testimonial = {
        ...newReview,
        location: 'Cliente Verificado'
    };
    setTestimonials(prev => [newTestimonial, ...prev]);
  };

  return (
    <section id="testimonials" className="py-20 bg-slate-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-sky-800">Lo que dicen nuestros clientes</h2>
          <p className="text-lg text-slate-600 mt-2">
            Historias de éxito que nos inspiran a seguir adelante.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={`${testimonial.author}-${index}`} testimonial={testimonial} />
          ))}
        </div>

        <ReviewForm onAddTestimonial={handleAddTestimonial} />
      </div>
    </section>
  );
};

export default Testimonials;