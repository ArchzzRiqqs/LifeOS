<script setup lang="ts">
    import { ArrowLeft } from 'lucide-vue-next'
    import AppLogo from '@/components/AppLogo.vue'
</script>

<template>
    <div class="flex min-h-screen flex-col items-center justify-center bg-[#FAFAF9] px-4 text-center font-sans">
        <AppLogo :size="40" />

        <p class="mt-10 font-poppins text-7xl font-bold text-emerald-500">404</p>
        <h1 class="mt-4 font-poppins text-2xl font-bold text-slate-900">Halaman gak ditemukan</h1>
        <p class="mt-2 max-w-sm text-sm leading-6 text-slate-500">
            Halaman yang kamu cari mungkin sudah dipindah, dihapus, atau URL-nya salah ketik.
        </p>

        <RouterLink to="/" class="mt-8 inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600">
            <ArrowLeft :size="18" />
            Kembali ke beranda
        </RouterLink>
    </div>
</template>