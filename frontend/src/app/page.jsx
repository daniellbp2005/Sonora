'use client'
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { Header } from "@/components/Header";


export default function Home() {

  const { theme, setTheme } = useTheme()

  return (
    <>
      <Header />
      <button
        onClick={() => setTheme(theme === "sonora" ? "noir" : "sonora")}
      >
        Tema atual: {theme}
      </button>
      ;
    </>
  )
}
