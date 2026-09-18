<script setup lang="ts">
import {
    ArrowRight,
    BarChart3,
    CheckCircle2,
    Compass,
    Flame,
    Leaf,
    Menu,
    Target,
    User,
    X,
} from 'lucide-vue-next'
import { ref } from 'vue'
import AppLogo from '@/components/AppLogo.vue'

const menuOpen = ref(false)

const secondaryFeatures = [
    {
        icon: Target,
        title: 'Goal Tracking',
        description: 'Pantau target dan milestone agar progres tetap terarah.',
    },
    {
        icon: Flame,
        title: 'Daily Habit Streaks',
        description: 'Bangun kebiasaan positif dan pertahankan konsistensi.',
    },
    {
        icon: BarChart3,
        title: 'Personal Analytics',
        description: 'Lihat perkembangan produktivitas lewat data yang mudah dipahami.',
    },
]

const todayTasks = [
    { label: 'Review project requirements', done: true },
    { label: 'Finish portfolio homepage', done: false },
    { label: 'Practice SQL for 30 minutes', done: false },
]

const weeklyBars = [38, 52, 68, 58, 82, 64, 46]

const valuePillars = [
    {
        icon: Leaf,
        title: 'Pertumbuhan',
        description: 'Setiap tugas dan kebiasaan yang kamu selesaikan adalah langkah kecil menuju versi diri yang lebih baik.',
    },
    {
        icon: User,
        title: 'Pengembangan diri',
        description: 'LifeOS bukan cuma soal produktivitas, tapi soal mengenal dan mengatur dirimu sendiri lebih baik.',
    },
    {
        icon: Compass,
        title: 'Keseimbangan',
        description: 'Hidup yang teratur bukan berarti sibuk terus — LifeOS bantu kamu fokus ke yang benar-benar penting.',
    },
]

const audiences = ['Pelajar', 'Mahasiswa', 'Pekerja', 'Siapa saja yang ingin lebih teratur']
</script>

