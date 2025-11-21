'use client'

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { content } from "@/lib/content"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { MousePointerClick } from "lucide-react"

export function HeroSection() {
  const { headline, subheadline, videoUrl, plans, accessInfo } = content.hero;
  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null)
  const previewVideoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const handlePlay = () => {
    if (videoRef.current) {
      setIsPlaying(true)
      videoRef.current.play()
    }
  }

  useEffect(() => {
    // Garante que o vídeo de preview comece
    if (previewVideoRef.current) {
      previewVideoRef.current.play().catch(() => {
        // Autoplay pode ser bloqueado, o usuário precisará interagir.
      });
    }
  }, []);


  return (
    <section className="relative flex flex-col items-center justify-center text-center text-white pt-12 pb-8 px-4 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-black z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl mx-auto">
        <h1 className="text-[27px] md:text-[41px] font-black uppercase mb-2 leading-tight">
          {headline}
        </h1>
        <p className="text-lg md:text-xl font-bold text-primary mb-6">
          {subheadline}
        </p>

        <div 
          className="relative w-full aspect-video rounded-xl shadow-2xl shadow-black/50 overflow-hidden mb-6 cursor-pointer group"
          onClick={handlePlay}
        >
            {/* Vídeo principal, escondido inicialmente */}
            <video
              ref={videoRef}
              playsInline
              className={cn("w-full h-full object-cover", isPlaying ? "block" : "hidden")}
              src={videoUrl}
              onPause={() => setIsPlaying(false)}
              controls
            />

            {/* Vídeo de preview, visível inicialmente */}
            <video
              ref={previewVideoRef}
              playsInline
              muted
              loop
              preload="auto"
              className={cn("w-full h-full object-cover", isPlaying ? "hidden" : "block")}
              src={videoUrl}
            />
            
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl transition-opacity duration-300 group-hover:opacity-100 opacity-80 pointer-events-none">
                <Image 
                  src="https://i.imgur.com/HpBQgHo.png"
                  alt="Play button"
                  width={128}
                  height={128}
                  priority
                  className="w-24 h-24 md:w-32 md:h-32 transform transition-transform group-hover:scale-110 pointer-events-none"
                />
              </div>
            )}
        </div>
        
        <div className="w-full max-w-md flex flex-col gap-3">
          <a href="#pricing" className="w-full">
            <Button size="lg" className="w-full h-12 text-md font-bold uppercase">
              Assinar Agora
            </Button>
          </a>
          <a href="#premium-creators" className="w-full">
            <Button variant="outline" size="lg" className="w-full h-12 text-md font-bold uppercase border-2 border-primary/50 text-white hover:bg-primary/10 hover:text-white">
              Ver Prévias Grátis
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}
