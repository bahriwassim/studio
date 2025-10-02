import { BookOpen, LayoutDashboard, Printer, ShieldCheck, Tablet, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Features() {
  const features = [
    {
      icon: <Tablet className="h-8 w-8 text-primary" />,
      title: "Online Cash Register",
      description: "Access a full-featured cash register on any tablet or computer. Manage orders, process payments, and track sales from anywhere.",
    },
    {
      icon: <Printer className="h-8 w-8 text-primary" />,
      title: "Printer Compatibility",
      description: "Seamlessly connect with a wide range of receipt and kitchen printers to integrate with your existing hardware and workflow.",
    },
    {
      icon: <LayoutDashboard className="h-8 w-8 text-primary" />,
      title: "Real-time Dashboards",
      description: "Monitor your event's performance with live data on sales, order volume, and popular items. Make informed decisions on the fly.",
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: "Customizable Menus",
      description: "Create and update digital menus in minutes. Add images, descriptions, and modifiers to entice attendees and streamline ordering.",
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: "Secure Payments",
      description: "Offer a variety of secure payment options, including credit/debit cards and digital wallets, with PCI-compliant processing.",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Staff Management",
      description: "Assign roles and permissions to your staff. Track performance and manage access to ensure smooth and secure operations.",
    },
  ];

  return (
    <section id="features" className="bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Features</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Packed with Powerful Tools
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Everything you need to run a successful event, all in one platform.
            </p>
          </div>
        </div>
        <div className="mx-auto grid justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col">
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
