'use client';
import { Button } from "@/components/ui/button";
import { useContactModal } from "@/hooks/use-contact-modal";
import { Card } from "@/components/ui/card";
import { Sandwich, Pizza, Beer } from "lucide-react";

export function Hero() {
  const { setIsOpen } = useContactModal();

  return (
    <section className="w-full pt-24 pb-12 md:pt-32 md:pb-20 lg:pt-40 lg:pb-24">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in-down [animation-delay:0.2s]">
              Servez plus vite, sans file d’attente.
            </h1>
            <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl animate-fade-in-down [animation-delay:0.4s]">
              La commande et le paiement à table pensés pour les pros de l’événementiel.
            </p>
          </div>
          
          <div className="relative w-full max-w-2xl mx-auto animate-fade-in-up [animation-delay:0.6s]">
            <Card className="p-4 bg-gray-100/50 dark:bg-gray-800/50 rounded-2xl shadow-2xl shadow-gray-300/30 dark:shadow-black/30">
                <div className="grid grid-cols-3 gap-3">
                    <Card className="p-3 animate-fade-in-up [animation-delay:0.8s] flex flex-col items-center justify-center aspect-square bg-background/70">
                        <Sandwich className="h-8 w-8 text-primary" />
                        <span className="mt-2 font-semibold">Burger</span>
                        <span className="text-sm text-muted-foreground">8.50€</span>
                    </Card>
                    <Card className="p-3 animate-fade-in-up [animation-delay:1s] flex flex-col items-center justify-center aspect-square bg-primary text-primary-foreground shadow-lg scale-105">
                        <Pizza className="h-8 w-8" />
                        <span className="mt-2 font-semibold">Pizza</span>
                        <span className="text-sm text-primary-foreground/80">12.00€</span>
                    </Card>
                    <Card className="p-3 animate-fade-in-up [animation-delay:1.2s] flex flex-col items-center justify-center aspect-square bg-background/70">
                        <Beer className="h-8 w-8 text-primary" />
                        <span className="mt-2 font-semibold">Bière</span>
                        <span className="text-sm text-muted-foreground">5.00€</span>
                    </Card>
                </div>
                <Card className="mt-3 p-4 animate-fade-in-up [animation-delay:1.4s] bg-background/70">
                    <div className="flex justify-between items-center">
                        <span className="font-semibold text-lg">Total</span>
                        <span className="font-bold text-2xl text-primary">25.50€</span>
                    </div>
                </Card>
            </Card>
          </div>

          <div className="flex flex-col gap-2 min-[400px]:flex-row animate-fade-in-up [animation-delay:1.6s]">
            <Button size="lg" onClick={() => setIsOpen(true)} className="px-8 py-6 text-lg shadow-lg shadow-primary/30 transform hover:scale-105 transition-transform">
              Réservez votre démo gratuite
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
