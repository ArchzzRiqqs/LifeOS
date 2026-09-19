import { defineStore } from 'pinia'
import { ref } from 'vue'

export type ToastVariant = 'success' | 'error' | 'info'

export interface ToastItem {
    id: string
    message: string
    variant: ToastVariant
}

export const useToastStore = defineStore('toast', () => {
    const toasts = ref<ToastItem[]>([])

    function push(message: string, variant: ToastVariant = 'info', duration = 3000) {
        const id = crypto.randomUUID()
        toasts.value.push({ id, message, variant })
        setTimeout(() => dismiss(id), duration)
    }

    function dismiss(id: string) {
        toasts.value = toasts.value.filter((t) => t.id !== id)
    }

    return { toasts, push, dismiss }
})