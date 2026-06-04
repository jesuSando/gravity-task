# Gravity Task — Documentación del Proyecto
## 1. Descripción General e Idea
Gravity Task es una aplicación web e híbrida (PWA) de productividad y gestión del tiempo diseñada específicamente para combatir la procrastinación, la dispersión y la fatiga por toma de decisiones (decision fatigue).

A diferencia de los calendarios tradicionales (donde el usuario debe acomodar manualmente cada evento) o las listas de tareas típicas (que se acumulan infinitamente), Gravity Task funciona como un "Tetris Inteligente". El usuario sólo define sus bloques fijos inamovibles (rutinas como la universidad, el trabajo o el sueño) y arroja sus tareas pendientes a un saco (backlog) con una importancia base y una fecha límite.

El corazón de la app es su Motor de Gravedad: un algoritmo que calcula en tiempo real la prioridad dinámica de cada tarea basándose en la urgencia matemática (el tiempo que queda vs. lo que toma hacerla). El sistema inyecta automáticamente las tareas en los huecos libres del día, ordenándolas de mayor a menor prioridad. El usuario ya no tiene que pensar "¿Qué hago ahora?"; la app bloquea la pantalla con la tarea que toca hacer ya, reduciendo la fricción para empezar a trabajar.

## 2. Características Clave
- Funcionamiento 100% Offline (Client-Side): Todo el procesamiento y almacenamiento ocurre en el navegador del usuario a través de IndexedDB. No requiere internet, servidores ni cuentas para funcionar.

- Priorización Dinámica por Gravedad: Un deadline cercano actúa como una fuerza de gravedad. Una tarea con baja importancia base puede volverse críticamente prioritaria si su fecha límite está a minutos de vencer.

- Ventanas de Tiempo Flexibles: El algoritmo detecta qué horas del día están libres y es capaz de fragmentar el día para aprovechar trayectos (ej. una hora de viaje en autobús) si el usuario marcó que ese bloque fijo permite micro-tareas.

- Enfoque en el Presente (Modo Focus): Una vez asignada la tarea actual, el sistema la congela temporalmente para evitar que cambios sutiles en el algoritmo distraigan al usuario mientras trabaja.

## 3. Estructura de la Base de Datos (IndexedDB con Dexie.js)
Para modelar este comportamiento dinámico, utilizaremos dos tablas principales en la base de datos local. Al usar Dexie.js, indexaremos los campos clave para que las búsquedas del algoritmo sean instantáneas.

### Tabla 1: rutinas
Representa los bloques de tiempo fijos y repetitivos que delimitan el día. Son los "obstáculos" inamovibles en el calendario.

- id (autoIncrement): Identificador único del bloque.

- titulo (string): Ej. "Universidad", "Viaje de ida", "Gimnasio", "Dormir".

- horaInicio (string - formato "HH:MM"): Ej. "10:00".

- horaFin (string - formato "HH:MM"): Ej. "16:00".

- diasSemana (array de numbers): Días en los que se repite. Ej. [1, 2, 3, 4, 5] (Lunes a Viernes).

- permiteTareas (boolean): Indica si el algoritmo puede inyectar tareas dentro de este bloque (ej. true para el viaje en transporte público, false para el horario de clases).

### Tabla 2: tareas
Representa el backlog de pendientes flexibles que el algoritmo debe acomodar dinámicamente en los espacios libres.

- id (autoIncrement): Identificador único de la tarea.

- titulo (string): Ej. "Estudiar Álgebra", "Comprar materiales".

- pesoBase (number - escala 1 a 5): La importancia intrínseca de la tarea (1 = baja, 5 = crítica).

- tiempoEstimado (number): Duración estimada de la tarea en minutos. Ej. 90 (1 hora y media).

- fechaLimite (Date / string ISO): El deadline estricto de entrega.

- estado (string): Estado actual de la tarea. Valores: "pendiente", "en_progreso", "completada".

- bloqueadaHasta (Date / null): Campo opcional por si el usuario decide "pausar" o congelar la posición de la tarea en el tiempo actual.