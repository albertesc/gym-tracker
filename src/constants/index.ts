import type { MuscleGroup } from '../types'

export const MUSCLE_GROUPS: { value: MuscleGroup | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos' },
  { value: 'chest', label: 'Pecho' },
  { value: 'back', label: 'Espalda' },
  { value: 'shoulders', label: 'Hombros' },
  { value: 'arms', label: 'Brazos' },
  { value: 'legs', label: 'Piernas' },
  { value: 'core', label: 'Core' },
]

export const MUSCLE_GROUP_COLORS: Record<MuscleGroup, string> = {
  chest: 'bg-red-100 text-red-700',
  back: 'bg-blue-100 text-blue-700',
  shoulders: 'bg-orange-100 text-orange-700',
  arms: 'bg-purple-100 text-purple-700',
  legs: 'bg-green-100 text-green-700',
  core: 'bg-yellow-100 text-yellow-700',
}

export const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: 'bg-slate-100 text-slate-600',
  intermediate: 'bg-amber-100 text-amber-700',
  advanced: 'bg-rose-100 text-rose-700',
}