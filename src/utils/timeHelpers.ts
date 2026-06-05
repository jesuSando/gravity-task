/**
 * Convierte un string de hora formato "HH:MM" a minutos totales desde la medianoche.
 * Ej: "10:30" -> 630
 */
export function horaAMinutos(horaStr: string): number {
    const [horas, minutos] = horaStr.split(':').map(Number);
    return horas * 60 + minutos;
}

/**
 * Convierte minutos totales desde la medianoche a un string formato "HH:MM".
 * Ej: 630 -> "10:30"
 */
export function minutosAHora(minutosTotales: number): string {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;
    const horasStr = horas.toString().padStart(2, '0');
    const minutosStr = minutos.toString().padStart(2, '0');
    return `${horasStr}:${minutosStr}`;
}

/**
 * Interfaz para representar un bloque de tiempo disponible u ocupado en el día
 */
export interface BloqueTiempo {
    inicio: number; // En minutos desde la medianoche
    fin: number;    // En minutos desde la medianoche
    tipo: 'fijo' | 'libre';
    titulo?: string;
    permiteTareas?: boolean;
}

/**
 * Toma las rutinas fijas de un día específico y calcula cuáles son los bloques de tiempo "libres".
 * @param rutinasDelDia Lista de rutinas que aplican para hoy.
 * @returns Array de bloques ordenados cronológicamente que cubren las 24 horas (0 a 1439).
 */
export function obtenerVentanasDeTiempo(rutinasDelDia: Array<{ titulo: string, horaInicio: string, horaFin: string, permiteTareas: boolean }>): BloqueTiempo[] {
    // 1. Convertir todas las rutinas a minutos y ordenarlas cronológicamente
    const bloquesOcupados = rutinasDelDia.map(r => ({
        inicio: horaAMinutos(r.horaInicio),
        fin: horaAMinutos(r.horaFin),
        tipo: 'fijo' as const,
        titulo: r.titulo,
        permiteTareas: r.permiteTareas
    })).sort((a, b) => a.inicio - b.inicio);

    const cronogramaCompleto: BloqueTiempo[] = [];
    let tiempoActual = 0; // Empezamos a las 00:00 (0 minutos)

    // 2. Ir barriendo el día minuto a minuto para encontrar los "huecos" libres
    for (const bloque of bloquesOcupados) {
        // Si hay un espacio entre el tiempo actual y el inicio del bloque fijo, ese espacio está LIBRE
        if (bloque.inicio > tiempoActual) {
            cronogramaCompleto.push({
                inicio: tiempoActual,
                fin: bloque.inicio,
                tipo: 'libre'
            });
        }

        // Añadimos el bloque fijo tal cual
        cronogramaCompleto.push(bloque);
        tiempoActual = bloque.fin;
    }

    // 3. Si después de la última rutina aún queda día (antes de las 23:59 / 1440 min), se marca libre
    if (tiempoActual < 1440) {
        cronogramaCompleto.push({
            inicio: tiempoActual,
            fin: 1440,
            tipo: 'libre'
        });
    }

    return cronogramaCompleto;
}