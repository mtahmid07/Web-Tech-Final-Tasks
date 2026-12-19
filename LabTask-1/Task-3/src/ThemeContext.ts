import { createContext } from 'react'

export type Theme = "light" | "dark"

export type ThemeContextType = {
    theme: Theme,
    toggleTheme: () => void,
}

// the default value is only used if a component is rendered outside of <ThemeProvider>
export const ThemeContext = createContext<ThemeContextType>({
    theme: "light",
    toggleTheme: () => { },
})