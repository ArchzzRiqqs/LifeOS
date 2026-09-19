import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUiStore = defineStore('ui', () => {
    const sidebarCollapsed = ref(false)
    function toggleSidebar() {
        sidebarCollapsed.value = !sidebarCollapsed.value
    }

    // Mobile: sidebar jadi drawer overlay (muncul/hilang, bukan berubah lebar)
    const sidebarMobileOpen = ref(false)
    function toggleMobileSidebar() {
        sidebarMobileOpen.value = !sidebarMobileOpen.value
    }
    function closeMobileSidebar() {
        sidebarMobileOpen.value = false
    }

    return { sidebarCollapsed, toggleSidebar, sidebarMobileOpen, toggleMobileSidebar, closeMobileSidebar }
})