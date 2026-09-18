<script setup lang="ts">
    import { useSchedule } from '@/composables/useSchedule'
    import type { ScheduleEventType } from '@/types/schedule'

    const { sortedEvents } = useSchedule()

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
</script>

<template>
    <div class="rounded-2xl border border-slate-200 bg-white p-6">
        <h2 class="font-poppins text-lg font-bold">Jadwal Hari Ini</h2>

        <div class="mt-6 space-y-1">
            <div v-for="event in sortedEvents" :key="event.id" class="flex gap-4 py-3">
                <div class="w-20 shrink-0 text-sm font-semibold text-slate-500">
                    {{ event.startTime }}
                    <span class="block text-xs font-normal text-slate-400">{{ event.endTime }}</span>
                </div>

                <div class="relative flex-1 border-l-2 border-slate-100 pb-1 pl-4">
                    <span class="absolute -left-1.75 top-1 h-3 w-3 rounded-full border-2 border-white" :class="typeStyles[event.type]" />
                    <p class="text-sm font-medium">{{ event.title }}</p>
                    <span class="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold" :class="typeStyles[event.type]">
                        {{ typeLabels[event.type] }}
                    </span>
                </div>
            </div>

            <p v-if="sortedEvents.length === 0" class="py-8 text-center text-sm text-slate-400">
                Belum ada jadwal hari ini.
            </p>
        </div>
    </div>
</template>