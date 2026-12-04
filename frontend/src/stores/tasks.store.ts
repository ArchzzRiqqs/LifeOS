import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'
import type { Task, TaskPriority } from '@/types/task'

export const useTasksStore = defineStore('tasks', () => {
    const tasks = ref<Task[]>([])

    const completedTasks = computed(() => tasks.value.filter((t) => t.done))
    const pendingTasks = computed(() => tasks.value.filter((t) => !t.done))
    const completionRate = computed(() =>
        tasks.value.length === 0 ? 0 : Math.round((completedTasks.value.length / tasks.value.length) * 100),
    )

    async function fetchTasks() {
        const { data } = await api.get('/api/tasks')
        tasks.value = data.map((t: any) => ({
            id: String(t.id),
            title: t.title,
            done: t.done,
            priority: t.priority as TaskPriority,
            dueDate: t.due_date ?? '',
        }))
    }

    async function addTask(title: string, priority: TaskPriority = 'medium', dueDate: string = new Date().toISOString().slice(0, 10)) {
        if (!title.trim()) return
        const { data } = await api.post('/api/tasks', { title: title.trim(), priority, due_date: dueDate || null })
        tasks.value.unshift({
            id: String(data.id),
            title: data.title,
            done: data.done,
            priority: data.priority,
            dueDate: data.due_date ?? '',
        })
    }

    async function toggleTask(id: string) {
        const task = tasks.value.find((t) => t.id === id)
        if (!task) return
        const { data } = await api.patch(`/api/tasks/${id}`, { done: !task.done })
        task.done = data.done
    }

    async function removeTask(id: string) {
        await api.delete(`/api/tasks/${id}`)
        tasks.value = tasks.value.filter((t) => t.id !== id)
    }

    return { tasks, completedTasks, pendingTasks, completionRate, fetchTasks, toggleTask, addTask, removeTask }
})
