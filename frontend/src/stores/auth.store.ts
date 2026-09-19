import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'

interface AuthUser {
    name: string
    email: string
}

const STORAGE_KEY = 'lifeos_user'

export const useAuthStore = defineStore('auth', () => {
    const stored = localStorage.getItem(STORAGE_KEY)

    const user = ref<AuthUser | null>(
        stored ? JSON.parse(stored) : null,
    )

    const isAuthenticated = computed(() => user.value !== null)

    watch(
        user,
        (val) => {
            if (val) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(val))
            } else {
                localStorage.removeItem(STORAGE_KEY)
            }
        },
        { deep: true },
    )

    function login(email: string, _password: string) {
        const name = email.split('@')[0] ?? 'User'

        user.value = {
            name,
            email,
        }
    }

    function register(
        name: string,
        email: string,
        _password: string,
    ) {
        user.value = {
            name,
            email,
        }
    }

    function updateProfile(name: string, email: string) {
        if (user.value) {
            user.value = {
                ...user.value,
                name,
                email,
            }
        }
    }

    function logout() {
        user.value = null
    }

    return {
        user,
        isAuthenticated,
        login,
        register,
        updateProfile,
        logout,
    }
})