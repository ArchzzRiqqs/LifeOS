import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Goal } from '@/types/goal'

export const useGoalsStore = defineStore('goals', () => {
    const goals = ref<Goal[]>([
        {
            id: 'g1',
            title: 'Lulus tepat waktu dengan IPK stabil',
            category: 'Akademik',
            deadline: '2027-06-30',
            milestones: [
                { id: 'm1', label: 'Selesaikan proposal skripsi', done: true },
                { id: 'm2', label: 'Seminar proposal', done: true },
                { id: 'm3', label: 'Penelitian & pengumpulan data', done: false },
                { id: 'm4', label: 'Sidang akhir', done: false },
            ],
        },
        {
            id: 'g2',
            title: 'Kuasai fundamental Frontend Development',
            category: 'Karier',
            deadline: '2026-12-31',
            milestones: [
                { id: 'm5', label: 'Selesaikan kursus Vue 3', done: true },
                { id: 'm6', label: 'Bangun 3 project portofolio', done: true },
                { id: 'm7', label: 'Kontribusi ke 1 open source project', done: false },
            ],
        },
        {
            id: 'g3',
            title: 'Rutin olahraga 4x seminggu',
            category: 'Kesehatan',
            deadline: '2026-10-31',
            milestones: [
                { id: 'm8', label: 'Konsisten 2 minggu pertama', done: true },
                { id: 'm9', label: 'Konsisten 1 bulan penuh', done: false },
            ],
        },
    ])

    function progressOf(goal: Goal) {
        if (goal.milestones.length === 0) return 0
        const done = goal.milestones.filter((m) => m.done).length
        return Math.round((done / goal.milestones.length) * 100)
    }

    const goalsOnTrackCount = computed(() => goals.value.filter((g) => progressOf(g) >= 50).length)

    function toggleMilestone(goalId: string, milestoneId: string) {
        const goal = goals.value.find((g) => g.id === goalId)
        const milestone = goal?.milestones.find((m) => m.id === milestoneId)
        if (milestone) milestone.done = !milestone.done
    }

    return { goals, progressOf, goalsOnTrackCount, toggleMilestone }
})