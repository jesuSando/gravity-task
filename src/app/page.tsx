'use client';

import { useEffect } from 'react';
import { obtenerVentanasDeTiempo, minutosAHora } from '@/utils/timeHelpers';

export default function TestPage() {
  useEffect(() => {
    console.log('⏳ Probando el escáner de ventanas de tiempo...');

    // Simulamos las rutinas de un estudiante un día de semana
    const rutinasFalsasDeHoy = [
      { titulo: 'Viaje de Ida (Bus)', horaInicio: '09:00', horaFin: '10:00', permiteTareas: true },
      { titulo: 'Universidad (Clases)', horaInicio: '10:00', horaFin: '16:00', permiteTareas: false },
      { titulo: 'Gimnasio', horaInicio: '18:30', horaFin: '20:00', permiteTareas: false }
    ];

    const timelineDelDia = obtenerVentanasDeTiempo(rutinasFalsasDeHoy);

    console.log('🗺️ Mapa cronológico generado para hoy:');
    timelineDelDia.forEach(bloque => {
      const horaInicioStr = minutosAHora(bloque.inicio);
      const horaFinStr = minutosAHora(bloque.fin);
      const duracion = bloque.fin - bloque.inicio;

      if (bloque.tipo === 'fijo') {
        console.log(`🛑 [Fijo] ${bloque.titulo} | ${horaInicioStr} - ${horaFinStr} (${duracion} min) | Permite tareas: ${bloque.permiteTareas}`);
      } else {
        console.log(`🟢 [LIBRE] Espacio disponible | ${horaInicioStr} - ${horaFinStr} (${duracion} min)`);
      }
    });

  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900 text-white">
      <h1 className="text-xl font-bold tracking-wider text-amber-400 animate-pulse">
        Time Helpers: Revisa el mapa del día en la consola (F12) ⏰
      </h1>
    </div>
  );
}