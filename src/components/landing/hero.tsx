'use client';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useContactModal } from "@/hooks/use-contact-modal";

export function Hero() {
  const { setIsOpen } = useContactModal();
  const heroImage = PlaceHolderImages.find(img => img.id === 'solution-ordering');

  return (
    <section className="w-full py-24 md:py-32 lg:py-40">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-down [animation-delay:0.2s]">
                Servez plus vite, sans file d’attente.
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl animate-fade-in-down [animation-delay:0.4s]">
                La commande et le paiement à table pensés pour les pros de l’événementiel.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row animate-fade-in-up [animation-delay:0.6s]">
              <Button size="lg" onClick={() => setIsOpen(true)} className="px-8 py-6 text-lg shadow-lg shadow-primary/30 transform hover:scale-105 transition-transform">
                Réservez votre démo gratuite
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center">
            {heroImage && (
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={600}
                height={600}
                className="mx-auto aspect-square overflow-hidden rounded-xl object-contain object-center sm:w-full"
                data-ai-hint={heroImage.imageHint}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
