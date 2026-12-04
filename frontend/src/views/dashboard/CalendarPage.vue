<script setup lang="ts">
import { computed, ref } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import { useSchedule } from '@/composables/useSchedule'
import {
    MONTH_LABELS,
    WEEKDAY_LABELS,
    addDays,
    getMonthMatrix,
    getWeekDates,
    isSameDay,
    isSameMonth,
    toISODate,
} from '@/utils/calendar'

const { eventsForDate } = useSchedule()

const viewMode = ref<'month' | 'week'>('month')
const cursor = ref(new Date()) // tanggal acuan navigasi (bulan/minggu yang sedang dilihat)
const selectedDate = ref(new Date())

    const monthMatrix = computed(() => getMonthMatrix(cursor.value.getFullYear(), cursor.value.getMonth()))
    const weekDates = computed(() => getWeekDates(cursor.value))

    const headerLabel = computed(() => {
        if (viewMode.value === 'month') {
            return `${MONTH_LABELS[cursor.value.getMonth()]} ${cursor.value.getFullYear()}`
        }
        const dates = weekDates.value
        const start = dates[0]
        const end = dates[6]
        if (!start || !end) return ''
        return `${start.getDate()} — ${end.getDate()} ${MONTH_LABELS[end.getMonth()]} ${end.getFullYear()}`
    })

    function goPrev() {
        cursor.value = viewMode.value === 'month'
            ? new Date(cursor.value.getFullYear(), cursor.value.getMonth() - 1, 1)
            : addDays(cursor.value, -7)
    }

    function goNext() {
        cursor.value = viewMode.value === 'month'
            ? new Date(cursor.value.getFullYear(), cursor.value.getMonth() + 1, 1)
            : addDays(cursor.value, 7)
    }

    function goToday() {
        cursor.value = new Date()
        selectedDate.value = new Date()
    }

    function selectDate(date: Date) {
        selectedDate.value = date
    }

    const selectedDateEvents = computed(() => eventsForDate(toISODate(selectedDate.value)))
</script>

<template>
    <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center gap-2">
                <button class="rounded-lg border border-slate-200 p-2 hover:bg-slate-50" @click="goPrev" aria-label="Sebelumnya">
                    <ChevronLeft :size="18" />
                </button>
                <button class="rounded-lg border border-slate-200 p-2 hover:bg-slate-50" @click="goNext" aria-label="Berikutnya">
                    <ChevronRight :size="18" />
                </button>
                <h2 class="ml-2 font-poppins text-lg font-bold">{{ headerLabel }}</h2>
                <button class="ml-2 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50" @click="goToday">
                    Hari ini
                </button>
            </div>

            <div class="flex rounded-lg border border-slate-200 p-0.5">
                <button v-for="mode in (['month', 'week'] as const)" :key="mode" @click="viewMode = mode" class="rounded-md px-3 py-1.5 text-sm font-medium transition-colors" :class="viewMode === mode ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'">
                    {{ mode === 'month' ? 'Bulan' : 'Minggu' }}
                </button>
            </div>
        </div>

        <div class="grid gap-6 lg:grid-cols-3">
            <div v-if="viewMode === 'month'" class="rounded-2xl border border-slate-200 bg-white p-4 lg:col-span-2">
                <div class="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400">
                    <span v-for="label in WEEKDAY_LABELS" :key="label">{{ label }}</span>
                </div>
                <div class="mt-2 grid grid-cols-7 gap-1">
                    <button v-for="date in monthMatrix" :key="date.toISOString()" @click="selectDate(date)" class="flex h-20 flex-col items-start rounded-xl p-2 text-left transition-colors" :class="[
                            isSameDay(date, selectedDate) ? 'bg-emerald-500 text-white' : 'hover:bg-slate-50',
                            !isSameMonth(date, cursor) && !isSameDay(date, selectedDate) && 'text-slate-300',
                        ]">
                        <span class="text-sm font-semibold" :class="isSameDay(date, new Date()) && !isSameDay(date, selectedDate) && 'text-emerald-500'">
                            {{ date.getDate() }}
                        </span>
                        <span v-if="eventsForDate(toISODate(date)).length > 0" class="mt-auto text-[10px] font-medium"
                            :class="isSameDay(date, selectedDate) ? 'text-emerald-50' : 'text-emerald-500'">
                            {{ eventsForDate(toISODate(date)).length }} agenda
                        </span>
                    </button>
                </div>
            </div>

            <div v-else class="space-y-2 lg:col-span-2">
                <button v-for="date in weekDates" :key="date.toISOString()" @click="selectDate(date)" class="flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-colors" :class="isSameDay(date, selectedDate) ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-white hover:bg-slate-50'">
                    <div class="w-14 shrink-0 text-center">
                        <p class="text-xs font-semibold text-slate-400">{{ WEEKDAY_LABELS[(date.getDay() + 6) % 7] }}</p>
                        <p class="font-poppins text-xl font-bold">{{ date.getDate() }}</p>
                    </div>
                    <div class="flex-1 space-y-1">
                        <p v-if="eventsForDate(toISODate(date)).length === 0" class="text-sm text-slate-400">Tidak ada agenda</p>
                        <p v-for="event in eventsForDate(toISODate(date))" :key="event.id" class="text-sm">
                            <span class="font-semibold text-slate-600">{{ event.startTime }}</span>
                            <span class="text-slate-500"> — {{ event.title }}</span>
                        </p>
                    </div>
                </button>
            </div>

            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 class="font-poppins text-base font-bold">
                    {{ selectedDate.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }) }}
                </h3>
                <div class="mt-4 space-y-3">
                    <div v-for="event in selectedDateEvents" :key="event.id" class="rounded-xl border border-slate-100 p-3">
                        <p class="text-xs font-semibold text-slate-400">{{ event.startTime }} – {{ event.endTime }}</p>
                        <p class="mt-1 text-sm font-medium">{{ event.title }}</p>
                    </div>
                    <p v-if="selectedDateEvents.length === 0" class="text-sm text-slate-400">
                        Belum ada agenda di tanggal ini.
                    </p>
                </div>
            </div>
        </div>
    </div>
</template>