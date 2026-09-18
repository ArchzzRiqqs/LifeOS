<script setup lang="ts">
    import { Flame } from 'lucide-vue-next'
    import { useHabits } from '@/composables/useHabits'

    const { habits, toggleToday } = useHabits()

    const dayLabels = ['S', 'S', 'R', 'K', 'J', 'S', 'M']
</script>

<template>
    <div class="grid gap-6 lg:grid-cols-2">
        <div v-for="habit in habits" :key="habit.id" class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="flex items-center justify-between">
                <div>
                    <h2 class="font-poppins text-lg font-bold">{{ habit.title }}</h2>
                    <p class="mt-1 flex items-center gap-1.5 text-sm text-emerald-500">
                        <Flame :size="14" /> {{ habit.streak }} hari beruntun
                    </p>
                </div>

                <button @click="toggleToday(habit.id)" class="rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors" :class="habit.completedToday ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'">
                    {{ habit.completedToday ? 'Selesai' : 'Tandai selesai' }}
                </button>
            </div>

            <div class="mt-5 flex justify-between">
                <div v-for="(done, i) in habit.history" :key="i" class="flex flex-col items-center gap-2">
                    <div class="flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold" :class="done ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-400'">
                        <Flame v-if="done" :size="14" />
                    </div>
                    <span class="text-[10px] text-slate-400">{{ dayLabels[i] }}</span>
                </div>
            </div>
        </div>
    </div>
</template>