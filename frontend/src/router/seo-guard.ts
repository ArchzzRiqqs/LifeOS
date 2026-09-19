import type { Router } from 'vue-router'

export function registerSeoGuard(router: Router) {
    router.afterEach((to) => {
        const baseTitle = 'LifeOS'
        const pageTitle = to.meta.title as string | undefined
        document.title = pageTitle ? `${pageTitle} — ${baseTitle}` : `${baseTitle} — Plan · Do · Grow`

        const isPrivateRoute = to.path.startsWith('/dashboard')
        let robotsTag = document.querySelector('meta[name="robots"]')
        if (!robotsTag) {
            robotsTag = document.createElement('meta')
            robotsTag.setAttribute('name', 'robots')
            document.head.appendChild(robotsTag)
        }
        robotsTag.setAttribute('content', isPrivateRoute ? 'noindex, nofollow' : 'index, follow')
    })
}