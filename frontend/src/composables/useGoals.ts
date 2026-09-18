import { storeToRefs } from 'pinia'
import { useGoalsStore } from '@/stores/goals.store'

export function useGoals() {
    const store = useGoalsStore()
    const { goals, goalsOnTrackCount } = storeToRefs(store)

    return {
        goals,
        goalsOnTrackCount,
        progressOf: store.progressOf,
        toggleMilestone: store.toggleMilestone,
    }
}