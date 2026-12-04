<script setup lang="ts">
    import { onMounted, ref } from 'vue'
    import { Plus, Trash2 } from 'lucide-vue-next'
    import { useSchedule } from '@/composables/useSchedule'
    import { useConfirm } from '@/composables/useConfirm'
    import { useToast } from '@/composables/useToast'
    import type { ScheduleEventType } from '@/types/schedule'
    import { toISODate } from '@/utils/calendar'

    const { todayEvents, fetchEvents, addEvent, removeEvent } = useSchedule()
    const confirm = useConfirm()
    const toast = useToast()

    onMounted(() => fetchEvents())

    const showForm = ref(false)
    const newTitle = ref('')
    const newDate = ref(toISODate(new Date()))
    const newStartTime = ref('08:00')
    const newEndTime = ref('09:00')
    const newType = ref<ScheduleEventType>('personal')

    const typeOptions: ScheduleEventType[] = ['task', 'habit', 'personal', 'work']
    const typeStyles: Record<ScheduleEventType, string> = {
        work: 'bg-slate-900 text-white',
        task: 'bg-emerald-500 text-white',
        habit: 'bg-amber-400 text-white',
        personal: 'bg-sky-400 text-white',
    }
    const typeLabels: Record<ScheduleEventType, string> = {
        work: 'Kerja',
        task: 'Tugas',
        habit: 'Habit',
        personal: 'Personal',
    }

    async function handleAdd() {
        if (!newTitle.value.trim()) return
        await addEvent(newTitle.value, newDate.value, newStartTime.value, newEndTime.value, newType.value)
        toast.success('Event ditambahkan')
        showForm.value = false
        newTitle.value = ''
        newDate.value = toISODate(new Date())
        newStartTime.value = '08:00'
        newEndTime.value = '09:00'
        newType.value = 'personal'
    }

    async function handleRemove(id: string, title: string) {
        const ok = await confirm(`"${title}" akan dihapus permanen.`, 'Hapus event ini?')
        if (!ok) return
        await removeEvent(id)
        toast.info('Event dihapus')
    }
</script>

<template>
    <div class="space-y-6">
        <div class="flex justify-end">
            <button @click="showForm = !showForm" class="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Plus :size="18" /> Tambah Event
            </button>
        </div>

        <div v-if="showForm" class="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <input v-model="newTitle" type="text" placeholder="Judul event..." class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            <div class="flex gap-3">
                <input v-model="newDate" type="date" class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                <input v-model="newStartTime" type="time" class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                <input v-model="newEndTime" type="time" class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            </div>
            <div class="flex gap-2">
                <button v-for="t in typeOptions" :key="t" @click="newType = t" class="rounded-lg px-3 py-1.5 text-xs font-semibold transition-opacity" :class="[typeStyles[t], newType !== t && 'opacity-40']">
                    {{ typeLabels[t] }}
                </button>
            </div>
            <div class="flex justify-end gap-3">
                <button @click="showForm = false" class="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Batal</button>
                <button @click="handleAdd" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600">Simpan</button>
            </div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 class="font-poppins text-lg font-bold">Jadwal Hari Ini</h2>

            <div class="mt-6 space-y-1">
                <div v-for="event in todayEvents" :key="event.id" class="group flex gap-4 py-3">
                    <div class="w-20 shrink-0 text-sm font-semibold text-slate-500">
                        {{ event.startTime }}
                        <span class="block text-xs font-normal text-slate-400">{{ event.endTime }}</span>
                    </div>

                    <div class="relative flex-1 border-l-2 border-slate-100 pb-1 pl-4">
                        <span class="absolute -left-1.5 top-1 h-3 w-3 rounded-full border-2 border-white" :class="typeStyles[event.type]" />
                        <p class="text-sm font-medium">{{ event.title }}</p>
                        <span class="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold" :class="typeStyles[event.type]">
                            {{ typeLabels[event.type] }}
                        </span>
                    </div>

                    <button @click="handleRemove(event.id, event.title)" class="self-start rounded-lg p-1.5 text-slate-300 opacity-0 transition-all hover:bg-slate-50 hover:text-rose-500 group-hover:opacity-100" aria-label="Hapus event">
                        <Trash2 :size="16" />
                    </button>
                </div>

                <p v-if="todayEvents.length === 0" class="py-8 text-center text-sm text-slate-400">
                    Belum ada jadwal hari ini.
                </p>
            </div>
        </div>
    </div>
</template>
