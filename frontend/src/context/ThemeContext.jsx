"use client";

import { createContext, useState, useEffect, useContext } from "react";

export const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("sonora");
    const [accentColor, setAccentColor] = useState("orange");

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        document.documentElement.dataset.accent = accentColor;
    }, [theme, accentColor]);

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