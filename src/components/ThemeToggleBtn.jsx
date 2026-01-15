import React, { useEffect } from 'react'
import assets from '../assets/assets'

const ThemeToggleBtn = ({ theme, setTheme }) => {

    useEffect(() => {
        const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(theme || (prefersDarkMode ? 'dark' : 'light'))
    }, [])

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
        localStorage.setItem('theme', theme)
    }, [theme])

    return (
        <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="transition-all duration-300 hover:scale-105"
        >
            <img
                src={theme === 'dark' ? assets.sun_icon : assets.moon_icon}
                alt=""
                className="
                    size-8.5 p-1.5
                    border border-gray-500
                    rounded-full cursor-pointer
                    transition-all duration-300
                    rotate-0 dark:rotate-180
                    opacity-90 hover:opacity-100
                "
            />
        </button>
    )
}

export default ThemeToggleBtn
