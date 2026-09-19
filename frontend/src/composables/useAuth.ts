import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth.store'

export function useAuth() {
    const store = useAuthStore()
    const { user, isAuthenticated } = storeToRefs(store)

    return {
        user,
        isAuthenticated,
        login: store.login,
        register: store.register,
        updateProfile: store.updateProfile,
        logout: store.logout,
    }
}