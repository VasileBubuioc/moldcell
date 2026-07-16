export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'device-catalog-theme'

export function useTheme() {
  const cookie = useCookie<Theme>(STORAGE_KEY, {
    default: () => 'light',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 365,
    path: '/',
  })

  const theme = useState<Theme>('theme', () => cookie.value)

  useHead({
    htmlAttrs: {
      'data-theme': theme,
      'data-color-scheme': theme,
    },
  })

  function set(next: Theme) {
    theme.value = next
    cookie.value = next
  }

  function toggle() {
    set(theme.value === 'light' ? 'dark' : 'light')
  }

  const isDark = computed(() => theme.value === 'dark')

  return { theme, isDark, set, toggle }
}
