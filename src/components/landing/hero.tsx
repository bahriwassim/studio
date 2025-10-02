import Image from "next/image";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  return (
    <section className="relative w-full h-[80vh] min-h-[600px] flex items-center justify-center text-center !py-0">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
      <div className="relative z-10 container max-w-4xl px-4 md:px-6">
        <div className="flex flex-col items-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Servez plus vite, sans file d’attente.
          </h1>
          <p className="max-w-[700px] text-lg text-gray-200 md:text-xl">
            La commande et le paiement à table pensés pour les pros de l’événementiel.
          </p>
          <Button size="lg" className="px-8 py-6 text-lg">
            Réservez votre démo gratuite
          </Button>
        </div>
      </div>
    </section>
  );
}
