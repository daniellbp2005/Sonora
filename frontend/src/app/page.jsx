'use client'
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";


export default function Home() {
  
  const { theme, setTheme } = useTheme()

  return (    
    <button
      onClick={() => setTheme(theme === "sonora" ? "noir" : "sonora")}
    >
      Tema atual: {theme}
    </button>
  );
}
