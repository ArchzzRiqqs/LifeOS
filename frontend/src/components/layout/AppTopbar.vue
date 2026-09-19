<script setup lang="ts">
    import { Bell, LogOut, Menu, Search } from 'lucide-vue-next'
    import { useRoute, useRouter } from 'vue-router'
    import { computed } from 'vue'
    import { useAuth } from '@/composables/useAuth'
    import { useConfirm } from '@/composables/useConfirm'
    import { useUiStore } from '@/stores/ui.store'

    const route = useRoute()
    const router = useRouter()
    const { user, logout } = useAuth()
    const confirm = useConfirm()
    const uiStore = useUiStore()

    const pageTitle = computed(() => (route.meta.title as string | undefined) ?? 'Dashboard')

    async function handleLogout() {
        const ok = await confirm('Kamu akan keluar dari akun LifeOS di perangkat ini.', 'Keluar dari akun?')
        if (!ok) return
        logout()
        router.push({ name: 'login' })
    }
</script>

<template>
    <header class="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
        <div class="flex items-center gap-3">
            <button class="rounded-xl border border-slate-200 p-2 text-slate-600 lg:hidden" @click="uiStore.toggleMobileSidebar"
                aria-label="Buka menu">
                <Menu :size="20" />
            </button>
            <h1 class="font-poppins text-lg font-bold text-slate-900 sm:text-xl">{{ pageTitle }}</h1>
        </div>

        <div class="flex items-center gap-2 sm:gap-3">
            <div class="relative hidden sm:block">
                <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" :size="16" />
                <input type="search" placeholder="Cari..." class="w-56 rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" />
            </div>

            <button class="relative rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900" aria-label="Notifikasi">
                <Bell :size="20" />
                <span class="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-500" />
            </button>

            <RouterLink to="/dashboard/profile" class="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-poppins text-sm font-bold text-emerald-600" :title="user?.name">
                {{ (user?.name ?? '?').charAt(0).toUpperCase() }}
            </RouterLink>

            <button class="rounded-xl p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600" @click="handleLogout" aria-label="Keluar dari akun" title="Keluar">
                <LogOut :size="18" />
            </button>
        </div>
    </header>
</template>