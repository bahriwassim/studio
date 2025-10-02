import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { UtensilsCrossed, Bell, ShoppingBag } from "lucide-react";

export function Solution() {
  const orderingImage = PlaceHolderImages.find(img => img.id === 'solution-ordering');
  const notificationsImage = PlaceHolderImages.find(img => img.id === 'solution-notifications');
  const takeawayImage = PlaceHolderImages.find(img => img.id === 'solution-takeaway');

  const solutions = [
    {
      value: "service",
      trigger: "Service à table",
      icon: <UtensilsCrossed className="mr-2 h-4 w-4" />,
      title: "Commande et service à table",
      description: "Vos clients scannent un QR code unique par table, commandent et paient en ligne. Un serveur leur apporte leur commande.",
      image: orderingImage,
    },
    {
      value: "counter",
      trigger: "Retrait au comptoir",
      icon: <Bell className="mr-2 h-4 w-4" />,
      title: "Notification et retrait au comptoir",
      description: "Le client est notifié par SMS ou sur un écran quand sa commande est prête et vient la chercher au comptoir.",
      image: notificationsImage,
    },
    {
      value: "takeaway",
      trigger: "Commande à emporter",
      icon: <ShoppingBag className="mr-2 h-4 w-4" />,
      title: "QR code pour la vente à emporter",
      description: "Le client scanne un QR code sur un panneau, commande, paie, et attend sa notification pour récupérer sa commande.",
      image: takeawayImage,
    },
  ];

  return (
    <section id="solution">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-primary">La Solution</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Une solution simple, 100% adaptée aux événements
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Optimisez votre service avec des cas d'usage flexibles et efficaces.
            </p>
          </div>
        </div>
        <Tabs defaultValue="service" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto bg-secondary">
            {solutions.map((solution) => (
              <TabsTrigger key={solution.value} value={solution.value} className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                {solution.icon}
                {solution.trigger}
              </TabsTrigger>
            ))}
          </TabsList>
          {solutions.map((solution) => (
            <TabsContent key={solution.value} value={solution.value}>
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-primary">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </div>
                <div className="flex justify-center">
                  {solution.image && (
                     <Image
                        src={solution.image.imageUrl}
                        alt={solution.image.description}
                        width={800}
                        height={600}
                        className="rounded-lg shadow-2xl shadow-primary/20 transition-all duration-300 hover:scale-105"
                        data-ai-hint={solution.image.imageHint}
                      />
                  )}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
