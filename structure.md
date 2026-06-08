```
src/
├── app/                        # Enrutador de Next.js (App Router)
│   ├── layout.tsx              # Layout global (HTML, Body, Fuentes, Metadatos)
│   ├── page.tsx                # Dashboard principal (Vista diaria / Timeline)
│   ├── rutinas/                # (Opcional) Si quieres dejar la gestión de rutinas en otra pestaña
│   │   └── page.tsx
│   └── tareas/                 # (Opcional) Si prefieres una vista dedicada a la lista completa
│       └── page.tsx
│
├── components/                 # Componentes de la Interfaz (UI) (pendiente)
│   ├── ui/                     # Componentes atómicos reutilizables (Botones, Inputs, Modales) (pendiente)
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   └── dialog.tsx
│   ├── Timeline.tsx            # El componente que dibuja el día hora por hora (pendiente)
│   ├── TaskActive.tsx          # Widget de la tarea que debes estar haciendo "Ahora" (pendiente)
│   ├── TaskForm.tsx            # Formulario flotante o modal para añadir tareas (pendiente)
│   └── RoutineForm.tsx         # Formulario para añadir bloques fijos (U, viajes, etc.) (pendiente)
│
├── db/                         # Persistencia de Datos Local
│   └── db.ts                   # Inicialización de Dexie.js y definición de tablas
│
├── hooks/                      # Hooks personalizados (La "magia" reactiva)
│   ├── useGravityEngine.ts     # Hook que orquesta el backend del cliente (computa el Tetris diario)
│   └── useLiveTasks.ts         # Trae las tareas de Dexie de forma reactiva (pendiente)
│
├── utils/                      # Funciones utilitarias puras (Sin estado de React)
│   ├── formulas.ts             # El algoritmo puro matematico de Prioridad Dinámica (P)
│   └── timeHelpers.ts          # Conversión de minutos a formato hh:mm, manejo de rangos horarios, etc.
│
└── types/                      # Tipados estrictos de TypeScript
    └── index.ts                # Interfaces para Tarea, Rutina, BloqueTiempo, etc. (pendiente)
```