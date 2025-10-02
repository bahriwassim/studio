'use client';
import { Button } from "@/components/ui/button";
import { useContactModal } from "@/hooks/use-contact-modal";

export function Cta() {
  const { setIsOpen } = useContactModal();
  return (
    <section id="cta">
      <div className="container">
        <div className="rounded-lg bg-secondary p-8 text-center md:p-12">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Plus de ventes. Moins d’attente.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Adoptez la solution pensée pour les événements — pas pour les restaurants.
            </p>
            <div className="mt-8">
              <Button size="lg" onClick={() => setIsOpen(true)} className="px-8 py-6 text-lg">
                Je demande une démo gratuite
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
