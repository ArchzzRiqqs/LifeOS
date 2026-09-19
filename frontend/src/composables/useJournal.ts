import { storeToRefs } from 'pinia'
import { useJournalStore } from '@/stores/journal.store'

export function useJournal() {
    const store = useJournalStore()
    const { entries, sortedEntries, todayEntry } = storeToRefs(store)

    return {
        entries,
        sortedEntries,
        todayEntry,
        entryForDate: store.entryForDate,
        saveEntry: store.saveEntry,
        removeEntry: store.removeEntry,
    }
}