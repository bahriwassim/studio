'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Package } from "lucide-react";
import { useContactModal } from "@/hooks/use-contact-modal";

export function Pricing() {
  const { setIsOpen } = useContactModal();

  const tiers = [
    {
      name: "Abonnement Mensuel",
      price: "29€",
      period: "/ mois",
      commission: "7% par commande",
      description: "Accès complet à la plateforme, sans engagement. Idéal pour démarrer.",
      features: [
        "Accès illimité à la plateforme",
        "QR codes personnalisés",
        "Suivi des ventes en temps réel",
        "Support WhatsApp 7j/7",
        "Aide à la configuration initiale",
      ],
      cta: "Choisir cette offre",
      isPrimary: true,
      onClick: () => setIsOpen(true),
    },
    {
      name: "Pack Matériel",
      price: "Sur devis",
      period: "",
      commission: "Installation clé-en-main",
      description: "Recevez une tablette et une imprimante thermique prêtes à l'emploi.",
      features: [
        "Tablette pré-configurée",
        "Imprimante thermique de tickets",
        "Prêt à l'emploi dès la réception",
        "Achat unique",
        "Support matériel inclus",
      ],
      cta: "Demander un devis",
      isPrimary: false,
      icon: <Package className="h-8 w-8 text-primary" />,
      onClick: () => setIsOpen(true),
    },
  ];

  return (
    <section id="pricing">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-primary">Tarifs</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Un modèle économique simple et transparent
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choisissez la formule qui correspond à vos besoins. Sans frais cachés.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-md items-start gap-8 lg:max-w-4xl lg:grid-cols-2">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col bg-card transition-all duration-300 ${tier.isPrimary ? 'border-2 border-primary shadow-[0_0_30px_theme(colors.primary/40%)]' : 'border border-border/50 hover:border-accent hover:shadow-[0_0_20px_theme(colors.accent/30%)]'}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-baseline gap-2">
                    {tier.icon}
                    <span>{tier.name}</span>
                  </CardTitle>
                  {tier.isPrimary && <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Recommandé</span>}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </div>
                 <p className="text-sm font-medium">{tier.commission}</p>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={tier.onClick} variant={tier.isPrimary ? 'default' : 'outline'}>
                  {tier.cta}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
