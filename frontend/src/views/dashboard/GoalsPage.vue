<script setup lang="ts">
    import { CheckCircle2 } from 'lucide-vue-next'
    import { useGoals } from '@/composables/useGoals'

    const { goals, progressOf, toggleMilestone } = useGoals()
</script>

<template>
    <div class="grid gap-6 lg:grid-cols-2">
        <div v-for="goal in goals" :key="goal.id" class="rounded-2xl border border-slate-200 bg-white p-6">
            <div class="flex items-start justify-between">
                <div>
                    <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                        {{ goal.category }}
                    </span>
                    <h2 class="mt-3 font-poppins text-lg font-bold">{{ goal.title }}</h2>
                    <p class="mt-1 text-xs text-slate-400">Target: {{ goal.deadline }}</p>
                </div>
                <span class="font-poppins text-2xl font-bold text-emerald-500">{{ progressOf(goal) }}%</span>
            </div>

            <div class="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div class="h-full rounded-full bg-emerald-500 transition-all" :style="{ width: progressOf(goal) + '%' }" />
            </div>

            <div class="mt-5 space-y-2">
                <button v-for="milestone in goal.milestones" :key="milestone.id" @click="toggleMilestone(goal.id, milestone.id)" class="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-slate-50">
                    <div class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors" :class="milestone.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'">
                        <CheckCircle2 v-if="milestone.done" :size="14" />
                    </div>
                    <span class="text-sm" :class="milestone.done ? 'text-slate-400 line-through' : 'text-slate-700'">
                        {{ milestone.label }}
                    </span>
                </button>
            </div>
        </div>
    </div>
</template>