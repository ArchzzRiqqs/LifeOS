import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { JournalEntry, JournalMood } from '@/types/journal'
import { addDays, toISODate } from '@/utils/calendar'

const today = new Date()
const iso = (offsetDays: number) => toISODate(addDays(today, offsetDays))

export const useJournalStore = defineStore('journal', () => {
    const entries = ref<JournalEntry[]>([
        {
            id: 'j1',
            date: iso(-1),
            content: 'Hari ini cukup produktif — berhasil selesaikan 3 dari 4 tugas prioritas. Masih perlu latihan manajemen waktu buat sesi belajar malam.',
            mood: 'good',
            createdAt: `${iso(-1)}T21:15:00`,
        },
        {
            id: 'j2',
            date: iso(-3),
            content: 'Sedikit kewalahan dengan deadline yang menumpuk. Coba lebih realistis soal berapa banyak yang bisa dikerjakan dalam sehari.',
            mood: 'bad',
            createdAt: `${iso(-3)}T22:40:00`,
        },
        {
            id: 'j3',
            date: iso(-6),
            content: 'Konsisten olahraga minggu ini bikin badan lebih segar, dan itu kerasa ngaruh ke fokus kerja juga.',
            mood: 'great',
            createdAt: `${iso(-6)}T20:05:00`,
        },
    ])

    const sortedEntries = computed(() =>
        [...entries.value].sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    )

    function entryForDate(date: string): JournalEntry | undefined {
        return entries.value.find((e) => e.date === date)
    }

    const todayEntry = computed(() => entryForDate(toISODate(new Date())))

    function saveEntry(date: string, content: string, mood: JournalMood) {
        if (!content.trim()) return
        const existing = entryForDate(date)
        if (existing) {
            existing.content = content.trim()
            existing.mood = mood
        } else {
            entries.value.unshift({
                id: crypto.randomUUID(),
                date,
                content: content.trim(),
                mood,
                createdAt: new Date().toISOString(),
            })
        }
    }

    function removeEntry(id: string) {
        entries.value = entries.value.filter((e) => e.id !== id)
    }

    return { entries, sortedEntries, todayEntry, entryForDate, saveEntry, removeEntry }
})