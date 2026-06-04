import { useMemo } from 'react'
import { exerciseService } from '../services/exerciseService'
import type { Exercise, MuscleGroupFilter } from '../types'

export function useExercises(search: string, filter: MuscleGroupFilter): Exercise[] {
  return useMemo(() => {
    let result = exerciseService.getAll()
    if (search) result = exerciseService.search(search)
    if (filter !== 'all') result = result.filter((e) => e.muscleGroup === filter)
    return result
  }, [search, filter])
}