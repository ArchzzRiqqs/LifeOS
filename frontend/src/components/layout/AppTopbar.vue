<script setup lang="ts">
    import { Bell, Search } from 'lucide-vue-next'
    import { useRoute } from 'vue-router'
    import { computed } from 'vue'

    const route = useRoute()

    const pageTitle = computed(() => (route.meta.title as string | undefined) ?? 'Dashboard')
</script>

<template>
    <header class="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
        <h1 class="font-poppins text-xl font-bold text-slate-900">{{ pageTitle }}</h1>

        <div class="flex items-center gap-3">
            <div class="relative hidden sm:block">
                <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="16" />
                <input type="search" placeholder="Cari..." class="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" />
            </div>

            <button class="relative rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900" aria-label="Notifikasi">
                <Bell :size="20" />
                <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
            </button>

            <div class="h-9 w-9 rounded-full bg-emerald-100 flex items-center justify-center font-poppins text-sm font-bold text-emerald-600">
                T
            </div>
        </div>
    </header>
</template>