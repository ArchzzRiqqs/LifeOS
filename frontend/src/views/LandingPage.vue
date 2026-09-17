<script setup lang="ts">
import {
    ArrowRight,
    BarChart3,
    CheckCircle2,
    Flame,
    Menu,
    Target,
    X,
} from 'lucide-vue-next'
import { ref } from 'vue'

const menuOpen = ref(false)

const features = [
    {
        icon: CheckCircle2,
        title: 'Smart Task Management',
        description: 'Atur tugas harian dengan prioritas dan deadline yang jelas.',
    },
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
        description: 'Lihat perkembangan produktivitas melalui data yang mudah dipahami.',
    },
]
</script>

<template>
    <div class="min-h-screen bg-slate-50 text-slate-900">

        <!-- Navbar -->
        <header class="fixed inset-x-0 top-0 z-50">
            <div class="mx-auto max-w-7xl px-6 pt-5 lg:px-8">
                <nav
                    class="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-3 shadow-lg shadow-slate-200/40 backdrop-blur-xl">
                    <!-- Logo -->
                    <RouterLink to="/" class="flex items-center gap-3">
                        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-white">
                            <div class="relative h-6 w-6">
                                <span class="absolute left-1 top-2 h-4 w-2.5 -rotate-12 rounded-full bg-white" />
                                <span class="absolute right-1 top-2 h-4 w-2.5 rotate-12 rounded-full bg-emerald-100" />
                                <span
                                    class="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white" />
                            </div>
                        </div>

                        <div>
                            <div class="text-lg font-bold">
                                Life<span class="text-emerald-500">OS</span>
                            </div>

                            <div class="text-[9px] font-semibold tracking-[0.25em] text-slate-400">
                                PLAN · DO · GROW
                            </div>
                        </div>
                    </RouterLink>

                    <!-- Desktop Menu -->
                    <div class="hidden items-center gap-8 md:flex">
                        <a href="#features" class="text-sm font-medium text-slate-600 hover:text-emerald-500">
                            Features
                        </a>

                        <a href="#about" class="text-sm font-medium text-slate-600 hover:text-emerald-500">
                            About
                        </a>

                        <a href="#analytics" class="text-sm font-medium text-slate-600 hover:text-emerald-500">
                            Analytics
                        </a>
                    </div>

                    <!-- CTA -->
                    <div class="hidden items-center gap-3 md:flex">
                        <RouterLink to="/login"
                            class="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-emerald-500">
                            Sign in
                        </RouterLink>

                        <RouterLink to="/register"
                            class="rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-600">
                            Get started
                        </RouterLink>
                    </div>

                    <!-- Mobile -->
                    <button class="rounded-xl border border-slate-200 p-2 md:hidden" @click="menuOpen = !menuOpen">
                        <X v-if="menuOpen" :size="20" />
                        <Menu v-else :size="20" />
                    </button>
                </nav>

                <div v-if="menuOpen" class="mt-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl md:hidden">
                    <div class="flex flex-col gap-2">
                        <a href="#features" class="rounded-xl px-4 py-3">Features</a>
                        <a href="#about" class="rounded-xl px-4 py-3">About</a>
                        <a href="#analytics" class="rounded-xl px-4 py-3">Analytics</a>

                        <RouterLink to="/login" class="rounded-xl px-4 py-3">
                            Sign in
                        </RouterLink>

                        <RouterLink to="/register"
                            class="rounded-xl bg-emerald-500 px-4 py-3 text-center font-semibold text-white">
                            Get started
                        </RouterLink>
                    </div>
                </div>
            </div>
        </header>

        <!-- Hero -->
        <main>
            <section class="relative overflow-hidden pt-36 pb-24 lg:pt-48">
                <div
                    class="absolute left-1/2 top-10 -z-10 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-200/40 blur-3xl" />

                <div class="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

                    <!-- Text -->
                    <div>
                        <div
                            class="mb-6 inline-flex items-center rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-600">
                            Personal productivity platform
                        </div>

                        <h1 class="text-5xl font-black leading-tight tracking-tight sm:text-6xl">
                            Your life,
                            <span class="block text-emerald-500">
                                better organized.
                            </span>
                        </h1>

                        <p class="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                            LifeOS brings your tasks, goals, habits, schedules, and personal
                            progress into one simple and focused workspace.
                        </p>

                        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                            <RouterLink to="/register"
                                class="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-6 py-4 font-semibold text-white shadow-xl shadow-emerald-500/20 transition hover:bg-emerald-600">
                                Start for free
                                <ArrowRight :size="18" />
                            </RouterLink>

                            <a href="#features"
                                class="rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center font-semibold text-slate-700 hover:bg-slate-50">
                                Explore features
                            </a>
                        </div>

                        <div class="mt-7 flex flex-wrap gap-5 text-sm text-slate-500">
                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" />
                                Simple setup
                            </span>

                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" />
                                Focused workflow
                            </span>

                            <span class="flex items-center gap-2">
                                <CheckCircle2 :size="16" class="text-emerald-500" />
                                Personal analytics
                            </span>
                        </div>
                    </div>

                    <!-- Dashboard Preview -->
                    <div class="relative">
                        <div class="absolute -inset-6 rounded-4xl bg-emerald-200/30 blur-3xl" />

                        <div
                            class="relative rounded-4xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-300/40">
                            <div class="flex items-center justify-between">
                                <div>
                                    <p class="text-xs text-slate-400">
                                        Monday, September 17
                                    </p>

                                    <h2 class="mt-1 text-xl font-bold">
                                        Good morning
                                    </h2>
                                </div>

                                <div class="rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-600">
                                    82% focus
                                </div>
                            </div>

                            <div class="mt-5 grid grid-cols-2 gap-4">
                                <div class="rounded-2xl bg-slate-50 p-4">
                                    <p class="text-xs text-slate-400">Tasks</p>
                                    <p class="mt-1 text-3xl font-black">8</p>
                                    <p class="mt-1 text-xs text-emerald-500">6 completed</p>
                                </div>

                                <div class="rounded-2xl bg-slate-50 p-4">
                                    <p class="text-xs text-slate-400">Habits</p>
                                    <p class="mt-1 text-3xl font-black">4/5</p>
                                    <p class="mt-1 text-xs text-emerald-500">21 day streak</p>
                                </div>
                            </div>

                            <div class="mt-4 rounded-2xl border border-slate-100 p-5">
                                <div class="flex items-center justify-between">
                                    <p class="font-bold">Today's Focus</p>
                                    <span class="text-xs text-slate-400">3 tasks</span>
                                </div>

                                <div class="mt-4 space-y-4">
                                    <div class="flex items-center gap-3">
                                        <div
                                            class="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white">
                                            <CheckCircle2 :size="13" />
                                        </div>

                                        <span class="text-sm text-slate-400 line-through">
                                            Review project requirements
                                        </span>
                                    </div>

                                    <div class="flex items-center gap-3">
                                        <div class="h-5 w-5 rounded-full border border-slate-300" />

                                        <span class="text-sm font-medium">
                                            Finish portfolio homepage
                                        </span>
                                    </div>

                                    <div class="flex items-center gap-3">
                                        <div class="h-5 w-5 rounded-full border border-slate-300" />

                                        <span class="text-sm font-medium">
                                            Practice SQL for 30 minutes
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div class="mt-4 rounded-2xl border border-slate-100 p-5">
                                <div class="flex items-center justify-between">
                                    <p class="font-bold">Weekly Progress</p>
                                    <span class="text-xs font-bold text-emerald-500">
                                        +12.4%
                                    </span>
                                </div>

                                <div class="mt-5 flex h-28 items-end gap-2">
                                    <div class="h-[38%] w-full rounded-t bg-emerald-100" />
                                    <div class="h-[52%] w-full rounded-t bg-emerald-200" />
                                    <div class="h-[68%] w-full rounded-t bg-emerald-300" />
                                    <div class="h-[58%] w-full rounded-t bg-emerald-400" />
                                    <div class="h-[82%] w-full rounded-t bg-emerald-500" />
                                    <div class="h-[64%] w-full rounded-t bg-emerald-300" />
                                    <div class="h-[46%] w-full rounded-t bg-emerald-200" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Features -->
            <section id="features" class="scroll-mt-32 bg-white py-24">
                <div class="mx-auto max-w-7xl px-6 lg:px-8">
                    <div class="mx-auto max-w-2xl text-center">
                        <p class="font-semibold text-emerald-500">
                            EVERYTHING IN ONE PLACE
                        </p>

                        <h2 class="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
                            Organize your life without the clutter.
                        </h2>

                        <p class="mt-5 text-lg text-slate-600">
                            One workspace for the things that matter every day.
                        </p>
                    </div>

                    <div class="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <article v-for="feature in features" :key="feature.title"
                            class="rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl">
                            <div
                                class="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-500">
                                <component :is="feature.icon" :size="23" />
                            </div>

                            <h3 class="mt-6 text-lg font-bold">
                                {{ feature.title }}
                            </h3>

                            <p class="mt-3 text-sm leading-6 text-slate-500">
                                {{ feature.description }}
                            </p>
                        </article>
                    </div>
                </div>
            </section>

            <!-- Analytics -->
            <section id="analytics" class="scroll-mt-32 bg-slate-950 py-24 text-white">
                <div class="mx-auto max-w-7xl px-6 lg:px-8">
                    <div class="max-w-2xl">
                        <p class="font-semibold text-emerald-400">
                            LIFE ANALYTICS
                        </p>

                        <h2 class="mt-3 text-4xl font-black sm:text-5xl">
                            Understand your progress.
                        </h2>

                        <p class="mt-5 text-lg leading-8 text-slate-400">
                            LifeOS turns your daily activities into meaningful insights
                            about your productivity and consistency.
                        </p>
                    </div>
                </div>
            </section>

            <!-- CTA -->
            <section id="about" class="py-24">
                <div class="mx-auto max-w-7xl px-6 lg:px-8">
                    <div class="rounded-4xl bg-emerald-500 px-8 py-16 text-center text-white">
                        <h2 class="text-4xl font-black sm:text-5xl">
                            Build a life that works for you.
                        </h2>

                        <p class="mx-auto mt-5 max-w-2xl text-lg text-emerald-50">
                            Plan your day, build better habits, and keep moving toward your goals.
                        </p>

                        <RouterLink to="/register"
                            class="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 font-bold text-emerald-600 transition hover:bg-emerald-50">
                            Get started
                            <ArrowRight :size="18" />
                        </RouterLink>
                    </div>
                </div>
            </section>
        </main>

        <!-- Footer -->
        <footer class="border-t border-slate-200 bg-white">
            <div
                class="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
                <div class="font-bold text-slate-900">
                    Life<span class="text-emerald-500">OS</span>
                </div>

                <div>
                    Plan · Do · Grow
                </div>
            </div>
        </footer>
    </div>
</template>