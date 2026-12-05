'use client'
import React from 'react';
import "../ToogleSwitche/style.css"
import { useTheme } from "@/context/ThemeContext"


export default function Switch() {
  const {theme,setTheme} = useTheme();
  return (
    <button className="switch-wrapper" style={{height: "25.74px"}}
    onClick={() => {
       setTheme(theme === "sonora" ? "noir" : "sonora")
    }}>
      <input
        type="checkbox"
        className="theme-checkbox"
      />
    </button>
  );
}
