import type { Exercise } from '../types'
import exercisesData from '../mocks/exercises.json'

const exercises: Exercise[] = exercisesData as Exercise[]

export const exerciseService = {
  getAll(): Exercise[] {
    return exercises
  },

  search(query: string): Exercise[] {
    const lower = query.toLowerCase()
    return exercises.filter(
      (e) =>
        e.name.toLowerCase().includes(lower) ||
        e.muscleGroup.includes(lower) ||
        e.equipment.some((eq) => eq.toLowerCase().includes(lower))
    )
  },
}