import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'
import type { Habit } from '@/types/habit'

interface HabitApi {
    id: number
    title: string
    streak: number
    completed_today: boolean
    history: boolean[]
}

function mapHabit(h: HabitApi): Habit {
    return {
        id: String(h.id),
        title: h.title,
        streak: h.streak,
        completedToday: h.completed_today,
        history: h.history,
    }
}

export const useHabitsStore = defineStore('habits', () => {
    const habits = ref<Habit[]>([])

    const completedTodayCount = computed(() => habits.value.filter((h) => h.completedToday).length)
    const longestStreak = computed(() => habits.value.reduce((max, h) => (h.streak > max ? h.streak : max), 0))

    async function fetchHabits() {
        const { data } = await api.get('/api/habits')
        habits.value = data.map(mapHabit)
    }

    async function addHabit(title: string) {
        if (!title.trim()) return
        const { data } = await api.post('/api/habits', { title: title.trim() })
        habits.value.push(mapHabit(data))
    }

    async function toggleToday(id: string) {
        const { data } = await api.post(`/api/habits/${id}/toggle`)
        const idx = habits.value.findIndex((h) => h.id === id)
        if (idx !== -1) habits.value[idx] = mapHabit(data)
    }

    async function removeHabit(id: string) {
        await api.delete(`/api/habits/${id}`)
        habits.value = habits.value.filter((h) => h.id !== id)
    }

    return { habits, completedTodayCount, longestStreak, fetchHabits, addHabit, toggleToday, removeHabit }
})
