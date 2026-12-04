<script setup lang="ts">
    import { onMounted, ref } from 'vue'
    import { CheckCircle2, Plus, Trash2 } from 'lucide-vue-next'
    import { useGoals } from '@/composables/useGoals'
    import { useConfirm } from '@/composables/useConfirm'
    import { useToast } from '@/composables/useToast'

    const { goals, progressOf, fetchGoals, addGoal, removeGoal, toggleMilestone } = useGoals()
    const confirm = useConfirm()
    const toast = useToast()

    onMounted(() => fetchGoals())

    const showForm = ref(false)
    const newTitle = ref('')
    const newCategory = ref('')
    const newDeadline = ref('')
    const newMilestones = ref([''])

    function addMilestoneField() {
        newMilestones.value.push('')
    }

    async function handleAdd() {
        if (!newTitle.value.trim()) return
        await addGoal(newTitle.value, newCategory.value, newDeadline.value, newMilestones.value)
        toast.success('Goal ditambahkan')
        showForm.value = false
        newTitle.value = ''
        newCategory.value = ''
        newDeadline.value = ''
        newMilestones.value = ['']
    }

    async function handleRemove(id: string, title: string) {
        const ok = await confirm(`"${title}" akan dihapus permanen.`, 'Hapus goal ini?')
        if (!ok) return
        await removeGoal(id)
        toast.info('Goal dihapus')
    }
</script>

<template>
    <div class="space-y-6">
        <div class="flex justify-end">
            <button @click="showForm = !showForm" class="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Plus :size="18" /> Tambah Goal
            </button>
        </div>

        <div v-if="showForm" class="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <input v-model="newTitle" type="text" placeholder="Judul goal..." class="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            <div class="flex gap-3">
                <input v-model="newCategory" type="text" placeholder="Kategori (misal: Karier)" class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                <input v-model="newDeadline" type="date" class="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            </div>
            <div class="space-y-2">
                <p class="text-xs font-semibold text-slate-500">Milestones</p>
                <div v-for="(_, i) in newMilestones" :key="i" class="flex gap-2">
                    <input v-model="newMilestones[i]" type="text" :placeholder="`Milestone ${i + 1}`" class="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                </div>
                <button @click="addMilestoneField" type="button" class="text-xs text-emerald-500 hover:underline">+ Tambah milestone</button>
            </div>
            <div class="flex justify-end gap-3">
                <button @click="showForm = false" class="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Batal</button>
                <button @click="handleAdd" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-600">Simpan</button>
            </div>
        </div>

        <div class="grid gap-6 lg:grid-cols-2">
            <div v-for="goal in goals" :key="goal.id" class="group rounded-2xl border border-slate-200 bg-white p-6">
                <div class="flex items-start justify-between">
                    <div>
                        <span class="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                            {{ goal.category || 'Umum' }}
                        </span>
                        <h2 class="mt-3 font-poppins text-lg font-bold">{{ goal.title }}</h2>
                        <p v-if="goal.deadline" class="mt-1 text-xs text-slate-400">Target: {{ goal.deadline }}</p>
                    </div>
                    <div class="flex items-center gap-2">
                        <span class="font-poppins text-2xl font-bold text-emerald-500">{{ progressOf(goal) }}%</span>
                        <button @click="handleRemove(goal.id, goal.title)" class="rounded-lg p-1.5 text-slate-300 opacity-0 transition-all hover:bg-slate-50 hover:text-rose-500 group-hover:opacity-100" aria-label="Hapus goal">
                            <Trash2 :size="16" />
                        </button>
                    </div>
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
                    <p v-if="goal.milestones.length === 0" class="text-xs text-slate-400 px-2">Belum ada milestone.</p>
                </div>
            </div>

            <p v-if="goals.length === 0" class="col-span-2 py-8 text-center text-sm text-slate-400">
                Belum ada goal. Tambahkan goal pertamamu!
            </p>
        </div>
    </div>
</template>
