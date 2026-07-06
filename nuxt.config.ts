// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    site: {
        name: 'Mapalo Chishimba Portfolio',
        url: 'https://marchantweb.com',
        description: 'Hey I\'m Mapalo — a front-end engineer with 15+ years in leading and building scalable fintech and data engineering solutions.',
        defaultLocale: 'en',
    },
    sitemap: {
        sources: [
            'https://api.marchantweb.com/sitemap',
        ]
    },
    app: {
        pageTransition: {name: 'page', mode: 'out-in'},
        head: {
            meta: [{name: 'viewport', content: 'width=device-width, initial-scale=1'}],
        }
    },
    modules: ['@nuxtseo/module', 'nuxt-gtag'],
    css: ["@/assets/scss/app.scss"],
    vite: {
        server: {
            hmr: {
                port: 5050
            }
        }
    },
    gtag: {
        id: 'G-E1LXB89D1E'
    },
    devtools: {
        enabled: true,

        timeline: {
            enabled: true
        }
    }
});
