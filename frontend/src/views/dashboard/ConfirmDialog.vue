<script setup lang="ts">
    import { useConfirmStore } from '@/stores/confirm.store'

    const store = useConfirmStore()
</script>

<template>
    <Teleport to="body">
        <Transition name="fade">
            <div v-if="store.request.isOpen" class="fixed inset-0 z-110 flex items-center justify-center bg-slate-900/40 p-4" @click.self="store.respond(false)">
                <div class="w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
                    <h3 class="font-poppins text-lg font-bold text-slate-900">{{ store.request.title }}</h3>
                    <p class="mt-2 text-sm leading-6 text-slate-500">{{ store.request.message }}</p>

                    <div class="mt-6 flex justify-end gap-3">
                        <button class="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                            @click="store.respond(false)">
                            Batal
                        </button>
                        <button class="rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                            @click="store.respond(true)">
                            Ya, lanjutkan
                        </button>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
    .fade-enter-active,
    .fade-leave-active {
        transition: opacity 0.15s ease;
    }
    .fade-enter-from,
    .fade-leave-to {
        opacity: 0;
    }
</style>