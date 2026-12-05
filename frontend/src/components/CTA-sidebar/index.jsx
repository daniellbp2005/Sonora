'use clinet';
import { Sparkles, ArrowRight } from "lucide-react"

export default function CTASidebar() {
    return (

        <div className="
        m-3 p-3
        flex flex-col gap-3
        rounded-xl
        border border-orange-500/20
        bg-orange-500/5
        "style={{borderRadius:"6px"}}>
            <div className="flex items-center gap-2">
                <Sparkles size={18} className="text-orange-400" />
                <span className="text-xs font-medium text-orange-400 font-manrope">
                    PERSONALIZAÇÃO
                </span>
            </div>

            <div className="space-y-1">
                <p className="font-sora text-sm font-semibold">
                    Deixe o Sonora com a sua cara.
                </p>
                <p className="font-sora text-xs text-muted-foreground">
                    Escolha suas cores e personalize sua experiência.
                </p>
            </div>

            <button className="
                w-full flex items-center justify-center gap-2
                rounded-lg bg-orange-600
                px-3 py-2
                text-sm font-medium text-white
                transition-colors hover:bg-orange-700
                font-manrope
            "
            style={{borderRadius:"6px"}}>
                Personalizar tema
                <ArrowRight size={16} />
            </button>
        </div>

    )
}