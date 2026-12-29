import { defineConfig, type HeadConfig } from 'vitepress'

const siteUrl = 'https://centralcorp.github.io'
const socialImage = `${siteUrl}/img/v2/fr/launcher-home.webp`

const localeCodes = ['fr', 'en', 'es', 'de', 'ru'] as const
type LocaleCode = (typeof localeCodes)[number]

const localeMeta: Record<LocaleCode, { label: string; og: string }> = {
    fr: { label: 'Français', og: 'fr_FR' },
    en: { label: 'English', og: 'en_US' },
    es: { label: 'Español', og: 'es_ES' },
    de: { label: 'Deutsch', og: 'de_DE' },
    ru: { label: 'Русский', og: 'ru_RU' },
}

const sharedPages = [
    'index.md',
    'preview.md',
    'minecraft-launcher-panel.md',
    'install/prerequis.md',
    'install/step1.md',
    'install/step2.md',
    'install/step3.md',
    'install/step4.md',
    'install/step5.md',
    'features/ui-studio.md',
    'features/curseforge.md',
    'features/cdn-r2.md',
    'features/auth-and-security.md',
    'features/auth-guard.md',
    'features/discord-rpc.md',
]

function routeFromPath(relativePath: string): string {
    const route = relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return route ? `/${route}` : '/'
}

function absoluteUrl(relativePath: string): string {
    return `${siteUrl}${routeFromPath(relativePath)}`
}

const redirectTargets: Record<string, string> = {
    'index.md': 'fr/index.md',
    'en/launcher-minecraft-gratuit.md': 'en/free-minecraft-launcher-panel.md',
    'fr/free-minecraft-launcher-panel.md': 'fr/launcher-minecraft-gratuit.md',
}

function buildAlternates(relativePath: string): Array<{ lang: LocaleCode; path: string }> | null {
    if (relativePath === 'fr/launcher-minecraft-gratuit.md' || relativePath === 'en/free-minecraft-launcher-panel.md') {
        return [
            { lang: 'fr', path: 'fr/launcher-minecraft-gratuit.md' },
            { lang: 'en', path: 'en/free-minecraft-launcher-panel.md' },
        ]
    }
    const match = relativePath.match(/^(fr|en|es|de|ru)\/(.+)$/)
    if (!match) return null
    const sub = match[2]
    if (!sharedPages.includes(sub)) return null
    return localeCodes.map((lang) => ({ lang, path: `${lang}/${sub}` }))
}

function makeSidebar(lang: LocaleCode, labels: {
    installTitle: string
    prereq: string
    step1: string
    step2: string
    step3: string
    step4: string
    step5: string
    featuresTitle: string
    uiStudio: string
    curseforge: string
    cdnR2: string
    authSecurity: string
    authGuard: string
    discordRpc: string
}) {
    const groups = [
        {
            text: labels.installTitle,
            items: [
                { text: labels.prereq, link: `/${lang}/install/prerequis` },
                { text: labels.step1, link: `/${lang}/install/step1` },
                { text: labels.step2, link: `/${lang}/install/step2` },
                { text: labels.step3, link: `/${lang}/install/step3` },
                { text: labels.step4, link: `/${lang}/install/step4` },
                { text: labels.step5, link: `/${lang}/install/step5` },
            ],
        },
        {
            text: labels.featuresTitle,
            items: [
                { text: labels.uiStudio, link: `/${lang}/features/ui-studio` },
                { text: labels.curseforge, link: `/${lang}/features/curseforge` },
                { text: labels.cdnR2, link: `/${lang}/features/cdn-r2` },
                { text: labels.authSecurity, link: `/${lang}/features/auth-and-security` },
                { text: labels.authGuard, link: `/${lang}/features/auth-guard` },
                { text: labels.discordRpc, link: `/${lang}/features/discord-rpc` },
            ],
        },
    ]
    return {
        [`/${lang}/install/`]: groups,
        [`/${lang}/features/`]: groups,
    }
}

