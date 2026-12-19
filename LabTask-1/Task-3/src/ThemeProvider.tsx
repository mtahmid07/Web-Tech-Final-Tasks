import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { ThemeContext } from './ThemeContext'
import type { Theme } from './ThemeContext'

interface themeProviderProp {
    children: ReactNode,
}

export default function ThemeProvider({ children }: themeProviderProp) {
    let [theme, setTheme] = useState<Theme>("light")

    // write the theme on the <html> tag, CSS then switches the variables: [data-theme='dark']
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme)
    }, [theme])

    function toggleTheme() {
        setTheme((prev) => (prev === "light" ? "dark" : "light"))
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired,
}