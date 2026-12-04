import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'
import type { JournalEntry, JournalMood } from '@/types/journal'
import { toISODate } from '@/utils/calendar'

interface JournalApi {
    id: number
    date: string
    content: string
    mood: JournalMood
    created_at: string
}

function mapEntry(e: JournalApi): JournalEntry {
    return {
        id: String(e.id),
        date: e.date,
        content: e.content,
        mood: e.mood,
        createdAt: e.created_at,
    }
}

export const useJournalStore = defineStore('journal', () => {
    const entries = ref<JournalEntry[]>([])

    const sortedEntries = computed(() => [...entries.value].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
    const todayEntry = computed(() => entries.value.find((e) => e.date === toISODate(new Date())))

    function entryForDate(date: string): JournalEntry | undefined {
        return entries.value.find((e) => e.date === date)
    }

    async function fetchEntries() {
        const { data } = await api.get('/api/journal')
        entries.value = data.map(mapEntry)
    }

    async function saveEntry(date: string, content: string, mood: JournalMood) {
        if (!content.trim()) return
        const { data } = await api.put('/api/journal', { date, content: content.trim(), mood })
        const mapped = mapEntry(data)
        const idx = entries.value.findIndex((e) => e.date === date)
        if (idx !== -1) entries.value[idx] = mapped
        else entries.value.unshift(mapped)
    }

    async function removeEntry(id: string) {
        await api.delete(`/api/journal/${id}`)
        entries.value = entries.value.filter((e) => e.id !== id)
    }

    return { entries, sortedEntries, todayEntry, entryForDate, fetchEntries, saveEntry, removeEntry }
})
