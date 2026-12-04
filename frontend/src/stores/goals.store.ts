import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'
import type { Goal, Milestone } from '@/types/goal'

interface GoalApi {
    id: number
    title: string
    category: string
    deadline: string | null
    milestones: { id: number; label: string; done: boolean }[]
}

function mapGoal(g: GoalApi): Goal {
    return {
        id: String(g.id),
        title: g.title,
        category: g.category,
        deadline: g.deadline ?? '',
        milestones: g.milestones.map((m) => ({ id: String(m.id), label: m.label, done: m.done })),
    }
}

export const useGoalsStore = defineStore('goals', () => {
    const goals = ref<Goal[]>([])

    function progressOf(goal: Goal) {
        if (goal.milestones.length === 0) return 0
        return Math.round((goal.milestones.filter((m) => m.done).length / goal.milestones.length) * 100)
    }

    const goalsOnTrackCount = computed(() => goals.value.filter((g) => progressOf(g) >= 50).length)

    async function fetchGoals() {
        const { data } = await api.get('/api/goals')
        goals.value = data.map(mapGoal)
    }

    async function addGoal(title: string, category: string, deadline: string, milestones: string[]) {
        const { data } = await api.post('/api/goals', {
            title,
            category,
            deadline: deadline || null,
            milestones: milestones.filter(Boolean).map((label) => ({ label })),
        })
        goals.value.unshift(mapGoal(data))
    }

    async function removeGoal(id: string) {
        await api.delete(`/api/goals/${id}`)
        goals.value = goals.value.filter((g) => g.id !== id)
    }

    async function toggleMilestone(goalId: string, milestoneId: string) {
        const { data } = await api.patch(`/api/goals/${goalId}/milestones/${milestoneId}`)
        const goal = goals.value.find((g) => g.id === goalId)
        if (!goal) return
        const m = goal.milestones.find((m) => m.id === milestoneId)
        if (m) m.done = data.done
    }

    async function addMilestone(goalId: string, label: string) {
        const { data } = await api.post(`/api/goals/${goalId}/milestones`, { label })
        const goal = goals.value.find((g) => g.id === goalId)
        if (goal) goal.milestones.push({ id: String(data.id), label: data.label, done: data.done })
    }

    return { goals, progressOf, goalsOnTrackCount, fetchGoals, addGoal, removeGoal, toggleMilestone, addMilestone }
})
