'use client';
import { Header } from "@/components/Header";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

export default function Eventos() {
    const [evento, setEvento] = useState(null);
    const params = useParams();

    // useEffect(() => {
    //     const linkApi = fetch("" + params.id);
    //     const data = linkApi.then((res) => res.json());
    //     setEvento(data);
    // }, [params])

    const proximosShows = [
        {
            id: 1,
            titulo: "Banda Aurora ao vivo",
            artista: "Banda Aurora",
            data: "20 mar 2027",
            cidade: "São Paulo",
            preco: "R$ 60,00",
            capa: "/images/aurora.jpg",
        },
        {
            id: 2,
            titulo: "Noite Indie",
            artista: "Os Satélites",
            data: "3 abr 2027",
            cidade: "Santo André",
            preco: "R$ 45,00",
            capa: "/images/noite-indie.jpg",
        },
        {
            id: 3,
            titulo: "Rimas da Cidade",
            artista: "MC Horizonte",
            data: "17 abr 2027",
            cidade: "São Bernardo do Campo",
            preco: "R$ 40,00",
            capa: "/images/rimas.jpg",
        },
        {
            id: 4,
            titulo: "Pulso Eletrônico",
            artista: "DJ Nova",
            data: "8 mai 2027",
            cidade: "Campinas",
            preco: "R$ 80,00",
            capa: "/images/pulso.jpg",
        },
        {
            id: 5,
            titulo: "Acústico ao Entardecer",
            artista: "Clara Vento",
            data: "22 mai 2027",
            cidade: "Santos",
            preco: "R$ 55,00",
            capa: "/images/acustico.jpg",
        },
    ];


    return (
        <>
        <Header />
        <div className="mt-4">
            <h1 className="text-2xl font-bold">{evento.titulo}</h1>
            <p>{evento.artista}</p>
            <p>{evento.data} · {evento.cidade}</p>
            <p>{evento.preco}</p>
        </div>
        </>
    )
}