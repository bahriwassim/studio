import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section id="cta">
      <div className="container">
        <div className="rounded-lg bg-primary p-8 text-center text-primary-foreground md:p-12">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Plus de ventes. Moins d’attente.
            </h2>
            <p className="mx-auto mt-4 max-w-xl">
              Adoptez la solution pensée pour les événements — pas pour les restaurants.
            </p>
            <div className="mt-8">
              <Button size="lg" variant="secondary" className="px-8 py-6 text-lg">
                Je demande une démo gratuite
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
