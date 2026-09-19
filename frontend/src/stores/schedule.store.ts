import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ScheduleEvent } from '@/types/schedule'
import { addDays, toISODate } from '@/utils/calendar'

const today = new Date()
const iso = (offsetDays: number) => toISODate(addDays(today, offsetDays))

export const useScheduleStore = defineStore('schedule', () => {
    const events = ref<ScheduleEvent[]>([
        { id: 'e1', title: 'Deep work — portfolio homepage', date: iso(0), startTime: '08:00', endTime: '09:30', type: 'work' },
        { id: 'e2', title: 'Kelas Basis Data', date: iso(0), startTime: '10:00', endTime: '11:30', type: 'task' },
        { id: 'e3', title: 'Olahraga ringan', date: iso(0), startTime: '12:30', endTime: '13:00', type: 'habit' },
        { id: 'e4', title: 'Meeting kelompok tugas', date: iso(0), startTime: '14:00', endTime: '15:00', type: 'task' },
        { id: 'e5', title: 'Baca buku', date: iso(0), startTime: '20:00', endTime: '20:30', type: 'habit' },
        { id: 'e6', title: 'Waktu keluarga', date: iso(0), startTime: '19:00', endTime: '19:45', type: 'personal' },

        { id: 'e7', title: 'Submit tugas Basis Data', date: iso(1), startTime: '09:00', endTime: '09:30', type: 'task' },
        { id: 'e8', title: 'Olahraga ringan', date: iso(1), startTime: '12:30', endTime: '13:00', type: 'habit' },
        { id: 'e9', title: 'Sesi mentoring', date: iso(2), startTime: '15:00', endTime: '16:00', type: 'personal' },
        { id: 'e10', title: 'Deadline laporan mingguan', date: iso(3), startTime: '17:00', endTime: '17:30', type: 'task' },
        { id: 'e11', title: 'Ulang tahun teman', date: iso(4), startTime: '18:00', endTime: '20:00', type: 'personal' },
        { id: 'e12', title: 'Review sprint', date: iso(-2), startTime: '10:00', endTime: '11:00', type: 'work' },
        { id: 'e13', title: 'Baca buku', date: iso(-1), startTime: '20:00', endTime: '20:30', type: 'habit' },
        { id: 'e14', title: 'Sidang proposal', date: iso(7), startTime: '09:00', endTime: '10:30', type: 'task' },
    ])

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

    return { events, sortedEvents, todayEvents, eventsByDate, eventsForDate }
})