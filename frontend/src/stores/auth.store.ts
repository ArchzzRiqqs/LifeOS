import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { api } from '@/utils/api'

interface AuthUser {
    id: number
    name: string
    email: string
}

export const useAuthStore = defineStore('auth', () => {
    const user = ref<AuthUser | null>(null)
    const initialized = ref(false)
    const isAuthenticated = computed(() => user.value !== null)

    async function init() {
        if (initialized.value) return
        if (!localStorage.getItem('access_token')) {
            initialized.value = true
            return
        }
        try {
            const { data } = await api.get('/api/auth/me')
            user.value = data
        } catch {
            user.value = null
            localStorage.removeItem('access_token')
            localStorage.removeItem('refresh_token')
        } finally {
            initialized.value = true
        }
    }

    async function login(email: string, password: string) {
        const { data } = await api.post('/api/auth/login', { email, password })
        localStorage.setItem('access_token', data.access_token)
        localStorage.setItem('refresh_token', data.refresh_token)
        const me = await api.get('/api/auth/me')
        user.value = me.data
    }

    async function register(name: string, email: string, password: string) {
        const { data } = await api.post('/api/auth/register', { name, email, password })
        localStorage.setItem('access_token', data.access_token)
        localStorage.setItem('refresh_token', data.refresh_token)
        const me = await api.get('/api/auth/me')
        user.value = me.data
    }

    async function updateProfile(name: string, email: string) {
        if (user.value) user.value = { ...user.value, name, email }
    }

    function logout() {
        user.value = null
        initialized.value = false
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
    }

    return { user, isAuthenticated, initialized, init, login, register, updateProfile, logout }
})
