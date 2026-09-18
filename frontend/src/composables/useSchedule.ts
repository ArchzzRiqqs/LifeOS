import { storeToRefs } from 'pinia'
import { useScheduleStore } from '@/stores/schedule.store'

export function useSchedule() {
    const store = useScheduleStore()
    const { events, sortedEvents } = storeToRefs(store)

    return { events, sortedEvents }
}