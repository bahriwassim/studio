'use client';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useContactModal } from "@/hooks/use-contact-modal";

export function Hero() {
  const { setIsOpen } = useContactModal();
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center overflow-hidden !py-0">
       {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover animate-pan-image"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-background/20 to-transparent" />
      <div className="relative z-10 container max-w-4xl px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-down [animation-delay:0.2s]">
            Servez plus vite, sans file d’attente.
          </h1>
          <p className="max-w-[700px] text-lg text-foreground/80 md:text-xl animate-fade-in-down [animation-delay:0.4s]">
            La commande et le paiement à table pensés pour les pros de l’événementiel.
          </p>
          <Button size="lg" onClick={() => setIsOpen(true)} className="px-8 py-6 text-lg animate-fade-in-up [animation-delay:0.6s] shadow-lg shadow-primary/30 transform hover:scale-105 transition-transform">
            Réservez votre démo gratuite
          </Button>
        </div>
      </div>
    </section>
  );
}
