import AddIcon from '@mui/icons-material/Add'
import SearchIcon from '@mui/icons-material/Search'
import Button from '@mui/material/Button'
import InputAdornment from '@mui/material/InputAdornment'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { errorMessage } from '@/shared/api'
import { useGetExercisesQuery } from '@/shared/catalog'
import { workoutLogged } from '@/shared/events'
import { useDebouncedValue, useDisclosure } from '@/shared/hooks'
import { todayIso } from '@/shared/lib'
import { AsyncState, ConfirmDialog, PageHeader } from '@/shared/ui'
import { useAddWorkoutMutation, useDeleteWorkoutMutation, useGetWorkoutsQuery, useUpdateWorkoutMutation } from '../api'
import { WorkoutFormDialog } from '../components/WorkoutFormDialog'
import { WorkoutList } from '../components/WorkoutList'
import { newRow, type WorkoutFormValues } from '../lib'
import type { Workout, WorkoutInput } from '../types'

const toFormValues = (w: Workout | null): WorkoutFormValues =>
  w
    ? { title: w.title, date: w.date, notes: w.notes, sets: w.sets.map((s) => newRow({ exerciseId: s.exerciseId, reps: String(s.reps), weightKg: String(s.weightKg) })) }
    : { title: '', date: todayIso(), notes: '', sets: [newRow()] }

export function WorkoutsContainer() {
  const dispatch = useDispatch()
  const [search, setSearch] = useState('')
  const q = useDebouncedValue(search.trim(), 400)

  const { data: workouts = [], isLoading, isFetching, error, refetch } = useGetWorkoutsQuery(q)
  const { data: exercises = [] } = useGetExercisesQuery()
  const [addWorkout, addState] = useAddWorkoutMutation()
  const [updateWorkout, updateState] = useUpdateWorkoutMutation()
  const [deleteWorkout, deleteState] = useDeleteWorkoutMutation()

  const form = useDisclosure<Workout>()
  const confirm = useDisclosure<Workout>()
  const saveError = addState.error ?? updateState.error

  const exerciseName = (id: string) => exercises.find((e) => e.id === id)?.name ?? 'Unknown'

  function openForm(w: Workout | null) {
    addState.reset()
    updateState.reset()
    form.open(w)
  }

  async function handleSubmit(input: WorkoutInput) {
    try {
      if (form.data) {
        await updateWorkout({ id: form.data.id, input }).unwrap()
      } else {
        const created = await addWorkout(input).unwrap()
        dispatch(workoutLogged({ id: created.id, title: created.title, date: created.date }))
      }
      form.close()
    } catch {}
  }

  async function handleDelete() {
    if (!confirm.data) return
    try {
      await deleteWorkout(confirm.data.id).unwrap()
    } finally {
      confirm.close()
    }
  }

  return (
    <>
      <PageHeader
        title="Workouts"
        subtitle="Log, edit and review your training sessions"
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => openForm(null)}>
            Log workout
          </Button>
        }
      />
      <Stack sx={{ gap: 2 }}>
        <TextField
          placeholder="Search by title, notes or exercise"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ maxWidth: 420 }}
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> } }}
        />
        <LinearProgress sx={{ visibility: isFetching && !isLoading ? 'visible' : 'hidden' }} />
        <AsyncState
          isLoading={isLoading || (isFetching && workouts.length === 0)}
          error={error ? errorMessage(error) : null}
          onRetry={refetch}
          isEmpty={workouts.length === 0}
          emptyText={q ? `No workouts match "${q}".` : 'No workouts yet. Log your first one!'}
        >
          <WorkoutList workouts={workouts} exerciseName={exerciseName} onEdit={openForm} onDelete={confirm.open} />
        </AsyncState>
      </Stack>

      {form.isOpen && (
        <WorkoutFormDialog
          initial={toFormValues(form.data)}
          exercises={exercises}
          isEdit={form.data !== null}
          isSaving={addState.isLoading || updateState.isLoading}
          serverError={saveError ? errorMessage(saveError) : null}
          onSubmit={handleSubmit}
          onClose={form.close}
        />
      )}
      <ConfirmDialog
        open={confirm.isOpen}
        title="Delete workout?"
        message={confirm.data ? `"${confirm.data.title}" on ${confirm.data.date} will be removed permanently.` : ''}
        isLoading={deleteState.isLoading}
        onConfirm={handleDelete}
        onClose={confirm.close}
      />
    </>
  )
}
