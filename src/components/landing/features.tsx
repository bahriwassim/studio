import { Tablet, Printer, CreditCard, Coins, QrCode, BarChart } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Features() {
  const features = [
    {
      icon: <Tablet className="h-8 w-8 text-primary" />,
      title: "Caisse en ligne",
      description: "Accessible sur tablette ou ordinateur pour une gestion centralisée.",
    },
    {
      icon: <Printer className="h-8 w-8 text-primary" />,
      title: "Compatible imprimantes",
      description: "S'intègre avec vos imprimantes de cuisine pour tickets thermiques ou écrans.",
    },
    {
      icon: <CreditCard className="h-8 w-8 text-primary" />,
      title: "Paiement rapide",
      description: "Acceptez Apple Pay, Google Pay et les cartes bancaires pour des transactions fluides.",
    },
    {
      icon: <Coins className="h-8 w-8 text-primary" />,
      title: "Option paiement en caisse",
      description: "Flexibilité pour les clients qui préfèrent payer en espèces.",
    },
    {
      icon: <QrCode className="h-8 w-8 text-primary" />,
      title: "QR codes personnalisés",
      description: "Générez des codes par table, par zone ou pour la vente à emporter.",
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: "Dashboard temps réel",
      description: "Suivez les commandes et les paiements en direct pour optimiser vos opérations.",
    },
  ];

  return (
    <section id="features" className="bg-transparent">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-accent/50 px-3 py-1 text-sm text-primary font-semibold">Fonctionnalités</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Des outils puissants pour votre événement
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Tout ce dont vous avez besoin pour gérer votre service de restauration efficacement.
            </p>
          </div>
        </div>
        <div className="mx-auto grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col bg-card/50 backdrop-blur-sm border border-primary/20 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2">
              <CardHeader>
                {feature.icon}
                <CardTitle className="pt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
