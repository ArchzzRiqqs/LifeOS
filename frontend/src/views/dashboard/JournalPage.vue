<script setup lang="ts">
    import { computed, onMounted, ref, watch } from 'vue'
    import { Trash2 } from 'lucide-vue-next'
    import { useJournal } from '@/composables/useJournal'
    import { useConfirm } from '@/composables/useConfirm'
    import { useToast } from '@/composables/useToast'
    import { MOOD_LABELS, type JournalMood } from '@/types/journal'
    import { toISODate } from '@/utils/calendar'

    const { sortedEntries, todayEntry, fetchEntries, saveEntry, removeEntry } = useJournal()
    const confirm = useConfirm()
    const toast = useToast()

    onMounted(() => fetchEntries())

    const todayIso = toISODate(new Date())
    const content = ref(todayEntry.value?.content ?? '')
    const mood = ref<JournalMood>(todayEntry.value?.mood ?? 'okay')

    const moodOptions: JournalMood[] = ['great', 'good', 'okay', 'bad', 'terrible']
    const moodEmoji: Record<JournalMood, string> = {
        great: '😄',
        good: '🙂',
        okay: '😐',
        bad: '🙁',
        terrible: '😞',
    }

    const isSaved = computed(() => content.value.trim() === (todayEntry.value?.content ?? '') && content.value.trim() !== '')

    async function handleSave() {
        await saveEntry(todayIso, content.value, mood.value)
        toast.success('Jurnal tersimpan')
    }

    async function handleRemove(id: string) {
        const ok = await confirm('Entry jurnal ini akan dihapus permanen.', 'Hapus entry ini?')
        if (!ok) return
        await removeEntry(id)
        toast.info('Entry dihapus')
    }

    watch(todayEntry, (entry) => {
        if (entry) {
            content.value = entry.content
            mood.value = entry.mood
        }
    })
</script>

<template>
    <div class="grid gap-6 lg:grid-cols-3">
        <div class="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
            <h2 class="font-poppins text-lg font-bold">Jurnal Hari Ini</h2>
            <p class="mt-1 text-sm text-slate-400">
                {{ new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) }}
            </p>

            <div class="mt-5">
                <p class="mb-2 text-sm font-semibold text-slate-700">Gimana perasaanmu hari ini?</p>
                <div class="flex gap-2">
                    <button v-for="m in moodOptions" :key="m" @click="mood = m" class="flex flex-1 flex-col items-center gap-1 rounded-xl border p-3 text-2xl transition-colors" :class="mood === m ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:bg-slate-50'">
                        <span>{{ moodEmoji[m] }}</span>
                        <span class="text-[10px] font-medium text-slate-500">{{ MOOD_LABELS[m] }}</span>
                    </button>
                </div>
            </div>

            <textarea v-model="content" rows="8" placeholder="Tulis apa yang kamu rasakan atau apa yang terjadi hari ini..." class="mt-5 w-full resize-none rounded-xl border border-slate-200 bg-white p-4 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />

            <div class="mt-4 flex items-center justify-between">
                <p class="text-xs text-slate-400">{{ content.length }} karakter</p>
                <button @click="handleSave" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600">
                    {{ isSaved ? 'Tersimpan ✓' : 'Simpan Jurnal' }}
                </button>
            </div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 class="font-poppins text-lg font-bold">Riwayat</h2>
            <div class="mt-4 space-y-3">
                <div v-for="entry in sortedEntries" :key="entry.id" class="group rounded-xl border border-slate-100 p-3">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <p class="text-xs font-semibold text-slate-400">
                                {{ new Date(entry.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) }}
                                <span class="ml-1">{{ moodEmoji[entry.mood] }}</span>
                            </p>
                            <p class="mt-1 line-clamp-2 text-sm text-slate-600">{{ entry.content }}</p>
                        </div>
                        <button @click="handleRemove(entry.id)" class="shrink-0 rounded-lg p-1 text-slate-300 opacity-0 transition-all hover:text-rose-500 group-hover:opacity-100" aria-label="Hapus entry">
                            <Trash2 :size="14" />
                        </button>
                    </div>
                </div>
                <p v-if="sortedEntries.length === 0" class="text-sm text-slate-400">Belum ada jurnal tersimpan.</p>
            </div>
        </div>
    </div>
</template>