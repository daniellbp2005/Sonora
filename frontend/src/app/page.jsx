'use client'
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import Carrossel from "@/components/HeroCarrossel"
import CardAside from "@/components/CardAside"
import ProximosShows from "@/components/ProximosShowsSection";

export default function Home() {

  const { theme, setTheme } = useTheme()

  return (
    <>
      <Header />
      <section className="grid grid-cols-1 md:grid-cols-3 gap-2 mt-2  ">
        <div className="md:col-span-2 min-w-0">
          <Carrossel />
          <ProximosShows />
        </div>
        <div className="min-w-0">
          <CardAside />
        </div>
      </section>
    </>
  )
}
