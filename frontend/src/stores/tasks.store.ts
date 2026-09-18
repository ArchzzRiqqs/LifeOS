import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import type { Task, TaskPriority } from '@/types/task'

export const useTasksStore = defineStore('tasks', () => {
    const tasks = ref<Task[]>([
        { id: 't1', title: 'Review project requirements', done: true, priority: 'high', dueDate: '2026-09-18' },
        { id: 't2', title: 'Finish portfolio homepage', done: false, priority: 'high', dueDate: '2026-09-18' },
        { id: 't3', title: 'Practice SQL for 30 minutes', done: false, priority: 'medium', dueDate: '2026-09-18' },
        { id: 't4', title: 'Design system review', done: false, priority: 'high', dueDate: '2026-09-19' },
        { id: 't5', title: 'Weekly retro notes', done: false, priority: 'medium', dueDate: '2026-09-19' },
        { id: 't6', title: 'Reply to client email', done: true, priority: 'low', dueDate: '2026-09-17' },
    ])

    const completedTasks = computed(() => tasks.value.filter((t) => t.done))
    const pendingTasks = computed(() => tasks.value.filter((t) => !t.done))
    const completionRate = computed(() =>
        tasks.value.length === 0 ? 0 : Math.round((completedTasks.value.length / tasks.value.length) * 100),
    )

    function toggleTask(id: string) {
        const task = tasks.value.find((t) => t.id === id)
        if (task) task.done = !task.done
    }

    function addTask(title: string, priority: TaskPriority = 'medium', dueDate: string = new Date().toISOString().slice(0, 10)) {
        if (!title.trim()) return
        tasks.value.unshift({
            id: crypto.randomUUID(),
            title: title.trim(),
            done: false,
            priority,
            dueDate,
        })
    }

    function removeTask(id: string) {
        tasks.value = tasks.value.filter((t) => t.id !== id)
    }

    return { tasks, completedTasks, pendingTasks, completionRate, toggleTask, addTask, removeTask }
})