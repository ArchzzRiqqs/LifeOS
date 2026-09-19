<script setup lang="ts">
    import { ref, watch } from 'vue'
    import { useRouter } from 'vue-router'
    import { LogOut, Mail, User } from 'lucide-vue-next'
    import { useAuth } from '@/composables/useAuth'
    import { useToast } from '@/composables/useToast'
    import { useConfirm } from '@/composables/useConfirm'

    const { user, updateProfile, logout } = useAuth()
    const toast = useToast()
    const confirm = useConfirm()
    const router = useRouter()

    const name = ref(user.value?.name ?? '')
    const email = ref(user.value?.email ?? '')

    watch(user, (val) => {
        if (val) {
            name.value = val.name
            email.value = val.email
        }
    })

    function handleSave() {
        if (!name.value.trim() || !email.value.trim()) {
            toast.error('Nama dan email gak boleh kosong')
            return
        }
        updateProfile(name.value.trim(), email.value.trim())
        toast.success('Profil berhasil diperbarui')
    }

    async function handleLogout() {
        const ok = await confirm('Kamu akan keluar dari akun LifeOS di perangkat ini.', 'Keluar dari akun?')
        if (!ok) return
        logout()
        router.push({ name: 'login' })
    }
</script>

<template>
    <div class="mx-auto max-w-2xl space-y-6">
        <div class="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div class="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 font-poppins text-2xl font-bold text-emerald-600">
                {{ (user?.name ?? '?').charAt(0).toUpperCase() }}
            </div>
            <div>
                <p class="font-poppins text-lg font-bold">{{ user?.name }}</p>
                <p class="text-sm text-slate-500">{{ user?.email }}</p>
            </div>
        </div>

        <div class="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 class="font-poppins text-lg font-bold">Informasi Akun</h2>
            <div class="mt-5 space-y-4">
                <div>
                    <label for="name" class="mb-2 block text-sm font-semibold text-slate-700">Nama lengkap</label>
                    <div class="relative">
                        <User class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                        <input id="name" v-model="name" type="text" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-11 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                    </div>
                </div>

                <div>
                    <label for="email" class="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                    <div class="relative">
                        <Mail class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="18" />
                        <input id="email" v-model="email" type="email" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-11 text-sm outline-none transition-all focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10" />
                    </div>
                </div>
            </div>

            <button @click="handleSave" class="mt-6 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600">
                Simpan Perubahan
            </button>
        </div>

        <div class="rounded-2xl border border-rose-100 bg-rose-50/50 p-6">
            <h2 class="font-poppins text-lg font-bold text-rose-700">Keluar dari Akun</h2>
            <p class="mt-1 text-sm text-rose-600/80">Kamu akan diarahkan kembali ke halaman login.</p>
            <button @click="handleLogout" class="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-100">
                <LogOut :size="16" /> Keluar
            </button>
        </div>
    </div>
</template>