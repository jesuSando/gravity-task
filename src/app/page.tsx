'use client';

import { useEffect } from 'react';
import { calcularPrioridadDinamica } from '@/utils/formulas';

export default function TestPage() {
  useEffect(() => {
    console.log('🧮 Simulación del Motor de Gravedad...');

    const ahora = new Date();
    const tiempoEstimado = 60; // 1 hora de duración

    // Tarea A: Muy importante (Peso 5), pero vence en 5 horas
    const deadlineA = new Date(ahora.getTime() + 1000 * 60 * 60 * 5);
    // Tarea B: Menos importante (Peso 2), pero vence en 1 hora y 10 minutos (70 minutos)
    const deadlineB = new Date(ahora.getTime() + 1000 * 60 * 70);

    const prioridadA = calcularPrioridadDinamica(5, deadlineA, tiempoEstimado, ahora);
    const prioridadB = calcularPrioridadDinamica(2, deadlineB, tiempoEstimado, ahora);

    console.log(`📌 Tarea A (Peso 5, vence en 5hrs): Prioridad = ${prioridadA.toFixed(2)}`);
    console.log(`📌 Tarea B (Peso 2, vence en 70min): Prioridad = ${prioridadB.toFixed(2)}`);

    if (prioridadB > prioridadA) {
      console.log('🔥 ¡Éxito! El algoritmo priorizó la Tarea B porque te estás quedando sin tiempo, a pesar de tener menos peso base.');
    }
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900 text-white">
      <h1 className="text-xl font-bold tracking-wider text-cyan-400 animate-pulse">
        Gravity Engine: Revisa los cálculos en la consola (F12) 📊
      </h1>
    </div>
  );
}