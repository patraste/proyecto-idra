'use client';

import { useState } from 'react';
import { IBM_Plex_Mono, Inter } from 'next/font/google';

const plexMono = IBM_Plex_Mono({ weight: ['400', '600'], subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

export default function AdminPage() {
  const [secret, setSecret] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<'income' | 'expense'>('income');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Guardando...');

    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret, amount, description, type }),
      });

      if (res.ok) {
        setStatus('¡Actualizado con éxito!');
        setAmount('');
        setDescription('');
      } else {
        setStatus('Error: Contraseña incorrecta.');
      }
    } catch {
      setStatus('Error al conectar.');
    }
  };

  return (
    <main className={`min-h-screen bg-[#090909] text-white flex flex-col items-center px-6 py-12 ${inter.className}`}>
      <div className="w-full max-w-md flex flex-col gap-8">
        
        <header className="flex flex-col gap-1 border-b border-[#1A1A1A] pb-4">
          <h1 className={`text-xl font-semibold tracking-tight ${plexMono.className}`}>
            PROJECT IDRA
          </h1>
          <p className="text-[#9A9A9A] text-sm">Panel de Administración</p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-[#9A9A9A]">Contraseña Admin</label>
            <input
              type="password"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="bg-[#1A1A1A] border border-[#333333] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2DD4BF]"
              placeholder="Tu contraseña secret"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-[#9A9A9A]">Tipo de Movimiento</label>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setType('income')}
                className={`flex-1 py-2 rounded text-sm font-medium ${type === 'income' ? 'bg-[#2DD4BF] text-black' : 'bg-[#1A1A1A] text-[#9A9A9A]'}`}
              >
                + Ingreso (Ahorro)
              </button>
              <button
                type="button"
                onClick={() => setType('expense')}
                className={`flex-1 py-2 rounded text-sm font-medium ${type === 'expense' ? 'bg-[#EF4444] text-white' : 'bg-[#1A1A1A] text-[#9A9A9A]'}`}
              >
                - Gasto
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-[#9A9A9A]">Monto ($ MXN)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-[#1A1A1A] border border-[#333333] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2DD4BF]"
              placeholder="Ej. 1500"
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs uppercase text-[#9A9A9A]">Concepto / Descripción</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-[#1A1A1A] border border-[#333333] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2DD4BF]"
              placeholder="Ej. Propina, Sueldo..."
              required
            />
          </div>

          <button
            type="submit"
            className={`w-full py-3 mt-2 rounded bg-[#2DD4BF] text-black font-semibold text-sm hover:opacity-90 transition-all ${plexMono.className}`}
          >
            Guardar Cambio
          </button>

          {status && (
            <p className={`text-center text-sm ${status.includes('éxito') ? 'text-[#2DD4BF]' : 'text-[#EF4444]'}`}>
              {status}
            </p>
          )}
        </form>

        <a href="/" className="text-xs text-[#9A9A9A] text-center mt-4">
          ← Volver a la página principal
        </a>

      </div>
    </main>
  );
}
