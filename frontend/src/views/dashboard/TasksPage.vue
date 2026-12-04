<script setup lang="ts">
    import { computed, onMounted, ref } from 'vue'
    import { CheckCircle2, Plus, Trash2 } from 'lucide-vue-next'
    import { useTasks } from '@/composables/useTasks'
    import { useConfirm } from '@/composables/useConfirm'
    import { useToast } from '@/composables/useToast'

    const { tasks, toggleTask, addTask, removeTask, fetchTasks } = useTasks()
    const confirm = useConfirm()
    const toast = useToast()

    const newTaskTitle = ref('')
    const filter = ref<'all' | 'pending' | 'done'>('all')

    onMounted(() => fetchTasks())

    const filteredTasks = computed(() => {
        if (filter.value === 'pending') return tasks.value.filter((t) => !t.done)
        if (filter.value === 'done') return tasks.value.filter((t) => t.done)
        return tasks.value
    })

    const priorityStyles: Record<string, string> = {
        high: 'bg-rose-50 text-rose-600',
        medium: 'bg-amber-50 text-amber-600',
        low: 'bg-slate-100 text-slate-500',
    }

    async function handleAdd() {
        if (!newTaskTitle.value.trim()) return
        await addTask(newTaskTitle.value)
        toast.success('Tugas ditambahkan')
        newTaskTitle.value = ''
    }

    async function handleRemove(id: string, title: string) {
        const ok = await confirm(`"${title}" akan dihapus permanen dan gak bisa dikembalikan.`, 'Hapus tugas ini?')
        if (!ok) return
        await removeTask(id)
        toast.info('Tugas dihapus')
    }
</script>

<template>
    <div class="space-y-6">
        <form class="flex gap-3" @submit.prevent="handleAdd">
            <input v-model="newTaskTitle" type="text" placeholder="Tambah tugas baru..." class="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
            <button type="submit" class="flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600">
                <Plus :size="18" /> Tambah
            </button>
        </form>

        <div class="flex gap-2">
            <button v-for="tab in (['all', 'pending', 'done'] as const)" :key="tab" @click="filter = tab" class="rounded-lg px-4 py-1.5 text-sm font-medium transition-colors" :class="filter === tab ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'">
                {{ tab === 'all' ? 'Semua' : tab === 'pending' ? 'Belum selesai' : 'Selesai' }}
            </button>
        </div>

        <div class="space-y-2">
            <div v-for="task in filteredTasks" :key="task.id" class="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                <button @click="toggleTask(task.id)" class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors" :class="task.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-300'">
                    <CheckCircle2 v-if="task.done" :size="14" />
                </button>

                <span class="flex-1 text-sm font-medium" :class="task.done && 'text-slate-400 line-through'">
                    {{ task.title }}
                </span>

                <span class="rounded-full px-2.5 py-1 text-xs font-semibold capitalize" :class="priorityStyles[task.priority]">
                    {{ task.priority }}
                </span>

                <span class="text-xs text-slate-400">{{ task.dueDate }}</span>

                <button @click="handleRemove(task.id, task.title)" class="rounded-lg p-1.5 text-slate-300 opacity-0 transition-all hover:bg-slate-50 hover:text-rose-500 group-hover:opacity-100" aria-label="Hapus tugas">
                    <Trash2 :size="16" />
                </button>
            </div>

            <p v-if="filteredTasks.length === 0" class="py-8 text-center text-sm text-slate-400">
                Tidak ada tugas di kategori ini.
            </p>
        </div>
    </div>
</template>