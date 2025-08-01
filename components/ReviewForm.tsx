import React, { useState } from 'react';

interface ReviewFormProps {
  onAddTestimonial: (review: { author: string; quote: string }) => void;
}

const ReviewForm: React.FC<ReviewFormProps> = ({ onAddTestimonial }) => {
  const [author, setAuthor] = useState('');
  const [quote, setQuote] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !quote.trim()) {
      setStatus('Por favor, completa tu nombre y comentario.');
      return;
    }
    onAddTestimonial({ author, quote });
    setAuthor('');
    setQuote('');
    setStatus('¡Gracias por tu comentario! Tu opinión ha sido añadida.');
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg mt-16 max-w-3xl mx-auto">
      <h3 className="text-3xl font-bold text-sky-800 text-center mb-6">Comparte tu Experiencia</h3>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label htmlFor="author" className="block text-sm font-medium text-slate-700 mb-1">Tu Nombre</label>
          <input
            type="text"
            id="author"
            name="author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
            placeholder="Ej: Juan Pérez"
            required
          />
        </div>
        <div className="mb-6">
          <label htmlFor="quote" className="block text-sm font-medium text-slate-700 mb-1">Tu Experiencia</label>
          <textarea
            id="quote"
            name="quote"
            rows={4}
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-md focus:ring-sky-500 focus:border-sky-500"
            placeholder="Describe cómo fue tu proceso con nosotros..."
            required
          />
        </div>
        <button type="submit" className="w-full bg-amber-500 text-sky-900 font-bold py-3 px-6 rounded-full hover:bg-amber-400 transition-colors text-lg">
          Enviar Reseña
        </button>
        {status && <p className="mt-4 text-center text-green-700 bg-green-100 p-3 rounded-md">{status}</p>}
      </form>
    </div>
  );
};

export default ReviewForm;
