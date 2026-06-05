
export function calcularPrioridadDinamica(
    pesoBase: number,
    fechaLimite: Date,
    tiempoEstimado: number,
    tiempoActual: Date = new Date()
): number {
    // 1. Calcular el tiempo restante en minutos desde ahora hasta el deadline
    const diferenciaMilisegundos = fechaLimite.getTime() - tiempoActual.getTime();
    const tiempoRestante = Math.floor(diferenciaMilisegundos / (1000 * 60));

    // CASO BORDE 1: Si el deadline ya pasó, la prioridad es máxima (atrasada)
    if (tiempoRestante <= 0) {
        return Infinity;
    }

    // CASO BORDE 2: Si el tiempo que queda es menor o igual al tiempo que toma hacer la tarea,
    // significa que estamos en el último minuto posible o ya vamos tarde para terminarla a tiempo.
    if (tiempoRestante <= tiempoEstimado) {
        // Multiplicamos por un factor masivo para que pase al frente de todo, 
        // pero manteniendo el peso base para desempatar entre dos tareas críticas.
        return 1000000 * pesoBase;
    }

    // 3. Aplicar la fórmula principal: P = Peso / (Tiempo Restante - Tiempo Estimado)
    // Añadimos un pequeño ajuste (+1) en el denominador por seguridad matemática.
    const denominador = (tiempoRestante - tiempoEstimado) + 1;
    const score = pesoBase / denominador;

    // Multiplicamos por 10,000 solo para que el score sea un número más amigable de leer (ej: 45.2 en vez de 0.00452)
    return score * 10000;
}