<script setup lang="ts">
    import { useTasks } from '@/composables/useTasks'
    import { useGoals } from '@/composables/useGoals'
    import { useHabits } from '@/composables/useHabits'

    const { completionRate } = useTasks()
    const { goals, goalsOnTrackCount } = useGoals()
    const { habits, longestStreak } = useHabits()

    const weeklyBars = [38, 52, 68, 58, 82, 64, 46]
    const weekLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']
</script>

<template>
    <div class="space-y-6">
        <div class="grid gap-4 sm:grid-cols-3">
            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <p class="text-xs text-slate-400">Task completion rate</p>
                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-500">{{ completionRate }}%</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <p class="text-xs text-slate-400">Goals on track</p>
                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-500">{{ goalsOnTrackCount }}/{{ goals.length }}</p>
            </div>
            <div class="rounded-2xl border border-slate-200 bg-white p-6">
                <p class="text-xs text-slate-400">Longest habit streak</p>
                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-500">{{ longestStreak }} hari</p>
            </div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="flex items-center justify-between">
                <h2 class="font-poppins text-lg font-bold">Weekly Progress</h2>
                <span class="text-xs font-bold text-emerald-500">+12.4%</span>
            </div>
            <div class="mt-8 flex h-48 items-end gap-3">
                <div v-for="(bar, i) in weeklyBars" :key="i" class="flex flex-1 flex-col items-center gap-2">
                    <div class="w-full rounded-t bg-emerald-500" :style="{ height: bar + '%', opacity: 0.35 + (i / weeklyBars.length) * 0.65 }" />
                    <span class="text-xs text-slate-400">{{ weekLabels[i] }}</span>
                </div>
            </div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 class="font-poppins text-lg font-bold">Habit Consistency</h2>
            <div class="mt-5 space-y-4">
                <div v-for="habit in habits" :key="habit.id">
                    <div class="flex items-center justify-between text-sm">
                        <span class="font-medium">{{ habit.title }}</span>
                        <span class="text-slate-400">{{ habit.history.filter(Boolean).length }}/7 hari</span>
                    </div>
                    <div class="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div class="h-full rounded-full bg-emerald-500" :style="{ width: (habit.history.filter(Boolean).length / 7) * 100 + '%' }" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>