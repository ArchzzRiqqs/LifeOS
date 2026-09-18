<script setup lang="ts">
    import { BarChart3, Calendar, CheckSquare, ChevronLeft, Flame, LayoutDashboard, Target } from 'lucide-vue-next'
    import { useRoute } from 'vue-router'
    import { useUiStore } from '@/stores/ui.store'
    import AppLogo from '@/components/AppLogo.vue'

    const uiStore = useUiStore()
    const route = useRoute()

    const navItems = [
        { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
        { to: '/dashboard/tasks', label: 'Tasks', icon: CheckSquare },
        { to: '/dashboard/goals', label: 'Goals', icon: Target },
        { to: '/dashboard/habits', label: 'Habits', icon: Flame },
        { to: '/dashboard/schedule', label: 'Schedule', icon: Calendar },
        { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
    ]

    function isActive(path: string) {
        return path === '/dashboard' ? route.path === path : route.path.startsWith(path)
    }
</script>

<template>
    <aside class="flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-[width] duration-200" :class="uiStore.sidebarCollapsed ? 'w-20' : 'w-64'">
        <div class="flex h-16 items-center px-4" :class="uiStore.sidebarCollapsed ? 'justify-center' : 'justify-between'">
            <RouterLink to="/" class="flex items-center">
                <AppLogo :size="30" :icon-only="uiStore.sidebarCollapsed" />
            </RouterLink>
        </div>

        <nav class="flex-1 space-y-1 px-3 py-4">
            <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors" :class="isActive(item.to) ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'" :title="uiStore.sidebarCollapsed ? item.label : undefined">
                <component :is="item.icon" :size="20" class="shrink-0" />
                <span v-if="!uiStore.sidebarCollapsed">{{ item.label }}</span>
            </RouterLink>
        </nav>

        <div class="border-t border-slate-100 p-3">
            <button class="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900" @click="uiStore.toggleSidebar" :aria-label="uiStore.sidebarCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'">
                <ChevronLeft :size="20" class="shrink-0 transition-transform duration-200" :class="uiStore.sidebarCollapsed && 'rotate-180'" />
                <span v-if="!uiStore.sidebarCollapsed">Ciutkan</span>
            </button>
        </div>
    </aside>
</template>