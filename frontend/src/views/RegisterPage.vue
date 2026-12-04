<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Eye, EyeOff, ArrowLeft, Mail, Lock, User, Loader2 } from 'lucide-vue-next'
import AppLogo from '@/components/AppLogo.vue'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { register } = useAuth()

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeTerms = ref(false)
const loading = ref(false)
const apiError = ref('')

const errors = ref<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
    agreeTerms?: string
}>({})

function validate(): boolean {
    errors.value = {}
    apiError.value = ''

    if (!name.value.trim()) errors.value.name = 'Nama wajib diisi'

    if (!email.value.trim()) {
        errors.value.email = 'Email wajib diisi'
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        errors.value.email = 'Format email tidak valid'
    }

    if (!password.value) {
        errors.value.password = 'Password wajib diisi'
    } else if (password.value.length < 8) {
        errors.value.password = 'Password minimal 8 karakter'
    }

    if (password.value && confirmPassword.value !== password.value) {
        errors.value.confirmPassword = 'Konfirmasi password tidak cocok'
    }

    if (!agreeTerms.value) {
        errors.value.agreeTerms = 'Kamu harus menyetujui Syarat & Ketentuan'
    }

    return Object.keys(errors.value).length === 0
}

async function handleSubmit() {
    if (!validate() || loading.value) return

    loading.value = true
    apiError.value = ''

    try {
        await register(name.value.trim(), email.value, password.value)
        router.push({ name: 'dashboard-overview' })
    } catch (err: unknown) {
        const status = (err as { response?: { status?: number; data?: { detail?: string } } })?.response?.status
        const detail = (err as { response?: { status?: number; data?: { detail?: string } } })?.response?.data?.detail

        if (status === 409) {
            apiError.value = 'Email ini sudah terdaftar. Coba masuk atau gunakan email lain.'
        } else if (typeof detail === 'string') {
            apiError.value = detail
        } else {
            apiError.value = 'Terjadi kesalahan. Coba lagi.'
        }
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="relative min-h-screen bg-[#FAFAF9] font-sans text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <div class="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div class="absolute top-[-20%] left-1/2 -translate-x-1/2 w-200 h-150 bg-emerald-200/30 rounded-full blur-[100px] opacity-60" />
            <div class="absolute top-[10%] right-[10%] w-125 h-125 bg-teal-100/40 rounded-full blur-[80px] opacity-50" />
            <div class="absolute bottom-[-20%] left-[10%] w-150 h-150 bg-emerald-100/40 rounded-full blur-[90px] opacity-50" />
        </div>

        <header class="absolute inset-x-0 top-0 z-10">
            <div class="mx-auto max-w-7xl px-6 py-5 lg:px-8">
                <AppLogo />
            </div>
        </header>

        <main class="flex min-h-screen items-center justify-center px-4 pb-12 pt-32 sm:px-6 lg:px-8">
            <div class="w-full max-w-md">
                <div class="relative rounded-3xl border border-white/60 bg-white/80 p-8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] backdrop-blur-xl sm:p-10">
                    <div class="absolute inset-x-0 top-0 h-px rounded-t-3xl bg-linear-to-r from-transparent via-emerald-500/30 to-transparent" />

                    <div class="text-center">
                        <h1 class="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Buat akun baru
                        </h1>
                        <p class="mt-2 text-sm text-slate-500">
                            Mulai atur tugas, target, dan kebiasaanmu dengan LifeOS.
                        </p>
                    </div>

                    <!-- API Error Banner -->
                    <div v-if="apiError" class="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                        <span class="mt-0.5 shrink-0 text-rose-500">⚠</span>
                        <span>{{ apiError }}</span>
                    </div>

                    <form class="mt-6 space-y-5" @submit.prevent="handleSubmit" novalidate>
                        <!-- Name -->
                        <div>
                            <label for="name" class="mb-1.5 block text-sm font-semibold text-slate-700">Nama lengkap</label>
                            <div class="relative">
                                <User class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                                <input
                                    id="name"
                                    v-model="name"
                                    type="text"
                                    placeholder="Nama kamu"
                                    autocomplete="name"
                                    :disabled="loading"
                                    class="w-full rounded-xl border bg-white px-4 py-3 pl-11 text-sm outline-none transition-all placeholder:text-slate-400 focus:ring-4 disabled:opacity-60"
                                    :class="errors.name ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'"
                                />
                            </div>
                            <p v-if="errors.name" class="mt-1.5 text-xs font-medium text-rose-500">{{ errors.name }}</p>
                        </div>

                        <!-- Email -->
                        <div>
                            <label for="email" class="mb-1.5 block text-sm font-semibold text-slate-700">Email</label>
                            <div class="relative">
                                <Mail class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                                <input
                                    id="email"
                                    v-model="email"
                                    type="email"
                                    placeholder="nama@email.com"
                                    autocomplete="email"
                                    :disabled="loading"
                                    class="w-full rounded-xl border bg-white px-4 py-3 pl-11 text-sm outline-none transition-all placeholder:text-slate-400 focus:ring-4 disabled:opacity-60"
                                    :class="errors.email ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'"
                                />
                            </div>
                            <p v-if="errors.email" class="mt-1.5 text-xs font-medium text-rose-500">{{ errors.email }}</p>
                        </div>

                        <!-- Password -->
                        <div>
                            <label for="password" class="mb-1.5 block text-sm font-semibold text-slate-700">Password</label>
                            <div class="relative">
                                <Lock class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                                <input
                                    id="password"
                                    v-model="password"
                                    :type="showPassword ? 'text' : 'password'"
                                    placeholder="Minimal 8 karakter"
                                    autocomplete="new-password"
                                    :disabled="loading"
                                    class="w-full rounded-xl border bg-white px-4 py-3 pl-11 pr-12 text-sm outline-none transition-all placeholder:text-slate-400 focus:ring-4 disabled:opacity-60"
                                    :class="errors.password ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'"
                                />
                                <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600" @click="showPassword = !showPassword" :aria-label="showPassword ? 'Sembunyikan password' : 'Tampilkan password'">
                                    <EyeOff v-if="showPassword" :size="18" />
                                    <Eye v-else :size="18" />
                                </button>
                            </div>
                            <p v-if="errors.password" class="mt-1.5 text-xs font-medium text-rose-500">{{ errors.password }}</p>
                        </div>

                        <!-- Confirm Password -->
                        <div>
                            <label for="confirmPassword" class="mb-1.5 block text-sm font-semibold text-slate-700">Konfirmasi password</label>
                            <div class="relative">
                                <Lock class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                                <input
                                    id="confirmPassword"
                                    v-model="confirmPassword"
                                    :type="showConfirmPassword ? 'text' : 'password'"
                                    placeholder="Ulangi password"
                                    autocomplete="new-password"
                                    :disabled="loading"
                                    class="w-full rounded-xl border bg-white px-4 py-3 pl-11 pr-12 text-sm outline-none transition-all placeholder:text-slate-400 focus:ring-4 disabled:opacity-60"
                                    :class="errors.confirmPassword ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10'"
                                />
                                <button type="button" class="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600" @click="showConfirmPassword = !showConfirmPassword" :aria-label="showConfirmPassword ? 'Sembunyikan password' : 'Tampilkan password'">
                                    <EyeOff v-if="showConfirmPassword" :size="18" />
                                    <Eye v-else :size="18" />
                                </button>
                            </div>
                            <p v-if="errors.confirmPassword" class="mt-1.5 text-xs font-medium text-rose-500">{{ errors.confirmPassword }}</p>
                        </div>

                        <!-- Terms -->
                        <div>
                            <div class="flex items-start gap-2.5">
                                <input
                                    id="agreeTerms"
                                    v-model="agreeTerms"
                                    type="checkbox"
                                    :disabled="loading"
                                    class="mt-0.5 h-4 w-4 cursor-pointer rounded border-slate-300 text-emerald-500 transition focus:ring-emerald-500 focus:ring-offset-0"
                                />
                                <label for="agreeTerms" class="cursor-pointer select-none text-sm leading-5 text-slate-600">
                                    Saya setuju dengan
                                    <a href="#" class="font-semibold text-emerald-600 hover:text-emerald-700">Syarat & Ketentuan</a>
                                    dan
                                    <a href="#" class="font-semibold text-emerald-600 hover:text-emerald-700">Kebijakan Privasi</a>
                                </label>
                            </div>
                            <p v-if="errors.agreeTerms" class="mt-1.5 text-xs font-medium text-rose-500">{{ errors.agreeTerms }}</p>
                        </div>

                        <!-- Submit -->
                        <button
                            type="submit"
                            :disabled="loading"
                            class="w-full overflow-hidden rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-600 hover:shadow-emerald-500/30 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            <span class="flex items-center justify-center gap-2">
                                <Loader2 v-if="loading" :size="16" class="animate-spin" />
                                {{ loading ? 'Membuat akun...' : 'Buat Akun' }}
                            </span>
                        </button>
                    </form>

                    <div class="relative mt-7">
                        <div class="absolute inset-0 flex items-center">
                            <div class="w-full border-t border-slate-200" />
                        </div>
                        <div class="relative flex justify-center text-xs uppercase">
                            <span class="bg-white/80 px-3 text-slate-400 backdrop-blur-sm">Atau daftar dengan</span>
                        </div>
                    </div>

                    <button
                        type="button"
                        :disabled="loading"
                        class="mt-4 flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 active:scale-[0.98] disabled:opacity-60"
                    >
                        <svg class="h-5 w-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Google
                    </button>

                    <p class="mt-7 text-center text-sm text-slate-500">
                        Sudah punya akun?
                        <RouterLink to="/login" class="font-semibold text-emerald-600 transition-colors hover:text-emerald-700 hover:underline underline-offset-4">
                            Masuk ke akun
                        </RouterLink>
                    </p>

                    <RouterLink to="/" class="group mx-auto mt-5 flex w-fit items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-slate-900">
                        <ArrowLeft :size="16" class="transition-transform duration-200 group-hover:-translate-x-1" />
                        Kembali ke beranda
                    </RouterLink>
                </div>
            </div>
        </main>
    </div>
</template>
