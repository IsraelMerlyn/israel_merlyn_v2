// composables/useTheme.ts
export const useTheme = () => {
    // Estado reactivo global compartido en toda la aplicación Nuxt
    const isDark = useState<boolean>('is_dark_theme', () => true)

    const applyTheme = (dark: boolean) => {
        isDark.value = dark
        if (import.meta.client) {
            const html = document.documentElement
            if (dark) {
                html.classList.add('dark')
                localStorage.setItem('theme', 'dark')
            } else {
                html.classList.remove('dark')
                localStorage.setItem('theme', 'light')
            }
        }
    }

    const toggleTheme = () => {
        applyTheme(!isDark.value)
    }

    const initTheme = () => {
        if (import.meta.client) {
            const saved = localStorage.getItem('theme')
            if (saved) {
                applyTheme(saved === 'dark')
            } else {
                const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
                applyTheme(mediaQuery.matches)
                try {
                    mediaQuery.addEventListener('change', (e) => {
                        if (!localStorage.getItem('theme')) {
                            applyTheme(e.matches)
                        }
                    })
                } catch (_) {}
            }
        }
    }

    return {
        isDark,
        toggleTheme,
        applyTheme,
        initTheme
    }
}