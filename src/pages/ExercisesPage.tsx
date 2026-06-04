import { useState } from 'react'
import { SearchInput } from '../components/SearchInput'
import { ExerciseCard } from '../components/ExerciseCard'
import { useExercises } from '../hooks/useExercises'
import { useDebounce } from '../hooks/useDebounce'
import { MUSCLE_GROUPS } from '../constants'
import type { MuscleGroupFilter } from '../types'

export function ExercisesPage() {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState<MuscleGroupFilter>('all')
  const debouncedSearch = useDebounce(search, 300)
  const exercises = useExercises(debouncedSearch, filter)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Buscar ejercicios..."
          />
        </div>
        <div className="flex gap-3 flex-wrap">
          {MUSCLE_GROUPS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setFilter(value)}
              className="filter-pill"
              data-muscle={value !== 'all' ? value : undefined}
              data-active={filter === value ? 'true' : 'false'}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {exercises.length > 0 ? (
        <div className="grid-exercises">
          {exercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-lg text-[rgb(var(--color-text-muted))]">
            No se encontraron ejercicios
          </p>
        </div>
      )}
    </div>
  )
}