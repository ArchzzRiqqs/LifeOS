import { storeToRefs } from 'pinia'
import { useTasksStore } from '@/stores/tasks.store'

export function useTasks() {
    const store = useTasksStore()
    const { tasks, completedTasks, pendingTasks, completionRate } = storeToRefs(store)

    return {
        tasks,
        completedTasks,
        pendingTasks,
        completionRate,
        fetchTasks: store.fetchTasks,
        toggleTask: store.toggleTask,
        addTask: store.addTask,
        removeTask: store.removeTask,
    }
}