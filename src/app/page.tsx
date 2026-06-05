'use client';

import { db } from '@/db/db';
import { useEffect } from 'react';

export default function TestPage() {
  useEffect(() => {
    async function probarBaseDeDatos() {
      console.log('🤖 Inicializando prueba de GravityTaskDB...');

      // Limpiar datos previos si existen
      await db.tareas.clear();

      // 1. Intentar insertar una tarea de prueba
      const idInsertado = await db.tareas.add({
        titulo: 'Probar el motor de gravedad',
        pesoBase: 4,
        tiempoEstimado: 45,
        fechaLimite: new Date(Date.now() + 1000 * 60 * 60 * 5), // En 5 horas más
        estado: 'pendiente'
      });

      console.log(`✅ Tarea insertada con éxito. ID: ${idInsertado}`);

      // 2. Intentar leer las tareas pendientes
      const tareasPendientes = await db.tareas.where('estado').equals('pendiente').toArray();
      console.log('📋 Tareas pendientes en la BD actualmente:', tareasPendientes);
    }

    probarBaseDeDatos();
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-slate-900 text-white">
      <h1 className="text-xl font-bold tracking-wider text-emerald-400 animate-pulse">
        Gravity Task: Revisa la consola del navegador (F12) 🛠️
      </h1>
    </div>
  );
}