export default defineConfig({
    title: 'CentralCorp',
    titleTemplate: ':title | CentralCorp',
    description: 'Create and manage a custom Minecraft launcher with CentralCorp (Tauri v2 + Rust, self-hosted Laravel panel or Azuriom plugin).',
    lang: 'fr',
    cleanUrls: true,
    lastUpdated: true,
    srcExclude: ['README.md', 'SEO-CHANGES-REPORT.md'],

    sitemap: {
        hostname: siteUrl,
        transformItems: (items) => {
            const redirectRoutes = ['', 'index.md', 'index.html', 'en/launcher-minecraft-gratuit', 'fr/free-minecraft-launcher-panel']
            return items.filter((item) => {
                const route = item.url.replace(siteUrl, '').replace(/^\/+|\/+$/g, '')
                return !redirectRoutes.includes(route) && !route.endsWith('/README')
            })
        },
    },

    head: [
        ['link', { rel: 'icon', href: '/favicon.png', type: 'image/png', sizes: '48x48' }],
        ['link', { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' }],
        ['link', { rel: 'manifest', href: '/site.webmanifest' }],
        ['meta', { name: 'theme-color', content: '#083838' }],
    ],

    transformHead({ pageData }): HeadConfig[] {
        const redirectTarget = redirectTargets[pageData.relativePath]
        const isRedirectPage = Boolean(redirectTarget)
        const canonical = absoluteUrl(redirectTarget || pageData.relativePath)
        const description = pageData.description || 'CentralCorp combines a customizable Tauri v2 Minecraft launcher, a self-hosted web panel, an Azuriom plugin, and complete documentation.'
        const langMatch = pageData.relativePath.match(/^(fr|en|es|de|ru)\//)
        const curLang = (langMatch ? langMatch[1] : 'fr') as LocaleCode
        const title = pageData.title
            ? pageData.title.startsWith('CentralCorp') ? pageData.title : `${pageData.title} | CentralCorp`
            : 'CentralCorp — Minecraft Launcher, Panel & Azuriom Plugin'

        const head: HeadConfig[] = [
            ['link', { rel: 'canonical', href: canonical }],
            ['meta', { property: 'og:title', content: title }],
            ['meta', { property: 'og:description', content: description }],
            ['meta', { property: 'og:type', content: 'website' }],
            ['meta', { property: 'og:url', content: canonical }],
            ['meta', { property: 'og:image', content: socialImage }],
            ['meta', { property: 'og:locale', content: localeMeta[curLang].og }],
            ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
            ['meta', { name: 'twitter:title', content: title }],
            ['meta', { name: 'twitter:description', content: description }],
            ['meta', { name: 'twitter:image', content: socialImage }],
        ]

        if (isRedirectPage) {
            head.push(
                ['meta', { name: 'robots', content: 'noindex,follow' }],
                ['meta', { 'http-equiv': 'refresh', content: `0; url=${canonical}` }],
            )
        }

        const alts = buildAlternates(pageData.relativePath)
        if (alts) {
            for (const a of alts) {
                head.push(['link', { rel: 'alternate', hreflang: a.lang, href: absoluteUrl(a.path) }])
            }
            const defAlt = alts.find((a) => a.lang === 'fr') || alts[0]
            head.push(['link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(defAlt.path) }])
        }

        return head
    },

    locales: {
        fr: {
            label: 'Français',
            lang: 'fr',
            link: '/fr/',
            themeConfig: {
                nav: [
                    { text: 'Accueil', link: '/fr/' },
                    { text: 'Aperçu', link: '/fr/preview' },
                    { text: 'Panel & Plugin', link: '/fr/minecraft-launcher-panel' },
                    { text: 'Installation', link: '/fr/install/prerequis' },
                    { text: 'Fonctionnalités', link: '/fr/features/ui-studio' },
                    { text: 'GitHub', link: 'https://github.com/CentralCorp' },
                ],
                sidebar: makeSidebar('fr', {
                    installTitle: 'Installer CentralCorp',
                    prereq: 'Prérequis',
                    step1: 'Étape 1 - GitHub & Fork',
                    step2: 'Étape 2 - Launcher (Tauri v2)',
                    step3: 'Étape 3 - Panel ou Plugin',
                    step4: 'Étape 4 - Configuration',
                    step5: 'Étape 5 - Compilation',
                    featuresTitle: 'Guides des fonctionnalités',
                    uiStudio: 'UI Studio (Interface)',
                    curseforge: 'CurseForge (Mods & Modpacks)',
                    cdnR2: 'CDN Cloudflare R2',
                    authSecurity: 'Auth, RBAC, 2FA & Logs',
                    authGuard: 'Auth-Guard (Anti-contournement)',
                    discordRpc: 'Discord Rich Presence',
                }),
                outline: { label: 'Sur cette page' },
                docFooter: { prev: 'Précédent', next: 'Suivant' },
                sidebarMenuLabel: 'Menu',
                returnToTopLabel: 'Retour en haut',
                darkModeSwitchLabel: 'Thème',
            },
        },
        en: {
            label: 'English',
            lang: 'en',
            link: '/en/',
            themeConfig: {
                nav: [
                    { text: 'Home', link: '/en/' },
                    { text: 'Preview', link: '/en/preview' },
                    { text: 'Panel & Plugin', link: '/en/minecraft-launcher-panel' },
                    { text: 'Installation', link: '/en/install/prerequis' },
                    { text: 'Features', link: '/en/features/ui-studio' },
                    { text: 'GitHub', link: 'https://github.com/CentralCorp' },
                ],
                sidebar: makeSidebar('en', {
                    installTitle: 'Install CentralCorp',
                    prereq: 'Prerequisites',
                    step1: 'Step 1 - GitHub & Fork',
                    step2: 'Step 2 - Launcher (Tauri v2)',
                    step3: 'Step 3 - Panel or Plugin',
                    step4: 'Step 4 - Configuration',
                    step5: 'Step 5 - Build',
                    featuresTitle: 'Feature Guides',
                    uiStudio: 'UI Studio (Interface)',
                    curseforge: 'CurseForge (Mods & Modpacks)',
                    cdnR2: 'Cloudflare R2 CDN',
                    authSecurity: 'Auth, RBAC, 2FA & Logs',
                    authGuard: 'Auth-Guard (Server Security)',
                    discordRpc: 'Discord Rich Presence',
                }),
            },
        },
        es: {
            label: 'Español',
            lang: 'es',
            link: '/es/',
            themeConfig: {
                nav: [
                    { text: 'Inicio', link: '/es/' },
                    { text: 'Vista previa', link: '/es/preview' },
                    { text: 'Panel y Plugin', link: '/es/minecraft-launcher-panel' },
                    { text: 'Instalación', link: '/es/install/prerequis' },
                    { text: 'Funciones', link: '/es/features/ui-studio' },
                    { text: 'GitHub', link: 'https://github.com/CentralCorp' },
                ],
                sidebar: makeSidebar('es', {
                    installTitle: 'Instalar CentralCorp',
                    prereq: 'Requisitos',
                    step1: 'Paso 1 - GitHub y Fork',
                    step2: 'Paso 2 - Launcher (Tauri v2)',
                    step3: 'Paso 3 - Panel o Plugin',
                    step4: 'Paso 4 - Configuración',
                    step5: 'Paso 5 - Compilación',
                    featuresTitle: 'Guías de funciones',
                    uiStudio: 'UI Studio (Interfaz)',
                    curseforge: 'CurseForge (Mods y Modpacks)',
                    cdnR2: 'CDN Cloudflare R2',
                    authSecurity: 'Auth, RBAC, 2FA y Logs',
                    authGuard: 'Auth-Guard (Seguridad del servidor)',
                    discordRpc: 'Discord Rich Presence',
                }),
                outline: { label: 'En esta página' },
                docFooter: { prev: 'Anterior', next: 'Siguiente' },
                sidebarMenuLabel: 'Menú',
                returnToTopLabel: 'Volver arriba',
                darkModeSwitchLabel: 'Tema',
            },
        },
        de: {
            label: 'Deutsch',
            lang: 'de',
            link: '/de/',
            themeConfig: {
                nav: [
                    { text: 'Startseite', link: '/de/' },
                    { text: 'Vorschau', link: '/de/preview' },
                    { text: 'Panel & Plugin', link: '/de/minecraft-launcher-panel' },
                    { text: 'Installation', link: '/de/install/prerequis' },
                    { text: 'Funktionen', link: '/de/features/ui-studio' },
                    { text: 'GitHub', link: 'https://github.com/CentralCorp' },
                ],
                sidebar: makeSidebar('de', {
                    installTitle: 'CentralCorp installieren',
                    prereq: 'Voraussetzungen',
                    step1: 'Schritt 1 - GitHub & Fork',
                    step2: 'Schritt 2 - Launcher (Tauri v2)',
                    step3: 'Schritt 3 - Panel oder Plugin',
                    step4: 'Schritt 4 - Konfiguration',
                    step5: 'Schritt 5 - Build',
                    featuresTitle: 'Funktions-Anleitungen',
                    uiStudio: 'UI Studio (Oberfläche)',
                    curseforge: 'CurseForge (Mods & Modpacks)',
                    cdnR2: 'Cloudflare R2 CDN',
                    authSecurity: 'Auth, RBAC, 2FA & Logs',
                    authGuard: 'Auth-Guard (Server-Schutz)',
                    discordRpc: 'Discord Rich Presence',
                }),
                outline: { label: 'Auf dieser Seite' },
                docFooter: { prev: 'Zurück', next: 'Weiter' },
                sidebarMenuLabel: 'Menü',
                returnToTopLabel: 'Nach oben',
                darkModeSwitchLabel: 'Design',
            },
        },
        ru: {
            label: 'Русский',
            lang: 'ru',
            link: '/ru/',
            themeConfig: {
                nav: [
                    { text: 'Главная', link: '/ru/' },
                    { text: 'Обзор', link: '/ru/preview' },
                    { text: 'Панель и плагин', link: '/ru/minecraft-launcher-panel' },
                    { text: 'Установка', link: '/ru/install/prerequis' },
                    { text: 'Функции', link: '/ru/features/ui-studio' },
                    { text: 'GitHub', link: 'https://github.com/CentralCorp' },
                ],
                sidebar: makeSidebar('ru', {
                    installTitle: 'Установка CentralCorp',
                    prereq: 'Требования',
                    step1: 'Шаг 1 - GitHub и Fork',
                    step2: 'Шаг 2 - Лаунчер (Tauri v2)',
                    step3: 'Шаг 3 - Панель или плагин',
                    step4: 'Шаг 4 - Настройка',
                    step5: 'Шаг 5 - Сборка',
                    featuresTitle: 'Руководства по функциям',
                    uiStudio: 'UI Studio (Интерфейс)',
                    curseforge: 'CurseForge (Моды и модпаки)',
                    cdnR2: 'CDN Cloudflare R2',
                    authSecurity: 'Auth, RBAC, 2FA и логи',
                    authGuard: 'Auth-Guard (Защита сервера)',
                    discordRpc: 'Discord Rich Presence',
                }),
                outline: { label: 'На этой странице' },
                docFooter: { prev: 'Назад', next: 'Далее' },
                sidebarMenuLabel: 'Меню',
                returnToTopLabel: 'Наверх',
                darkModeSwitchLabel: 'Тема',
            },
        },
    },

    themeConfig: {
        logo: '/img/centralcorp-logo.png',
        socialLinks: [
            { icon: 'github', link: 'https://github.com/CentralCorp' },
            { icon: 'discord', link: 'https://discord.gg/VCmNXHvf77' },
        ],
        search: { provider: 'local' },
        footer: {
            message: 'CentralCorp — Launcher, Panel, Azuriom Plugin & Installer',
            copyright: '© 2026 CentralCorp',
        },
    },

    markdown: {
        image: { lazyLoading: true },
        theme: { light: 'github-light', dark: 'github-dark' },
    },
})
