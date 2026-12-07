'use client'
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import Carrossel from "@/components/HeroCarrossel"
import CardAside from "@/components/CardAside"
import LancamentosSection from "@/components/LancamentosSection";

export default function Home() {

  const { theme, setTheme } = useTheme()

  return (
    <>
      <Header />
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Carrossel />
          <LancamentosSection />
        </div>
        <div className="lg:col-span-1">
          <CardAside />
        </div>
      </section>
    </>
  )
}
