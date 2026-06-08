// types/index.ts
export interface Rutina {
    id?: number;
    titulo: string;
    horaInicio: string;
    horaFin: string;
    diasSemana: number[]; // 1=Lunes, 2=Martes... 7=Domingo
    permiteTareas: boolean;
}

export interface Tarea {
    id: number;
    titulo: string;
    pesoBase: number; // 1-5
    tiempoEstimado: number; // minutos
    fechaLimite: Date;
    estado: 'pendiente' | 'en_progreso' | 'completada';
    bloqueadaHasta?: Date | null;
}

export interface ItemAgenda {
    inicioMinutos: number;
    finMinutos: number;
    tipo: 'fijo' | 'tarea' | 'libre';
    titulo: string;
    tareaId?: number;
    idOriginal?: number;
}

export interface BloqueTiempo {
    inicio: number;
    fin: number;
    tipo: 'fijo' | 'libre';
    titulo?: string;
    permiteTareas?: boolean;
}