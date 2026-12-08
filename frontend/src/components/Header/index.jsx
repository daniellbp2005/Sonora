'use client'
import { Bell, X, Music2, Heart, ListMusic, Check, Search, Ticket, GraduationCap } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import Switch from "../ToogleSwitche"
import { useState, useEffect, useRef } from 'react';

const notificacoes = [
  {
    id: 1,
    icon: Ticket,
    titulo: "Novo show disponível",
    descricao: "Banda Aurora anunciou um show em São Paulo.",
    tempo: "Há 10 min",
    nova: true,
  },
  {
    id: 2,
    icon: GraduationCap,
    titulo: "Mentoria com poucas vagas",
    descricao: "Garanta seu lugar em Produção musical do zero.",
    tempo: "Há 2 horas",
    nova: true,
  },
  {
    id: 3,
    icon: Heart,
    titulo: "Descubra novos eventos",
    descricao: "Temos algumas recomendações para você.",
    tempo: "Ontem",
    nova: false,
  },
];


export function Header() {
  const [abrir, setAbrir] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setAbrir(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex justify-between items-center mb-2 ml-5">
      <InputGroup className="max-w-sm bg-popover rounded-full">
        <InputGroupInput placeholder="Buscar shows, artistas ou cidades..." className="font-manrope" />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end"></InputGroupAddon>
      </InputGroup>

      <div className="flex justify-center items-center gap-3">
        <div className="relative" ref={notificationRef}>
          <button
            onClick={() => setAbrir(!abrir)}
            className="relative flex size-10 items-center justify-center rounded-xl
          text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Notificações"
            aria-expanded={abrir}
          >
            <Bell size={20} />

            <span className="absolute right-2 top-2 size-2 rounded-full bg-orange-500 ring-2 ring-background" />
          </button>

          {/* Painel */}
          {abrir && (
            <div className="absolute right-0 top-12 z-50 w-[350px]
              overflow-hidden rounded-xl border border-border
              bg-card shadow-2xl shadow-black/30">

              {/* Cabeçalho */}
              <div className="flex items-center justify-between border-b border-border p-4">
                <div>
                  <h3 className="font-sora text-sm font-semibold">
                    Notificações
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground font-manrope">
                    Você tem 2 notificações novas
                  </p>
                </div>

                <button
                  onClick={() => setAbrir(false)}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                  aria-label="Fechar notificações"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Lista */}
              <div className="max-h-[320px] overflow-y-auto">
                {notificacoes.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="flex gap-3 border-b border-border/60 p-4
                  transition-colors hover:bg-accent/40"
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center
                    rounded-lg bg-orange-500/10 text-orange-400">
                        <Icon size={17} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium font-sora">
                            {item.titulo}
                          </p>

                          {item.nova && (
                            <span className="size-1.5 shrink-0 rounded-full bg-orange-500" />
                          )}
                        </div>

                        <p className="mt-1 text-xs leading-relaxed text-muted-foreground font-manrope">
                          {item.descricao}
                        </p>

                        <span className="mt-2 block text-[10px] text-muted-foreground/70 font-manrope">
                          {item.tempo}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Rodapé */}
              <button
                className="flex w-full items-center justify-center gap-2
                p-3 text-xs font-medium text-orange-400
                transition-colors hover:bg-accent font-sora"
              >
                <Check size={14} />
                Marcar todas como lidas
              </button>
            </div>
          )}
        </div>
        <Switch />
      </div>
    </div>
  )
}
