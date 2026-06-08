// hooks/useLiveTasks.ts
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Tarea } from '@/db/db';
import { useCallback } from 'react';

interface Estadisticas {
    total: number;
    completadas: number;
    pendientes: number;
    porcentajeCompletado: number;
}

export function useLiveTasks() {
    // Obtener todas las tareas no completadas
    const tareasPendientes = useLiveQuery(
        () => db.tareas.where('estado').notEqual('completada').toArray(),
        []
    ) || [];

    // Obtener tarea en progreso actual
    const tareaEnProgreso = useLiveQuery(
        () => db.tareas.where('estado').equals('en_progreso').first(),
        []
    );

    // Obtener tareas completadas recientes (últimas 10)
    const tareasCompletadas = useLiveQuery(
        () => db.tareas.where('estado').equals('completada').reverse().limit(10).toArray(),
        []
    ) || [];

    // Crear nueva tarea
    const crearTarea = useCallback(async (tarea: Omit<Tarea, 'id'>) => {
        try {
            const id = await db.tareas.add(tarea);
            return { success: true, id };
        } catch (error) {
            console.error('Error creando tarea:', error);
            return { success: false, error };
        }
    }, []);

    // Actualizar tarea existente
    const actualizarTarea = useCallback(async (id: number, cambios: Partial<Tarea>) => {
        try {
            await db.tareas.update(id, cambios);
            return { success: true };
        } catch (error) {
            console.error('Error actualizando tarea:', error);
            return { success: false, error };
        }
    }, []);

    // Eliminar tarea
    const eliminarTarea = useCallback(async (id: number) => {
        try {
            await db.tareas.delete(id);
            return { success: true };
        } catch (error) {
            console.error('Error eliminando tarea:', error);
            return { success: false, error };
        }
    }, []);

    // Marcar tarea como completada
    const completarTarea = useCallback(async (id: number) => {
        return actualizarTarea(id, { estado: 'completada' });
    }, [actualizarTarea]);

    // Iniciar tarea (pausar la actual si existe)
    const iniciarTarea = useCallback(async (id: number) => {
        // Primero, pausar cualquier tarea en progreso
        if (tareaEnProgreso && tareaEnProgreso.id !== id) {
            await actualizarTarea(tareaEnProgreso.id!, { estado: 'pendiente' });
        }
        // Iniciar la nueva tarea
        return actualizarTarea(id, { estado: 'en_progreso' });
    }, [tareaEnProgreso, actualizarTarea]);

    // Pausar tarea actual
    const pausarTareaActual = useCallback(async () => {
        if (tareaEnProgreso) {
            return actualizarTarea(tareaEnProgreso.id!, { estado: 'pendiente' });
        }
        return { success: true };
    }, [tareaEnProgreso, actualizarTarea]);

    // Obtener estadísticas
    const estadisticas = useLiveQuery(async (): Promise<Estadisticas> => {
        const todas = await db.tareas.toArray();
        const completadas = todas.filter(t => t.estado === 'completada');
        const pendientes = todas.filter(t => t.estado === 'pendiente');

        return {
            total: todas.length,
            completadas: completadas.length,
            pendientes: pendientes.length,
            porcentajeCompletado: todas.length > 0
                ? (completadas.length / todas.length) * 100
                : 0
        };
    }, [], {
        total: 0,
        completadas: 0,
        pendientes: 0,
        porcentajeCompletado: 0
    });

    return {
        tareasPendientes,
        tareaEnProgreso,
        tareasCompletadas,
        estadisticas: estadisticas as Estadisticas,
        crearTarea,
        actualizarTarea,
        eliminarTarea,
        completarTarea,
        iniciarTarea,
        pausarTareaActual
    };
}