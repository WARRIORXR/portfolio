import { createContext, useContext, useEffect, useState } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const STUDIO_PALETTES = {
  emerald: {
    id: 'emerald',
    label: 'Atelier Emerald',
    brand1: '#059669',
    brand2: '#0d9488',
    brand3: '#2563eb',
    darkBrand1: '#34d399',
    darkBrand2: '#2dd4bf',
    darkBrand3: '#60a5fa',
    skyline: 'github',
    footerBgLight: '#f3f1ea',
    footerBgDark: '#0b0c10',
  },
  cobalt: {
    id: 'cobalt',
    label: 'Blueprint Cobalt',
    brand1: '#2563eb',
    brand2: '#0284c7',
    brand3: '#7c3aed',
    darkBrand1: '#60a5fa',
    darkBrand2: '#38bdf8',
    darkBrand3: '#a78bfa',
    skyline: 'ocean',
    footerBgLight: '#eff3f8',
    footerBgDark: '#090c14',
  },
  violet: {
    id: 'violet',
    label: 'Studio Violet',
    brand1: '#7c3aed',
    brand2: '#6366f1',
    brand3: '#db2777',
    darkBrand1: '#a78bfa',
    darkBrand2: '#818cf8',
    darkBrand3: '#f472b6',
    skyline: 'grape',
    footerBgLight: '#f3f1f8',
    footerBgDark: '#0d0a14',
  },
  ember: {
    id: 'ember',
    label: 'Editorial Coral',
    brand1: '#e11d48',
    brand2: '#ea580c',
    brand3: '#d97706',
    darkBrand1: '#fb7185',
    darkBrand2: '#fb923c',
    darkBrand3: '#fbbf24',
    skyline: 'ember',
    footerBgLight: '#f7f1ed',
    footerBgDark: '#120a0c',
  },
}

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  isDark: false,
  palette: 'emerald',
  setPalette: () => {},
  paletteConfig: STUDIO_PALETTES.emerald,
  geometry: 'soft',
  setGeometry: () => {},
})

function applyStudioTheme(theme, paletteKey, geometry) {
  const root = document.documentElement
  const isDark = theme === 'dark'
  const pal = STUDIO_PALETTES[paletteKey] || STUDIO_PALETTES.emerald

  if (isDark) {
    root.classList.add('dark')
    root.classList.remove('light')
    root.style.backgroundColor = '#09090b'
    root.style.color = '#f4f4f5'
  } else {
    root.classList.remove('dark')
    root.classList.add('light')
    root.style.backgroundColor = '#faf9f6'
    root.style.color = '#0e1422'
  }

  const b1 = isDark ? pal.darkBrand1 : pal.brand1
  const b2 = isDark ? pal.darkBrand2 : pal.brand2
  const b3 = isDark ? pal.darkBrand3 : pal.brand3

  root.style.setProperty('--brand-1', b1)
  root.style.setProperty('--brand-2', b2)
  root.style.setProperty('--brand-3', b3)
  root.style.setProperty('--brand-soft', `${b1}1a`)
  root.style.setProperty('--brand-border', `${b1}42`)
  root.style.setProperty('--accent-emerald', b1)
  root.style.setProperty('--surface-radius', geometry === 'sharp' ? '6px' : '16px')
  root.style.setProperty('--pill-radius', geometry === 'sharp' ? '6px' : '9999px')

  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    meta.setAttribute('content', isDark ? '#09090b' : '#faf9f6')
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      return saved === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  const [palette, setPalette] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-palette')
      return saved && STUDIO_PALETTES[saved] ? saved : 'emerald'
    } catch {
      return 'emerald'
    }
  })

  const [geometry, setGeometry] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-geometry')
      return saved === 'sharp' ? 'sharp' : 'soft'
    } catch {
      return 'soft'
    }
  })

  useEffect(() => {
    applyStudioTheme(theme, palette, geometry)
    try {
      localStorage.setItem('portfolio-theme', theme)
      localStorage.setItem('portfolio-palette', palette)
      localStorage.setItem('portfolio-geometry', geometry)
    } catch {
      // ignore storage failures
    }
  }, [theme, palette, geometry])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        isDark: theme === 'dark',
        palette,
        setPalette,
        paletteConfig: STUDIO_PALETTES[palette] || STUDIO_PALETTES.emerald,
        geometry,
        setGeometry,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
  return useContext(ThemeContext)
}
