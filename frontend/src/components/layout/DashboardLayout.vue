<script setup lang="ts">
    import AppSidebar from '@/components/layout/AppSidebar.vue'
    import AppTopbar from '@/components/layout/AppTopbar.vue'
</script>

<template>
    <div class="flex h-screen overflow-hidden bg-[#FAFAF9] font-sans text-slate-900 antialiased">
        <AppSidebar />

        <div class="flex flex-1 flex-col overflow-hidden">
            <AppTopbar />

            <main class="flex-1 overflow-y-auto p-6 lg:p-8">
                <RouterView />
            </main>
        </div>
    </div>
</template>