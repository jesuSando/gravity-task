// hooks/useGravityEngine.ts
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type Tarea } from '@/db/db';
import { calcularPrioridadDinamica } from '@/utils/formulas';
import { obtenerVentanasDeTiempo, horaAMinutos } from '@/utils/timeHelpers';

type TareaConPrioridad = Tarea & { prioridadActual: number; asignada?: boolean };

export interface ItemAgenda {
    inicioMinutos: number;
    finMinutos: number;
    tipo: 'fijo' | 'tarea' | 'libre';
    titulo: string;
    tareaId?: number;
    idOriginal?: number;
}

export function useGravityEngine() {
    // 1. Escuchar las rutinas y tareas desde la BD
    const todasLasRutinas = useLiveQuery(() => db.rutinas.toArray()) || [];
    const tareas = useLiveQuery(() => db.tareas.where('estado').notEqual('completada').toArray()) || [];

    const generarAgendaDelDia = (fecha: Date = new Date()): ItemAgenda[] => {
        // Obtener el día de la semana (1=Lunes, 7=Domingo)
        const diaSemana = fecha.getDay() === 0 ? 7 : fecha.getDay();

        // Filtrar rutinas que aplican para hoy
        const rutinasHoy = todasLasRutinas.filter(rutina =>
            rutina.diasSemana.includes(diaSemana)
        );

        // Convertir rutinas a bloques de tiempo con el tipo correcto
        const bloquesRutinas = rutinasHoy.map(r => ({
            inicio: horaAMinutos(r.horaInicio),
            fin: horaAMinutos(r.horaFin),
            tipo: 'fijo' as const,  // Forzar tipo literal 'fijo'
            titulo: r.titulo,
            permiteTareas: r.permiteTareas,
            id: r.id
        }));

        // Obtener ventanas de tiempo (libres y ocupadas)
        const ventanas = obtenerVentanasDeTiempo(bloquesRutinas);

        // 2. Calcular prioridad de todas las tareas pendientes
        const tareasOrdenadas: TareaConPrioridad[] = tareas
            .map(tarea => ({
                ...tarea,
                prioridadActual: calcularPrioridadDinamica(
                    tarea.pesoBase,
                    tarea.fechaLimite,
                    tarea.tiempoEstimado,
                    fecha
                )
            }))
            .sort((a, b) => b.prioridadActual - a.prioridadActual);

        const agendaFinal: ItemAgenda[] = [];

        // 3. Algoritmo de asignación
        for (const ventana of ventanas) {
            if (ventana.tipo === 'fijo') {
                // Bloque fijo (rutina)
                agendaFinal.push({
                    inicioMinutos: ventana.inicio,
                    finMinutos: ventana.fin,
                    tipo: 'fijo',
                    titulo: ventana.titulo || 'Bloque Fijo',
                    idOriginal: ventana.id
                });
                continue;
            }

            // Ventana libre - intentamos meter tareas
            let tiempoDisponible = ventana.fin - ventana.inicio;
            let punteroInicio = ventana.inicio;

            // Solo intentamos asignar tareas si la ventana tiene al menos 15 minutos
            if (tiempoDisponible >= 15) {
                for (const tarea of tareasOrdenadas) {
                    if (tarea.asignada) continue;

                    // Verificar si la tarea cabe
                    if (tarea.tiempoEstimado <= tiempoDisponible) {
                        agendaFinal.push({
                            inicioMinutos: punteroInicio,
                            finMinutos: punteroInicio + tarea.tiempoEstimado,
                            tipo: 'tarea',
                            titulo: tarea.titulo,
                            tareaId: tarea.id
                        });

                        punteroInicio += tarea.tiempoEstimado;
                        tiempoDisponible -= tarea.tiempoEstimado;
                        tarea.asignada = true;
                    }
                }
            }

            // Si queda tiempo libre, lo agregamos como descanso
            if (tiempoDisponible > 0) {
                agendaFinal.push({
                    inicioMinutos: punteroInicio,
                    finMinutos: ventana.fin,
                    tipo: 'libre',
                    titulo: '💫 Tiempo Libre'
                });
            }
        }

        return agendaFinal.sort((a, b) => a.inicioMinutos - b.inicioMinutos);
    };

    return {
        agenda: generarAgendaDelDia(),
        tareasPendientes: tareas,
        regenerarAgenda: generarAgendaDelDia
    };
}