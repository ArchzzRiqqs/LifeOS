import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'
import type { ScheduleEvent, ScheduleEventType } from '@/types/schedule'
import { toISODate } from '@/utils/calendar'

interface ScheduleApi {
    id: number
    title: string
    date: string
    start_time: string
    end_time: string
    type: ScheduleEventType
}

function mapEvent(e: ScheduleApi): ScheduleEvent {
    return {
        id: String(e.id),
        title: e.title,
        date: e.date,
        startTime: e.start_time,
        endTime: e.end_time,
        type: e.type,
    }
}

export const useScheduleStore = defineStore('schedule', () => {
    const events = ref<ScheduleEvent[]>([])

    const sortedEvents = computed(() =>
        [...events.value].sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime)),
    )

    const eventsByDate = computed(() => {
        const map = new Map<string, ScheduleEvent[]>()
        for (const event of sortedEvents.value) {
            const bucket = map.get(event.date) ?? []
            bucket.push(event)
            map.set(event.date, bucket)
        }
        return map
    })

    function eventsForDate(date: string): ScheduleEvent[] {
        return eventsByDate.value.get(date) ?? []
    }

    const todayEvents = computed(() => eventsForDate(toISODate(new Date())))

    async function fetchEvents() {
        const { data } = await api.get('/api/schedule')
        events.value = data.map(mapEvent)
    }

    async function addEvent(title: string, date: string, startTime: string, endTime: string, type: ScheduleEventType) {
        const { data } = await api.post('/api/schedule', {
            title,
            date,
            start_time: startTime,
            end_time: endTime,
            type,
        })
        events.value.push(mapEvent(data))
    }

    async function removeEvent(id: string) {
        await api.delete(`/api/schedule/${id}`)
        events.value = events.value.filter((e) => e.id !== id)
    }

    return { events, sortedEvents, todayEvents, eventsByDate, eventsForDate, fetchEvents, addEvent, removeEvent }
})