<template>
    <div class="min-h-screen bg-[#FAFAF9] font-sans text-slate-900 antialiased">
        <header class="fixed inset-x-0 top-0 z-50">
            <div class="mx-auto max-w-350 px-6 pt-5 lg:px-8">
                <nav class="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-3 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
                    <AppLogo />

                    <div class="hidden items-center gap-8 md:flex">
                        <a href="#features" class="text-sm font-medium text-slate-600 hover:text-emerald-500">Features</a>
                        <a href="#analytics" class="text-sm font-medium text-slate-600 hover:text-emerald-500">Analytics</a>
                        <a href="#about" class="text-sm font-medium text-slate-600 hover:text-emerald-500">About</a>
                    </div>

                    <div class="hidden items-center gap-3 md:flex">
                        <RouterLink to="/login" class="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-500">
                            Sign in
                        </RouterLink>
                        <RouterLink to="/register" class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600">
                            Get started
                        </RouterLink>
                    </div>

                    <button class="rounded-xl border border-slate-200 p-2 md:hidden" @click="menuOpen = !menuOpen"
                        :aria-expanded="menuOpen" aria-label="Toggle menu">
                        <X v-if="menuOpen" :size="20" />
                        <Menu v-else :size="20" />
                    </button>
                </nav>

                <div v-if="menuOpen" class="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden">
                    <div class="flex flex-col gap-1">
                        <a href="#features" class="rounded-xl px-4 py-3 hover:bg-slate-50">Features</a>
                        <a href="#analytics" class="rounded-xl px-4 py-3 hover:bg-slate-50">Analytics</a>
                        <a href="#about" class="rounded-xl px-4 py-3 hover:bg-slate-50">About</a>
                        <RouterLink to="/login" class="rounded-xl px-4 py-3 hover:bg-slate-50">
                            Sign in
                        </RouterLink>
                        <RouterLink to="/register" class="mt-1 rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-white">
                            Get started
                        </RouterLink>
                    </div>
                </div>
            </div>
        </header>

        <main>
            <section class="relative overflow-hidden pt-36 pb-24 lg:pt-48">
                <div class="absolute left-1/2 top-10 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-100/60 blur-3xl" />
                <div class="mx-auto grid max-w-350 items-center gap-16 px-6 lg:-translate-y-16 lg:grid-cols-2 lg:px-8">
                    <div>
                        <div class="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
                            <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Plan · Do · Grow
                        </div>

                        <h1 class="font-poppins text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
                            Your life,
                            <span class="block text-emerald-500">better organized.</span>
                        </h1>

                        <p class="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                            LifeOS menyatukan tugas, target, kebiasaan, dan jadwal harianmu
                            dalam satu workspace yang fokus — tanpa aplikasi berserakan.
                        </p>

                        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                            <RouterLink to="/register" class="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-semibold text-white shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-600">
                                Start for free
                                <ArrowRight :size="18" />
                            </RouterLink>
                            <a href="#features" class="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center font-semibold text-slate-700 hover:bg-slate-50">
                                Explore features
                            </a>
                        </div>

                        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" /> Simple setup
                            </span>
                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" /> Focused workflow
                            </span>
                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" /> Personal analytics
                            </span>
                        </div>
                    </div>

                    <div class="relative">
                        <div class="absolute -inset-6 -z-10 rounded-[2.5rem] bg-emerald-100/50 blur-3xl" />
                        <div class="relative rounded-4xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-xs text-slate-400">Monday, September 17</p>
                                    <h2 class="mt-1 font-poppins text-xl font-bold">Good morning</h2>
                                </div>
                                <div class="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600">
                                    82% focus
                                </div>
                            </div>

                            <div class="mt-5 grid grid-cols-2 gap-4">
                                <div class="rounded-2xl bg-slate-50 p-4">
                                    <p class="text-xs text-slate-400">Tasks</p>
                                    <p class="mt-1 text-3xl font-bold">8</p>
                                    <p class="mt-1 text-xs text-emerald-500">6 completed</p>
                                </div>
                                <div class="rounded-2xl bg-slate-50 p-4">
                                    <p class="text-xs text-slate-400">Habits</p>
                                    <p class="mt-1 text-3xl font-bold">4/5</p>
                                    <p class="mt-1 text-xs text-emerald-500">21 day streak</p>
                                </div>
                            </div>

                            <div class="mt-4 rounded-2xl border border-slate-100 p-5">
                                <div class="flex items-center justify-between">
                                    <p class="font-semibold">Today's Focus</p>
                                    <span class="text-xs text-slate-400">3 tasks</span>
                                </div>
                                <div class="mt-4 space-y-4">
                                    <div v-for="task in todayTasks" :key="task.label" class="flex items-center gap-3">
                                        <div v-if="task.done" class="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                                            <CheckCircle2 :size="13" />
                                        </div>
                                        <div v-else class="h-5 w-5 rounded-full border border-slate-300" />
                                        <span :class="task.done ? 'text-sm text-slate-400 line-through' : 'text-sm font-medium'">
                                            {{ task.label }}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-4 rounded-2xl border border-slate-100 p-5">
                                <div class="flex items-center justify-between">
                                    <p class="font-semibold">Weekly Progress</p>
                                    <span class="text-xs font-bold text-emerald-500">+12.4%</span>
                                </div>
                                <div class="mt-5 flex h-28 items-end gap-2">
                                    <div v-for="(bar, i) in weeklyBars" :key="i" class="w-full rounded-t bg-emerald-500" :style="{ height: bar + '%', opacity: 0.35 + (i / weeklyBars.length) * 0.65 }" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="features" class="scroll-mt-32 bg-white py-24">
                <div class="mx-auto max-w-350 px-6 lg:px-8">
                    <div class="max-w-2xl">
                        <h2 class="font-poppins text-4xl font-bold tracking-tight sm:text-5xl">
                            Organize your life without the clutter.
                        </h2>
                        <p class="mt-5 text-lg text-slate-600">
                            Satu workspace untuk hal-hal yang perlu kamu urus setiap hari.
                        </p>
                    </div>

                    <div class="mt-14 grid gap-6 lg:grid-cols-3">
                        <article class="rounded-3xl border border-slate-200 bg-slate-50 p-8 lg:col-span-2">
                            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                                <CheckCircle2 :size="24" />
                            </div>
                            <h3 class="mt-6 font-poppins text-xl font-bold">Smart Task Management</h3>
                            <p class="mt-2 max-w-sm text-sm leading-6 text-slate-500">
                                Atur tugas harian dengan prioritas dan deadline yang jelas — tanpa to-do list yang
                                menumpuk tak terurus.
                            </p>

                            <div class="mt-6 space-y-2">
                                <div class="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                                    <div class="h-4 w-4 rounded-full bg-emerald-500" />
                                    <span class="text-sm font-medium">Design system review</span>
                                    <span class="ml-auto text-xs text-slate-400">High</span>
                                </div>
                                <div class="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
                                    <div class="h-4 w-4 rounded-full bg-slate-300" />
                                    <span class="text-sm font-medium">Weekly retro notes</span>
                                    <span class="ml-auto text-xs text-slate-400">Medium</span>
                                </div>
                            </div>
                        </article>

                        <article class="rounded-3xl bg-slate-900 p-8 text-white">
                            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                                <Flame :size="24" />
                            </div>
                            <h3 class="mt-6 font-poppins text-xl font-bold">Daily Habit Streaks</h3>
                            <p class="mt-2 text-sm leading-6 text-slate-400">
                                Bangun kebiasaan positif dan pertahankan konsistensi.
                            </p>
                            <p class="mt-6 font-poppins text-4xl font-bold text-emerald-400">21<span class="text-base font-medium text-slate-400"> hari</span></p>
                        </article>

                        <article v-for="feature in secondaryFeatures.filter(f => f.title !== 'Daily Habit Streaks')" :key="feature.title" class="rounded-3xl border border-slate-200 bg-white p-8 transition hover:border-emerald-200">
                            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
                                <component :is="feature.icon" :size="23" />
                            </div>
                            <h3 class="mt-6 font-poppins text-lg font-bold">{{ feature.title }}</h3>
                            <p class="mt-3 text-sm leading-6 text-slate-500">{{ feature.description }}</p>
                        </article>
                    </div>
                </div>
            </section>

            <section id="analytics" class="scroll-mt-32 bg-slate-900 py-24 text-white">
                <div class="mx-auto max-w-350 px-6 lg:px-8">
                    <div class="grid items-center gap-14 lg:grid-cols-2">
                        <div>
                            <h2 class="font-poppins text-4xl font-bold sm:text-5xl">Understand your progress.</h2>
                            <p class="mt-5 max-w-md text-lg leading-8 text-slate-400">
                                LifeOS mengubah aktivitas harianmu jadi insight yang bermakna
                                soal produktivitas dan konsistensi.
                            </p>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div class="rounded-2xl bg-white/5 p-6">
                                <p class="text-xs text-slate-400">Consistency score</p>
                                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-400">92%</p>
                            </div>
                            <div class="rounded-2xl bg-white/5 p-6">
                                <p class="text-xs text-slate-400">Goals on track</p>
                                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-400">7/9</p>
                            </div>
                            <div class="col-span-2 rounded-2xl bg-white/5 p-6">
                                <p class="text-xs text-slate-400">Focus time this week</p>
                                <p class="mt-2 font-poppins text-3xl font-bold text-emerald-400">18.5<span class="text-base font-medium text-slate-400"> jam</span></p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="about" class="scroll-mt-32 bg-white py-24">
                <div class="mx-auto max-w-350 px-6 lg:px-8">
                    <div class="grid gap-14 lg:grid-cols-2">
                        <div>
                            <div class="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600">
                                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                Tentang LifeOS
                            </div>

                            <h2 class="font-poppins text-4xl font-bold tracking-tight sm:text-5xl">
                                Satu workspace, bukan lima aplikasi berbeda.
                            </h2>

                            <p class="mt-5 text-lg leading-8 text-slate-600">
                                Kebanyakan orang pakai aplikasi terpisah untuk mencatat tugas, target,
                                kebiasaan, dan jadwal — informasi jadi tersebar dan susah dipantau.
                                LifeOS menyatukan semuanya dalam satu dashboard yang fokus, supaya
                                kamu bisa mengatur hidup tanpa harus mengatur banyak aplikasi.
                            </p>

                            <div class="mt-8">
                                <p class="text-sm font-semibold text-slate-900">Dibuat untuk</p>
                                <div class="mt-3 flex flex-wrap gap-2">
                                    <span v-for="audience in audiences" :key="audience" class="rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-600">
                                        {{ audience }}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-4">
                            <div v-for="pillar in valuePillars" :key="pillar.title" class="flex gap-4 rounded-2xl border border-slate-200 p-6">
                                <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                                    <component :is="pillar.icon" :size="20" />
                                </div>
                                <div>
                                    <h3 class="font-poppins text-base font-bold">{{ pillar.title }}</h3>
                                    <p class="mt-1 text-sm leading-6 text-slate-500">{{ pillar.description }}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>

        <footer class="border-t border-slate-200 bg-white">
            <div class="mx-auto max-w-350 px-6 py-10 lg:px-8">
                <div class="grid gap-8 md:grid-cols-3">
                    <div>
                        <div class="font-poppins text-xl font-bold text-slate-900">
                            Life<span class="text-emerald-500">OS</span>
                        </div>
                        <p class="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                            Platform sederhana untuk membantu kamu mengatur
                            tugas, jadwal, dan aktivitas sehari-hari.
                        </p>
                    </div>

                    <nav aria-label="Footer navigation">
                        <h3 class="text-sm font-semibold text-slate-900">Navigasi</h3>
                        <div class="mt-3 space-y-2 text-sm text-slate-500">
                            <RouterLink to="/" class="block hover:text-emerald-500">Beranda</RouterLink>
                            <a href="#features" class="block hover:text-emerald-500">Fitur</a>
                            <a href="#about" class="block hover:text-emerald-500">Tentang</a>
                        </div>
                    </nav>

                    <div>
                        <h3 class="text-sm font-semibold text-slate-900">Tagline</h3>
                        <p class="mt-3 text-sm text-slate-500">Plan · Do · Grow</p>
                        <p class="mt-2 text-sm text-slate-500">Organize your life. Focus on what matters.</p>
                    </div>
                </div>

                <div class="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
                    <p>© {{ new Date().getFullYear() }} LifeOS. All rights reserved.</p>
                    <p>Made with care for everyone building a better routine.</p>
                </div>
            </div>
        </footer>
    </div>
</template>