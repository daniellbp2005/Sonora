import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";


export default function LancamentosSection() {
    const lancamentos = [
        {
            id: 1,
            titulo: "HIT ME HARD AND SOFT",
            artista: "Billie Eilish",
            ano: 2024,
            capa: "/images/hit-me-hard-and-soft.jpg",
        },
        {
            id: 2,
            titulo: "SOS",
            artista: "SZA",
            ano: 2022,
            capa: "/images/sos.jpg",
        },
        {
            id: 3,
            titulo: "CHROMAKOPIA",
            artista: "Tyler, The Creator",
            ano: 2024,
            capa: "/images/chromakopia.jpg",
        },
        {
            id: 4,
            titulo: "Random Access Memories",
            artista: "Daft Punk",
            ano: 2013,
            capa: "/images/random-access-memories.jpg",
        },
        {
            id: 5,
            titulo: "After Hours",
            artista: "The Weeknd",
            ano: 2020,
            capa: "/images/after-hours.jpg",
        },
    ];

    return (
        <>
            <div className="flex justify-between items-center px-1 mt-5">
                <h2 className="text-2xl font-grotesk font-bold">Lançamentos recentes</h2>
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
                    {lancamentos.map((album) => (
                        <CarouselItem
                            key={album.id}
                            className="basis-1/2 md:basis-1/3 xl:basis-1/4"
                        >
                            <div className="p-1">
                                <Card className="overflow-hidden border-border bg-card p-0">
                                    <CardContent className="flex flex-col gap-3 p-2">
                                        <img
                                            src="https://placehold.co/300x300"
                                            alt={`Capa do álbum ${album.titulo}`}
                                            className="aspect-square w-full rounded-md object-cover"
                                        />

                                        <div className="flex flex-col gap-1 px-1 pb-1">
                                            <h3 className="truncate font-manrope text-sm font-semibold">
                                                {album.titulo}
                                            </h3>

                                            <p className="truncate font-sora text-xs text-muted-foreground">
                                                {album.artista}
                                            </p>

                                            <span className="font-manrope text-xs text-orange-400">
                                                {album.ano}
                                            </span>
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