// utils/timeHelpers.ts
export function horaAMinutos(horaStr: string): number {
    const [horas, minutos] = horaStr.split(':').map(Number);
    return horas * 60 + minutos;
}

export function minutosAHora(minutosTotales: number): string {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}`;
}

export interface BloqueTiempo {
    id?: number;
    inicio: number;
    fin: number;
    tipo: 'fijo' | 'libre';
    titulo?: string;
    permiteTareas?: boolean;
}

// Tipo específico para las rutinas de entrada
export interface RutinaBloque {
    inicio: number;
    fin: number;
    tipo: 'fijo';
    titulo?: string;
    permiteTareas?: boolean;
    id?: number;
}

export function obtenerVentanasDeTiempo(rutinasDelDia: RutinaBloque[]): BloqueTiempo[] {
    // Ordenar rutinas por hora de inicio
    const bloquesOcupados = [...rutinasDelDia].sort((a, b) => a.inicio - b.inicio);

    const cronogramaCompleto: BloqueTiempo[] = [];
    let tiempoActual = 0;

    for (const bloque of bloquesOcupados) {
        // Espacio libre antes del bloque
        if (bloque.inicio > tiempoActual) {
            cronogramaCompleto.push({
                inicio: tiempoActual,
                fin: bloque.inicio,
                tipo: 'libre'
            });
        }

        // El bloque fijo - solo añadimos id si existe
        const bloqueFijo: BloqueTiempo = {
            inicio: bloque.inicio,
            fin: bloque.fin,
            tipo: 'fijo',
            titulo: bloque.titulo,
            permiteTareas: bloque.permiteTareas
        };

        // Solo añadir id si está definido
        if (bloque.id !== undefined) {
            bloqueFijo.id = bloque.id;
        }

        cronogramaCompleto.push(bloqueFijo);

        tiempoActual = bloque.fin;
    }

    // Espacio libre al final del día
    if (tiempoActual < 1440) {
        cronogramaCompleto.push({
            inicio: tiempoActual,
            fin: 1440,
            tipo: 'libre'
        });
    }

    return cronogramaCompleto;
}