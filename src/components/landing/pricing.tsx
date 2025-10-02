import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";

export function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$49",
      period: "/event/day",
      commission: "2.0% + 25c",
      description: "Perfect for small to medium-sized events getting started with digital ordering.",
      features: [
        "Up to 500 orders",
        "QR Code Ordering",
        "Online Payments",
        "Basic Analytics",
        "Email Support",
      ],
      cta: "Get Started",
      isPrimary: false,
    },
    {
      name: "Pro",
      price: "$99",
      period: "/event/day",
      commission: "1.5% + 25c",
      description: "For larger events that need advanced features and dedicated support.",
      features: [
        "Unlimited orders",
        "All Starter features",
        "Real-time Dashboards",
        "Menu Customization",
        "Priority Support",
      ],
      cta: "Request a Demo",
      isPrimary: true,
    },
  ];

  return (
    <section id="pricing">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Pricing</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Simple, Transparent Pricing
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose the plan that's right for your event. No hidden fees, no surprises.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-md items-start gap-8 lg:max-w-4xl lg:grid-cols-2">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`flex flex-col ${tier.isPrimary ? 'border-primary shadow-2xl' : ''}`}>
              <CardHeader>
                <CardTitle className="flex items-baseline gap-2">
                  <span>{tier.name}</span>
                  {tier.isPrimary && <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">Most Popular</span>}
                </CardTitle>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-sm text-muted-foreground">{tier.period}</span>
                </div>
                 <p className="text-sm font-medium">Payment Commission: {tier.commission}</p>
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
                <Button className="w-full" variant={tier.isPrimary ? 'default' : 'outline'}>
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
