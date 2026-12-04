import { storeToRefs } from 'pinia'
import { useScheduleStore } from '@/stores/schedule.store'

export function useSchedule() {
    const store = useScheduleStore()
    const { events, sortedEvents, todayEvents, eventsByDate } = storeToRefs(store)

    return {
        events,
        sortedEvents,
        todayEvents,
        eventsByDate,
        eventsForDate: store.eventsForDate,
        fetchEvents: store.fetchEvents,
        addEvent: store.addEvent,
        removeEvent: store.removeEvent,
    }
}
