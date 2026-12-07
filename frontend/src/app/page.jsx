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
    // grid grid-cols-1 gap-4 lg:grid-cols-3
    // lg:col-span-2"
    <>
      <Header />
      <section className="flex justify-center items-start gap-4 flex-col-reverse lg:flex-row lg:flex-col">
        <div className="">
          <Carrossel />
          <LancamentosSection />
        </div>
        <div className="">
          <CardAside />
        </div>
      </section>
    </>
  )
}
