'use client'
import * as React from "react"
import { Card, CardContent } from "@/components/ui/card"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

export default function CarouselOrientation() {
    const [api, setApi] = useState(null);
    const [indiceAtual, setIndiceAtual] = useState(0);

    const totalSlides = 8; // Depois substitua pelo tamanho do seu array.

    useEffect(() => {
        if (!api) return;

        const atualizarIndice = () => {
            setIndiceAtual(api.selectedScrollSnap());
        };

        api.on("select", atualizarIndice);
        atualizarIndice();

        return () => api.off("select", atualizarIndice);
    }, [api]);

    return (
        <Carousel
            setApi={setApi}
            opts={{
                align: "start",
                loop: true,
            }}
            plugins={[
                Autoplay({
                    delay: 3500,
                }),
            ]}
            orientation="horizontal"
            className="w-full"
        >
            <CarouselContent className="h-[270px]">
                {Array.from({ length: 5 }).map((_, index) => (
                    <CarouselItem key={index} className="basis-full">
                        <div className="h-full p-1">
                            <Card className="h-full">
                                <CardContent className="flex h-full items-center justify-center">
                                    <span className="text-3xl font-semibold">
                                        {index + 1}
                                    </span>
                                </CardContent>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>

            <div className="absolute bottom-4 right-10 -translate-x-1/2 flex items-center gap-2">
                {Array.from({ length: Math.min(totalSlides, 5) }).map((_, index) => {
                    const ativo = indiceAtual === index;

                    return (
                        <button
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            className={`
                    h-2 rounded-full transition-all duration-300
                    ${ativo ? "w-2 bg-orange-500 scale-125 hover:bg-orange-600" : "w-2 bg-white/40 hover:scale-125 hover:bg-white/50"}
                `}
                            aria-label={`Ir para o slide ${index + 1}`}
                        />
                    );
                })}

                {/* {totalSlides > 5 && (
                    <span className="text-xs text-white/60 ml-1">•••</span>
                )} */}
            </div>


            <CarouselPrevious
                className="right-10" />
            <CarouselNext />

        </Carousel>
    )
}
