import { storeToRefs } from 'pinia'
import { useHabitsStore } from '@/stores/habits.store'

export function useHabits() {
    const store = useHabitsStore()
    const { habits, completedTodayCount, longestStreak } = storeToRefs(store)

    return {
        habits,
        completedTodayCount,
        longestStreak,
        fetchHabits: store.fetchHabits,
        addHabit: store.addHabit,
        toggleToday: store.toggleToday,
        removeHabit: store.removeHabit,
    }
}
