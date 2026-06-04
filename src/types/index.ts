export type MuscleGroup = 'chest' | 'back' | 'shoulders' | 'arms' | 'legs' | 'core'
export type MuscleGroupFilter = MuscleGroup | 'all'
export type Difficulty = 'beginner' | 'intermediate' | 'advanced'

export interface Exercise {
  id: string
  name: string
  muscleGroup: MuscleGroup
  difficulty: Difficulty
  description: string
  equipment: string[]
}

export interface RoutineExercise {
  exerciseId: string
  sets: number
  reps: number
}

export interface Routine {
  id: string
  name: string
  exercises: RoutineExercise[]
  createdAt: string
}