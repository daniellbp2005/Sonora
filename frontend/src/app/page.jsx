'use client'
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import Carrossel from "@/components/HeroCarrossel"

export default function Home() {

  const { theme, setTheme } = useTheme()

  return (
    <>
      <Header />
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Carrossel />
        </div>
        <div className="lg:col-span-1">
          <span>
            Aside
          </span>
        </div>
      </section>
    </>
  )
}
