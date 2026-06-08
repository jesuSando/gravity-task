'use client';

import { useEffect } from 'react';
import { db } from '@/db/db';
import { useGravityEngine } from '@/hooks/useGravityEngine';
import { minutosAHora } from '@/utils/timeHelpers';

export default function TestPage() {
  const { agenda } = useGravityEngine();

  useEffect(() => {
    async function sembrarDatosDePrueba() {
      // Limpiamos para no duplicar datos en cada recarga de prueba
      await db.rutinas.clear();
      await db.tareas.clear();

      console.log('🌱 Sembrando datos de prueba en la base de datos...');

      // 1. Insertar Rutinas Fijas
      await db.rutinas.bulkAdd([
        { titulo: 'Clases Universidad', horaInicio: '10:00', horaFin: '14:00', diasSemana: [1, 2, 3, 4, 5], permiteTareas: false },
        { titulo: 'Almuerzo', horaInicio: '14:15', horaFin: '15:00', diasSemana: [1, 2, 3, 4, 5], permiteTareas: false }
      ]);

      // 2. Insertar Tareas Pendientes con deadlines ficticios
      const ahora = new Date();
      await db.tareas.bulkAdd([
        {
          titulo: 'Entregar reporte urgente de física',
          pesoBase: 3,
          tiempoEstimado: 45, // 45 min
          fechaLimite: new Date(ahora.getTime() + 1000 * 60 * 120), // Vence en 2 horas (¡Súper urgente!)
          estado: 'pendiente'
        },
        {
          titulo: 'Estudiar programación avanzada',
          pesoBase: 5, // Muy importante pero con tiempo
          tiempoEstimado: 90, // 1 hora y media
          fechaLimite: new Date(ahora.getTime() + 1000 * 60 * 60 * 24), // Vence mañana
          estado: 'pendiente'
        }
      ]);

      console.log('🎯 Datos guardados localmente de forma exitosa.');
    }

    sembrarDatosDePrueba();
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-slate-100 p-8 font-sans">
      <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-6">
        Gravity Task — Vista Previa del Cronograma Dinámico
      </h1>

      <div className="w-full max-w-xl bg-slate-800 border border-slate-700 rounded-xl p-4 shadow-xl space-y-3">
        {agenda.length === 0 ? (
          <p className="text-slate-400 italic">Generando el Tetris del día...</p>
        ) : (
          agenda.map((item, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border flex justify-between items-center ${item.tipo === 'fijo'
                  ? 'bg-slate-700/40 border-slate-600 text-slate-300'
                  : 'bg-indigo-950/60 border-indigo-500 text-indigo-200 font-medium shadow-md shadow-indigo-500/10'
                }`}
            >
              <div>
                <span className="text-xs uppercase tracking-wider block opacity-50 mb-0.5">
                  {item.tipo === 'fijo' ? '🔒 Bloque Inamovible' : '🚀 Tarea Inyectada'}
                </span>
                <p className="text-base">{item.titulo}</p>
              </div>
              <div className="text-right text-sm font-mono font-bold text-slate-400 bg-slate-900/60 px-2.5 py-1 rounded-md">
                {minutosAHora(item.inicioMinutos)} - {minutosAHora(item.finMinutos)}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}