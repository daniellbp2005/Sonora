import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export default function ProximosShows() {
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
            <div className="flex justify-between items-center px-1 mt-5">
                <h2 className="text-2xl font-grotesk font-bold">Próximos shows</h2>
                <div className="flex items-center gap-1">
                    <span className="font-manrope text-xs text-orange-400">
                        Ver tudo
                    </span>

                    <Button variant="ghost" size="icon-sm" className="rounded-lg">
                        <ArrowUpRight className="text-orange-400" />
                    </Button>
                </div>
            </div>

            <Carousel
                opts={{
                    align: "start",
                }}
                className="w-full px-2"
            >
                <CarouselContent>
                    {proximosShows.map((show) => (
                        <CarouselItem
                            key={show.id}
                            className="basis-1/2 md:basis-1/3 xl:basis-1/4"
                        >
                            <div className="p-1">
                                <Card className="overflow-hidden border-border bg-card p-0">
                                    <CardContent className="flex flex-col gap-3 p-2">
                                        <img
                                            src="https://placehold.co/300x300"
                                            alt={`Capa do álbum ${show.titulo}`}
                                            className="aspect-square w-full rounded-md object-cover"
                                        />

                                        <div className="flex flex-col gap-1 px-1 pb-1">
                                            <h3 className="truncate font-manrope text-sm font-semibold">
                                                {show.titulo}
                                            </h3>

                                            <p className="truncate font-sora text-xs text-muted-foreground">
                                                {show.artista}
                                            </p>

                                            <div className="font-manrope text-xs text-orange-400 flex items-center justify-between gap-2">
                                                {show.data} 
                                                <Link href={`/eventos/${show.id}`} className="rounded-lg font-sm hover:bg-foreground/10 px-2 py-1 transition-colors">
                                                    Detalhes
                                                </Link>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>
        </>
    );
}