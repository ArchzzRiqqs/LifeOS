<script setup lang="ts">
    import type { Component } from 'vue'

    defineProps<{
        icon: Component
        label: string
        value: string
        hint?: string
    }>()
</script>

<template>
    <div class="rounded-2xl border border-slate-200 bg-white p-5">
        <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                <component :is="icon" :size="20" />
            </div>
            <p class="text-sm text-slate-500">{{ label }}</p>
        </div>
        <p class="mt-4 font-poppins text-3xl font-bold">{{ value }}</p>
        <p v-if="hint" class="mt-1 text-xs text-emerald-500">{{ hint }}</p>
    </div>
</template>