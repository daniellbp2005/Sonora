"use client";

import { createContext, useState, useEffect, useContext } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("sonora");
    const [accentColor, setAccentColor] = useState("orange");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const temaSalvo = localStorage.getItem("theme");
        const corSalvo = localStorage.getItem("accent");

        if (temaSalvo !== null ){
            setTheme(temaSalvo)
        }

        if (corSalvo !== null ) {
            setAccentColor(corSalvo);
        }
        setLoading(true)
    },[])

    useEffect(() => {
        if (!loading) return;

        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.accent = accentColor;

        localStorage.setItem("theme", theme);
        localStorage.setItem("accent", accentColor);
    }, [theme, accentColor, loading]);

    return (
        <ThemeContext.Provider
            value={{
                theme,
                setTheme,
                accentColor,
                setAccentColor,
            }}
        >
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
  return useContext(ThemeContext);
}