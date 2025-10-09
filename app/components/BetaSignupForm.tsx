'use client';

import { useState } from 'react';

export default function BetaSignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch('/api/beta-signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setMessage(data.message ?? 'No se pudo registrar tu solicitud.');
        return;
      }

      setStatus('success');
      setMessage('¡Gracias! Te avisaremos cuando liberemos nuevos accesos.');
      setName('');
      setEmail('');
    } catch (error) {
      console.error('Error submitting beta signup', error);
      setStatus('error');
      setMessage('No se pudo registrar tu solicitud. Inténtalo en unos minutos.');
    }
  };

  return (
    <form className="beta-form" onSubmit={handleSubmit}>
      <label>
        Nombre completo
        <input type="text" name="name" value={name} onChange={(event) => setName(event.target.value)} required placeholder="Tu nombre" />
      </label>
      <label>
        Correo electrónico
        <input
          type="email"
          name="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          placeholder="tu@email.com"
        />
      </label>
      <button className="btn btn-primary" type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Enviando…' : 'Quiero participar'}
      </button>
      {message ? <p className={`beta-feedback ${status}`}>{message}</p> : null}
      <p className="beta-disclaimer">Te avisaremos en cuanto tu cuenta tenga acceso.</p>
    </form>
  );
}