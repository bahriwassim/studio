import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { UtensilsCrossed, Bell, ShoppingBag } from "lucide-react";

export function Solution() {

  const solutions = [
    {
      value: "service",
      icon: <UtensilsCrossed className="h-10 w-10 text-primary" />,
      title: "Commande et service à table",
      description: "Vos clients scannent un QR code unique par table, commandent et paient en ligne. Un serveur leur apporte leur commande.",
      image: PlaceHolderImages.find(img => img.id === 'solution-ordering'),
    },
    {
      value: "counter",
      icon: <Bell className="h-10 w-10 text-primary" />,
      title: "Notification et retrait au comptoir",
      description: "Le client est notifié par SMS ou sur un écran quand sa commande est prête et vient la chercher au comptoir.",
      image: PlaceHolderImages.find(img => img.id === 'solution-notifications'),
    },
    {
      value: "takeaway",
      icon: <ShoppingBag className="h-10 w-10 text-primary" />,
      title: "QR code pour la vente à emporter",
      description: "Le client scanne un QR code sur un panneau, commande, paie, et attend sa notification pour récupérer sa commande.",
      image: PlaceHolderImages.find(img => img.id === 'solution-takeaway'),
    },
  ];

  return (
    <section id="solution" className="bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">La Solution</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Une solution simple, 100% adaptée aux événements
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Optimisez votre service avec des cas d'usage flexibles et efficaces.
            </p>
          </div>
        </div>
        
        <div className="grid gap-16">
          {solutions.map((solution, index) => (
            <div key={solution.value} className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
              <div className={`flex flex-col justify-center space-y-4 ${index % 2 === 0 ? 'md:order-last' : ''}`}>
                <div className="flex items-center gap-4">
                   {solution.icon}
                   <h3 className="text-3xl font-bold">{solution.title}</h3>
                </div>
                <p className="text-muted-foreground md:text-lg">{solution.description}</p>
              </div>
              {solution.image && (
                <div className="group relative">
                  <Image
                    src={solution.image.imageUrl}
                    alt={solution.image.description}
                    width={600}
                    height={400}
                    className="aspect-video w-full overflow-hidden rounded-xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={solution.image.imageHint}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
