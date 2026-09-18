import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { ScheduleEvent } from '@/types/schedule'

export const useScheduleStore = defineStore('schedule', () => {
    const events = ref<ScheduleEvent[]>([
        { id: 'e1', title: 'Deep work — portfolio homepage', startTime: '08:00', endTime: '09:30', type: 'work' },
        { id: 'e2', title: 'Kelas Basis Data', startTime: '10:00', endTime: '11:30', type: 'task' },
        { id: 'e3', title: 'Olahraga ringan', startTime: '12:30', endTime: '13:00', type: 'habit' },
        { id: 'e4', title: 'Meeting kelompok tugas', startTime: '14:00', endTime: '15:00', type: 'task' },
        { id: 'e5', title: 'Baca buku', startTime: '20:00', endTime: '20:30', type: 'habit' },
        { id: 'e6', title: 'Waktu keluarga', startTime: '19:00', endTime: '19:45', type: 'personal' },
    ])

    /** Sorted view — jangan mutate array asli tiap render, cukup sort di getter. */
    const sortedEvents = computed(() =>
        [...events.value].sort((a, b) => a.startTime.localeCompare(b.startTime)),
    )

    return { events, sortedEvents }
})