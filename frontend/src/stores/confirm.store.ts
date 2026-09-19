import { defineStore } from 'pinia'
import { ref } from 'vue'

interface ConfirmRequest {
    isOpen: boolean
    title: string
    message: string
    resolver: ((value: boolean) => void) | null
}

export const useConfirmStore = defineStore('confirm', () => {
    const request = ref<ConfirmRequest>({ isOpen: false, title: '', message: '', resolver: null })

    function open(title: string, message: string): Promise<boolean> {
        request.value.isOpen = true
        request.value.title = title
        request.value.message = message
        return new Promise((resolve) => {
            request.value.resolver = resolve
        })
    }

    function respond(value: boolean) {
        request.value.resolver?.(value)
        request.value.isOpen = false
        request.value.resolver = null
    }

    return { request, open, respond }
})