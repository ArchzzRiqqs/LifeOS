import { createRouter, createWebHistory } from 'vue-router'

import LandingPage from '../views/LandingPage.vue'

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
                    path: 'analytics',
                    name: 'dashboard-analytics',
                    component: () =>
                        import('../views/dashboard/AnalyticsPage.vue'),
                    meta: {
                        title: 'Analytics',
                    },
                },
            ],
        },
    ],
})

export default router