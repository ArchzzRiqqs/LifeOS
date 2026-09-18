import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Habit } from '@/types/habit'

export const useHabitsStore = defineStore('habits', () => {
    const habits = ref<Habit[]>([
        { id: 'h1', title: 'Baca 20 menit', streak: 21, history: [true, true, true, false, true, true, true], completedToday: true },
        { id: 'h2', title: 'Olahraga ringan', streak: 6, history: [false, true, true, true, true, false, true], completedToday: true },
        { id: 'h3', title: 'Tidur sebelum jam 11', streak: 3, history: [true, false, true, false, true, true, false], completedToday: false },
        { id: 'h4', title: 'Minum 2L air', streak: 12, history: [true, true, true, true, false, true, true], completedToday: false },
    ])

    const completedTodayCount = computed(() => habits.value.filter((h) => h.completedToday).length)
    const longestStreak = computed(() =>
        habits.value.reduce((max, h) => (h.streak > max ? h.streak : max), 0),
    )

    function toggleToday(id: string) {
        const habit = habits.value.find((h) => h.id === id)
        if (!habit) return
        habit.completedToday = !habit.completedToday
        habit.streak = habit.completedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1)
    }

    return { habits, completedTodayCount, longestStreak, toggleToday }
})