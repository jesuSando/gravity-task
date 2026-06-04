import Dexie, { type Table } from 'dexie';

// 1. Definir las interfaces estrictas para TypeScript
export interface Rutina {
    id?: number;
    titulo: string;
    horaInicio: string; // Formato "HH:MM"
    horaFin: string;    // Formato "HH:MM"
    diasSemana: number[]; // Ej: [1, 2, 3, 4, 5] (Lunes=1, Domingo=7)
    permiteTareas: boolean;
}

export interface Tarea {
    id?: number;
    titulo: string;
    pesoBase: number; // 1 a 5
    tiempoEstimado: number; // En minutos
    fechaLimite: Date;
    estado: 'pendiente' | 'en_progreso' | 'completada';
    bloqueadaHasta?: Date | null;
}

// 2. Crear la clase de la Base de Datos heredando de Dexie
class GravityTaskDatabase extends Dexie {
    rutinas!: Table<Rutina>;
    tareas!: Table<Tarea>;

    constructor() {
        super('GravityTaskDB');

        // Definir los índices para búsquedas rápidas.
        // El '++id' significa que es clave primaria autoincrementable.
        this.version(1).stores({
            rutinas: '++id, titulo',
            tareas: '++id, titulo, pesoBase, fechaLimite, estado'
        });
    }
}

// 3. Exportar una única instancia de la base de datos para usarla en toda la app
export const db = new GravityTaskDatabase();