import { ChevronRight, Disc3, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

const trendingAlbums = [
    {
        title: "After Hours",
        artist: "The Weeknd",
        color: "bg-red-950",
    },
    {
        title: "HIT ME HARD AND SOFT",
        artist: "Billie Eilish",
        color: "bg-cyan-950",
    },
    {
        title: "SOS",
        artist: "SZA",
        color: "bg-amber-950",
    },
];

const genres = [
    { name: "Pop", color: "bg-indigo-500 hover:bg-indigo-400/40 text-indigo-200" },
    { name: "Rock", color: "bg-red-500 hover:bg-red-400/40 text-red-200" },
    { name: "R&B", color: "bg-yellow-700 hover:bg-yellow-600/40 text-yellow-200" },
    { name: "Indie", color: "bg-green-600 hover:bg-green-500/40 text-green-200" },
];

export default function CardAside() {
    return (
        <Card className="w-full h-full border-border bg-card">
            <CardHeader className="gap-1">
                <CardTitle className="font-manrope text-base">
                    Descubra
                </CardTitle>

                <CardDescription className="font-sora text-xs">
                    Faça novas descobertas, explore novos horizontes.
                </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col gap-5">

                {/* Em alta */}
                <section className="flex flex-col gap-3">
                    <div className="flex items-center justify-between flex-row">
                        <h3 className="font-manrope text-sm font-semibold">
                            Em alta agora
                        </h3>

                        <div className="flex items-center gap-1">
                            <span className="font-manrope text-xs text-orange-400">
                                Ver tudo
                            </span>

                            <Button variant="ghost" size="icon-sm" className="rounded-lg">
                                <ArrowUpRight className="text-orange-400" />
                            </Button>
                        </div>
                    </div>

                    <ul className="flex flex-col gap-3">
                        {trendingAlbums.map((album, index) => (
                            <li
                                key={album.title}
                                className="flex items-center gap-2"
                            >
                                <div
                                    className={`flex size-11 shrink-0 items-center justify-center rounded-md ${album.color}`}
                                >
                                    <Disc3 className="size-5 text-white/80" />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-manrope text-xs font-semibold">
                                        {album.title}
                                    </p>

                                    <p className="truncate font-sora text-xs text-muted-foreground">
                                        {album.artist}
                                    </p>
                                </div>

                                <span className="font-manrope text-xs text-muted-foreground">
                                    0{index + 1}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>

                <div className="border-t border-border my-2" />

                {/* Gêneros */}
                <section className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <h3 className="font-manrope text-sm font-semibold">
                            Explore por gênero
                        </h3>

                        <Button variant="ghost" size="icon-sm" className="rounded-lg text-xs">
                            <ArrowUpRight className="stroke-orange-400" />
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {genres.map((genre) => (
                            <Button
                                key={genre.name}
                                variant="outline"
                                className={`justify-between rounded-lg text-xs font-manrope ${genre.color}`}
                            >
                                {genre.name}
                                <ChevronRight className="size-3" />
                            </Button>
                        ))}
                    </div>
                </section>

            </CardContent>
        </Card>
    );
}
