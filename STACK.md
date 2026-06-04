# Gym Tracker - Stack Técnico

## Frontend
- React 18 + Vite
- TypeScript
- Tailwind CSS

## Estado Global
- **Zustand** con persistencia en localStorage
- `stores/themeStore.ts` - Tema claro/oscuro

## Arquitectura
```
src/
├── stores/
│   └── themeStore.ts           # Theme toggle (light/dark)
├── services/
│   └── exerciseService.ts      # Lectura ejercicios (mock JSON)
├── constants/
│   └── index.ts                # MUSCLE_GROUPS, COLORS
├── hooks/
│   ├── useExercises.ts         # Búsqueda + filtrado con useMemo
│   └── useDebounce.ts          # Debounce para search input
├── components/
│   ├── Layout.tsx              # Header + theme toggle
│   ├── ExerciseCard.tsx        # Tarjeta ejercicio (memoizada)
│   └── SearchInput.tsx         # Input búsqueda
├── pages/
│   └── ExercisesPage.tsx      # Listado con buscador + filtros
├── types/
│   └── index.ts                # Exercise, MuscleGroup, MuscleGroupFilter
└── data/
    └── exercises.json          # 20 ejercicios mock
```

## Modelo de Datos

### Exercise
```typescript
{
  id: string
  name: string
  muscleGroup: 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core'
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  description: string
  equipment: string[]
}
```

## Funcionalidades
- Listado de ejercicios con grid responsive
- Buscador con debounce (300ms)
- Filtro por grupo muscular (botones)
- **Tema claro/oscuro** con toggle switch (persiste en localStorage)
- Memoización de componentes para performance

## Rutas
- `/` → ExercisesPage (única ruta)

## Pendiente
- Persistencia de rutinas (localStorage/API)
- Crear/Editar/Eliminar rutinas