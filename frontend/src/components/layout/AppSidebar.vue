<script setup lang="ts">
    import { BarChart3, BookOpen, Calendar, CalendarDays, CheckSquare, ChevronLeft, Flame, LayoutDashboard, Target, User } from 'lucide-vue-next'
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
        { to: '/dashboard/calendar', label: 'Calendar', icon: CalendarDays },
        { to: '/dashboard/journal', label: 'Journal', icon: BookOpen },
        { to: '/dashboard/analytics', label: 'Analytics', icon: BarChart3 },
        { to: '/dashboard/profile', label: 'Profile', icon: User },
    ]

    function isActive(path: string) {
        return path === '/dashboard' ? route.path === path : route.path.startsWith(path)
    }

    function handleNavClick() {
        uiStore.closeMobileSidebar()
    }
</script>

<template>
    <div v-if="uiStore.sidebarMobileOpen" class="fixed inset-0 z-30 bg-slate-900/40 lg:hidden" @click="uiStore.closeMobileSidebar" />
    <aside class="fixed inset-y-0 left-0 z-40 flex h-screen shrink-0 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:static lg:z-auto lg:translate-x-0 lg:transition-[width]" :class="[uiStore.sidebarMobileOpen ? 'translate-x-0' : '-translate-x-full', uiStore.sidebarCollapsed ? 'w-64 lg:w-20' : 'w-64',]">
        <div class="flex h-16 items-center px-4" :class="uiStore.sidebarCollapsed ? 'justify-between lg:justify-center' : 'justify-between'">
            <AppLogo v-if="!uiStore.sidebarCollapsed" :size="30" />
            <RouterLink v-else to="/" class="flex h-8 w-8 items-center justify-center lg:mx-auto">
                <span class="h-8 w-8 rounded-lg bg-emerald-500 lg:block" :class="!uiStore.sidebarCollapsed && 'hidden'" />
            </RouterLink>
        </div>

        <nav class="flex-1 space-y-1 overflow-y-auto px-3 py-4">
            <RouterLink v-for="item in navItems" :key="item.to" :to="item.to" @click="handleNavClick" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors" :class="isActive(item.to) ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'" :title="uiStore.sidebarCollapsed ? item.label : undefined">
                <component :is="item.icon" :size="20" class="shrink-0" />
                <span :class="uiStore.sidebarCollapsed && 'lg:hidden'">{{ item.label }}</span>
            </RouterLink>
        </nav>

        <div class="border-t border-slate-100 p-3">
            <button class="hidden w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 lg:flex" @click="uiStore.toggleSidebar" :aria-label="uiStore.sidebarCollapsed ? 'Perluas sidebar' : 'Ciutkan sidebar'">
                <ChevronLeft :size="20" class="shrink-0 transition-transform duration-200"
                    :class="uiStore.sidebarCollapsed && 'rotate-180'" />
                <span :class="uiStore.sidebarCollapsed && 'lg:hidden'">Ciutkan</span>
            </button>
        </div>
    </aside>
</template>