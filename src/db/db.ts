import Dexie, { type Table } from 'dexie';

export interface Rutina {
    id?: number;
    titulo: string;
    horaInicio: string;
    horaFin: string;
    diasSemana: number[];
    permiteTareas: boolean;
}

export interface Tarea {
    id?: number;
    titulo: string;
    pesoBase: number;
    tiempoEstimado: number;
    fechaLimite: Date;
    estado: 'pendiente' | 'en_progreso' | 'completada';
    bloqueadaHasta?: Date | null;
}

class GravityTaskDatabase extends Dexie {
    rutinas!: Table<Rutina>;
    tareas!: Table<Tarea>;

    constructor() {
        super('GravityTaskDB');

        this.version(1).stores({
            rutinas: '++id, titulo, diasSemana',
            tareas: '++id, titulo, pesoBase, fechaLimite, estado'
        });
    }
}

export const db = new GravityTaskDatabase();