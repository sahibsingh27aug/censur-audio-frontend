import { createContext, useContext, useEffect, useMemo, useState } from "react"

type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?: string
}

type ThemeProviderState = {
    theme: Theme
    setTheme: (theme: Theme) => void
}

const initialState: ThemeProviderState = {
    theme: "system",
    setTheme: () => null,
}

const ThemeProviderContext = createContext<ThemeProviderState>(initialState)

export function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(() => {
        if (typeof window === "undefined") {
            return defaultTheme
        }

        return (localStorage.getItem(storageKey) as Theme) || defaultTheme
    })

    useEffect(() => {
        const root = window.document.documentElement
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

        const applyTheme = (nextTheme: Theme) => {
            root.classList.remove("light", "dark")

            if (nextTheme === "system") {
                root.classList.add(mediaQuery.matches ? "dark" : "light")
                return
            }

            root.classList.add(nextTheme)
        }

        applyTheme(theme)

        if (theme !== "system") {
            return
        }

        const handleChange = () => applyTheme("system")

        if (typeof mediaQuery.addEventListener === "function") {
            mediaQuery.addEventListener("change", handleChange)
            return () => mediaQuery.removeEventListener("change", handleChange)
        }

        mediaQuery.addListener(handleChange)
        return () => mediaQuery.removeListener(handleChange)
    }, [theme])

    const value = useMemo(
        () => ({
            theme,
            setTheme: (nextTheme: Theme) => {
                localStorage.setItem(storageKey, nextTheme)
                setTheme(nextTheme)
            },
        }),
        [theme, storageKey]
    )

    return (
        <ThemeProviderContext.Provider value={value}>
            {children}
        </ThemeProviderContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeProviderContext)

    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider")
    }

    return context
}
