<script setup lang="ts">
    import { CheckCircle2, CheckSquare, Flame, Target } from 'lucide-vue-next'
    import { useTasks } from '@/composables/useTasks'
    import { useGoals } from '@/composables/useGoals'
    import { useHabits } from '@/composables/useHabits'
    import { useSchedule } from '@/composables/useSchedule'
    import StatCard from '@/components/ui/StatCard.vue'

    const { pendingTasks, completedTasks, completionRate } = useTasks()
    const { goals, goalsOnTrackCount } = useGoals()
    const { habits, completedTodayCount, longestStreak, toggleToday } = useHabits()
    const { todayEvents } = useSchedule()

    const weeklyBars = [38, 52, 68, 58, 82, 64, 46]
</script>

<template>
    <div class="space-y-6">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard :icon="CheckSquare" label="Tugas selesai" :value="`${completedTasks.length}/${completedTasks.length + pendingTasks.length}`" :hint="`${completionRate}% completion rate`" />
            <StatCard :icon="Flame" label="Habit streak terpanjang" :value="`${longestStreak} hari`" :hint="`${completedTodayCount}/${habits.length} selesai hari ini`" />
            <StatCard :icon="Target" label="Goals on track" :value="`${goalsOnTrackCount}/${goals.length}`" />
            <StatCard :icon="CheckCircle2" label="Fokus minggu ini" value="18.5 jam" hint="+12.4% dari minggu lalu" />
        </div>

        <div class="grid gap-6 lg:grid-cols-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
                <div class="flex items-center justify-between">
                    <h2 class="font-poppins text-lg font-bold">Today's Focus</h2>
                    <RouterLink to="/dashboard/tasks" class="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
                        Lihat semua
                    </RouterLink>
                </div>

                <div class="mt-5 space-y-4">
                    <div v-for="task in pendingTasks.slice(0, 5)" :key="task.id" class="flex items-center gap-3">
                        <div class="h-5 w-5 rounded-full border border-slate-300" />
                        <span class="text-sm font-medium">{{ task.title }}</span>
                        <span class="ml-auto text-xs capitalize text-slate-400">{{ task.priority }}</span>
                    </div>
                    <p v-if="pendingTasks.length === 0" class="text-sm text-slate-400">
                        Semua tugas hari ini sudah selesai. Mantap!
                    </p>
                </div>
            </div>

            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <div class="flex items-center justify-between">
                    <h2 class="font-poppins text-lg font-bold">Weekly Progress</h2>
                    <span class="text-xs font-bold text-emerald-500">+12.4%</span>
                </div>
                <div class="mt-6 flex h-32 items-end gap-2">
                    <div v-for="(bar, i) in weeklyBars" :key="i" class="w-full rounded-t bg-emerald-500" :style="{ height: bar + '%', opacity: 0.35 + (i / weeklyBars.length) * 0.65 }" />
                </div>
            </div>
        </div>

        <div class="grid gap-6 lg:grid-cols-2">
            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 class="font-poppins text-lg font-bold">Habits Hari Ini</h2>
                <div class="mt-5 space-y-3">
                    <button v-for="habit in habits" :key="habit.id" @click="toggleToday(habit.id)" class="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-3 text-left transition-colors hover:bg-slate-50">
                        <div class="flex h-9 w-9 items-center justify-center rounded-full" :class="habit.completedToday ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'">
                            <Flame :size="16" />
                        </div>
                        <div class="flex-1">
                            <p class="text-sm font-medium">{{ habit.title }}</p>
                            <p class="text-xs text-slate-400">{{ habit.streak }} hari beruntun</p>
                        </div>
                    </button>
                </div>
            </div>

            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <h2 class="font-poppins text-lg font-bold">Jadwal Hari Ini</h2>
                <div class="mt-5 space-y-4">
                    <div v-for="event in todayEvents.slice(0, 5)" :key="event.id" class="flex gap-3">
                        <span class="w-12 shrink-0 text-xs font-semibold text-slate-400">{{ event.startTime }}</span>
                        <div class="flex-1 border-l-2 border-emerald-200 pl-3">
                            <p class="text-sm font-medium">{{ event.title }}</p>
                            <p class="text-xs capitalize text-slate-400">{{ event.type }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>