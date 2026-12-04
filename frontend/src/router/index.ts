import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/LandingPage.vue'
import { registerSeoGuard } from './seo-guard'
import { useAuthStore } from '../stores/auth.store'

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),

    routes: [
        {
            path: '/',
            name: 'home',
            component: LandingPage,
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/LoginPage.vue'),
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('../views/RegisterPage.vue'),
        },
        {
            path: '/dashboard',
            component: () => import('../components/layout/DashboardLayout.vue'),

            children: [
                {
                    path: '',
                    name: 'dashboard-overview',
                    component: () =>
                        import('../views/dashboard/DashboardOverview.vue'),
                    meta: {
                        title: 'Overview',
                    },
                },
                {
                    path: 'tasks',
                    name: 'dashboard-tasks',
                    component: () =>
                        import('../views/dashboard/TasksPage.vue'),
                    meta: {
                        title: 'Tasks',
                    },
                },
                {
                    path: 'goals',
                    name: 'dashboard-goals',
                    component: () =>
                        import('../views/dashboard/GoalsPage.vue'),
                    meta: {
                        title: 'Goals',
                    },
                },
                {
                    path: 'habits',
                    name: 'dashboard-habits',
                    component: () =>
                        import('../views/dashboard/HabitsPage.vue'),
                    meta: {
                        title: 'Habits',
                    },
                },
                {
                    path: 'schedule',
                    name: 'dashboard-schedule',
                    component: () =>
                        import('../views/dashboard/SchedulePage.vue'),
                    meta: {
                        title: 'Schedule',
                    },
                },
                {
                    path: 'calendar',
                    name: 'dashboard-calendar',
                    component: () =>
                        import('../views/dashboard/CalendarPage.vue'),
                    meta: {
                        title: 'Calendar',
                    },
                },
                {
                    path: 'journal',
                    name: 'dashboard-journal',
                    component: () =>
                        import('../views/dashboard/JournalPage.vue'),
                    meta: {
                        title: 'Journal',
                    },
                },
                {
                    path: 'analytics',
                    name: 'dashboard-analytics',
                    component: () =>
                        import('../views/dashboard/AnalyticsPage.vue'),
                    meta: {
                        title: 'Analytics',
                    },
                },
                {
                    path: 'profile',
                    name: 'dashboard-profile',
                    component: () =>
                        import('../views/dashboard/ProfilePage.vue'),
                    meta: {
                        title: 'Profile',
                    },
                },
            ],
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: () => import('../views/NotFoundPage.vue'),
        },
    ],
})

router.beforeEach(async (to) => {
    const auth = useAuthStore()
    const isDashboardRoute = to.path.startsWith('/dashboard')
    const isAuthPage = to.name === 'login' || to.name === 'register'

    // Wait for auth to be initialized before making redirect decisions
    if (!auth.initialized) {
        await auth.init()
    }

    if (isDashboardRoute && !auth.isAuthenticated) {
        return { name: 'login' }
    }

    if (isAuthPage && auth.isAuthenticated) {
        return { name: 'dashboard-overview' }
    }
})

registerSeoGuard(router)

export default router