import { memo } from 'react'
import type { Exercise } from '../types'

interface ExerciseCardProps {
  exercise: Exercise
  onSelect?: (exercise: Exercise) => void
  showAddButton?: boolean
}

const DIFFICULTY_BADGES: Record<string, string> = {
  beginner: 'badge badge-difficulty-beginner',
  intermediate: 'badge badge-difficulty-intermediate',
  advanced: 'badge badge-difficulty-advanced',
}

const ExerciseCardComponent = ({ exercise, showAddButton, onSelect }: ExerciseCardProps) => {
  return (
    <div
      className="exercise-card animate-fade-in-up"
      data-muscle={exercise.muscleGroup}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg text-[rgb(var(--color-text))] leading-tight">
          {exercise.name}
        </h3>
        <span className="badge badge-muscle shrink-0">{exercise.muscleGroup}</span>
      </div>
      <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
        {exercise.description}
      </p>
      <div className="flex flex-wrap items-center gap-3 mt-auto">
        <span className={DIFFICULTY_BADGES[exercise.difficulty]}>
          {exercise.difficulty}
        </span>
        {exercise.equipment[0] !== 'none' && (
          <span className="text-xs text-[rgb(var(--color-text-muted))]">
            {exercise.equipment.join(', ')}
          </span>
        )}
      </div>
      {showAddButton && onSelect && (
        <button
          type="button"
          onClick={() => onSelect(exercise)}
          className="mt-2 w-full py-3 text-sm font-semibold text-white bg-linear-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 rounded-lg transition-all shadow-md hover:shadow-lg hover:shadow-violet-500/25"
        >
          Agregar
        </button>
      )}
    </div>
  )
}

export const ExerciseCard = memo(ExerciseCardComponent)