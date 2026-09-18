<script setup lang="ts">
import { useId } from 'vue'

const props = withDefaults(
    defineProps<{
        size?: number
        iconOnly?: boolean
    }>(),
    {
        size: 36,
        iconOnly: false,
    },
)

const uid = useId()
</script>

<template>
    <RouterLink to="/" class="group inline-flex items-center gap-3 transition-opacity hover:opacity-80">
        <svg viewBox="0 0 48 48" :width="props.size" :height="props.size" class="shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient :id="`leafLeft-${uid}`" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stop-color="#0F172A" />
                    <stop offset="1" stop-color="#10B981" />
                </linearGradient>
                <linearGradient :id="`leafRight-${uid}`" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0" stop-color="#34D399" />
                    <stop offset="1" stop-color="#10B981" />
                </linearGradient>
            </defs>
            <path d="M24 44C10 38 6 24 10 10c12 2 18 12 16 26 0 3-1 6-2 8Z" :fill="`url(#leafLeft-${uid})`" />
            <path d="M24 44C38 38 42 24 38 10c-12 2-18 12-16 26 0 3 1 6 2 8Z" :fill="`url(#leafRight-${uid})`" />
            <circle cx="24" cy="9" r="5" fill="#10B981" />
        </svg>

        <div v-if="!props.iconOnly" class="leading-tight">
            <div class="font-poppins text-lg font-bold">
                Life<span class="text-emerald-500">OS</span>
            </div>

            <div class="text-[10px] font-medium tracking-wide text-slate-400">
                Plan · Do · Grow
            </div>
        </div>
    </RouterLink>
</template>