<script setup lang="ts">
    import { onMounted, ref } from 'vue'
    import { Flame, Plus, Trash2 } from 'lucide-vue-next'
    import { useHabits } from '@/composables/useHabits'
    import { useConfirm } from '@/composables/useConfirm'
    import { useToast } from '@/composables/useToast'

    const { habits, fetchHabits, addHabit, toggleToday, removeHabit } = useHabits()
    const confirm = useConfirm()
    const toast = useToast()

    const newHabitTitle = ref('')

    onMounted(() => fetchHabits())

    const dayLabels = ['S', 'S', 'R', 'K', 'J', 'S', 'M']

    async function handleAdd() {
        if (!newHabitTitle.value.trim()) return
        await addHabit(newHabitTitle.value)
        toast.success('Habit ditambahkan')
        newHabitTitle.value = ''
    }

    async function handleRemove(id: string, title: string) {
        const ok = await confirm(`"${title}" akan dihapus permanen.`, 'Hapus habit ini?')
        if (!ok) return
        await removeHabit(id)
        toast.info('Habit dihapus')
    }
</script>

<template>
    <div class="space-y-6">
        <form class="flex gap-3" @submit.prevent="handleAdd">
            <input v-model="newHabitTitle" type="text" placeholder="Tambah habit baru..." class="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            <button type="submit" class="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Plus :size="18" /> Tambah
            </button>
        </form>

        <div class="grid gap-6 lg:grid-cols-2">
            <div v-for="habit in habits" :key="habit.id" class="group rounded-2xl border border-slate-200 bg-white p-6">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="font-poppins text-lg font-bold">{{ habit.title }}</h2>
                        <p class="mt-1 flex items-center gap-1.5 text-sm text-emerald-500">
                            <Flame :size="14" /> {{ habit.streak }} hari beruntun
                        </p>
                    </div>

                    <div class="flex items-center gap-2">
                        <button @click="toggleToday(habit.id)" class="rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors" :class="habit.completedToday ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'border border-slate-200 text-slate-600 hover:bg-slate-50'">
                            {{ habit.completedToday ? 'Selesai' : 'Tandai selesai' }}
                        </button>
                        <button @click="handleRemove(habit.id, habit.title)" class="rounded-lg p-2 text-slate-300 opacity-0 transition-all hover:bg-slate-50 hover:text-rose-500 group-hover:opacity-100" aria-label="Hapus habit">
                            <Trash2 :size="16" />
                        </button>
                    </div>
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

            <p v-if="habits.length === 0" class="col-span-2 py-8 text-center text-sm text-slate-400">
                Belum ada habit. Tambahkan habit pertamamu!
            </p>
        </div>
    </div>
</template>
