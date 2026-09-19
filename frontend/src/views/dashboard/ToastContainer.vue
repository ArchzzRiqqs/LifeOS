<script setup lang="ts">
    import { AlertCircle, CheckCircle2, Info, X } from 'lucide-vue-next'
    import { useToastStore } from '@/stores/toast.store'
    import type { ToastVariant } from '@/stores/toast.store'

    const store = useToastStore()

    const iconMap: Record<ToastVariant, typeof CheckCircle2> = {
        success: CheckCircle2,
        error: AlertCircle,
        info: Info,
    }

    const styleMap: Record<ToastVariant, string> = {
        success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
        error: 'border-rose-200 bg-rose-50 text-rose-700',
        info: 'border-slate-200 bg-white text-slate-700',
    }
</script>

<template>
    <Teleport to="body">
        <div class="fixed bottom-6 right-6 z-100 flex w-[calc(100%-3rem)] max-w-sm flex-col gap-2">
            <TransitionGroup name="toast">
                <div v-for="toast in store.toasts" :key="toast.id" class="flex items-center gap-3 rounded-xl border p-4 shadow-lg" :class="styleMap[toast.variant]">
                    <component :is="iconMap[toast.variant]" :size="18" class="shrink-0" />
                    <p class="flex-1 text-sm font-medium">{{ toast.message }}</p>
                    <button class="shrink-0 opacity-60 transition-opacity hover:opacity-100" @click="store.dismiss(toast.id)"
                        aria-label="Tutup notifikasi">
                        <X :size="16" />
                    </button>
                </div>
            </TransitionGroup>
        </div>
    </Teleport>
</template>

<style scoped>
    .toast-enter-active,
    .toast-leave-active {
        transition: all 0.2s ease;
    }
    .toast-enter-from,
    .toast-leave-to {
        opacity: 0;
        transform: translateX(24px);
    }
</style>