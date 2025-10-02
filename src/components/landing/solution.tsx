import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Solution() {
  const orderingImage = PlaceHolderImages.find(img => img.id === 'solution-ordering');
  const paymentsImage = PlaceHolderImages.find(img => img.id === 'solution-payments');
  const notificationsImage = PlaceHolderImages.find(img => img.id === 'solution-notifications');

  const solutions = [
    {
      value: "ordering",
      trigger: "Table Ordering",
      title: "Seamless QR Code Ordering",
      description: "Attendees can scan a QR code at their table to browse the menu and place orders directly from their smartphones. No more waiting for a server.",
      image: orderingImage,
    },
    {
      value: "payments",
      trigger: "Instant Online Payments",
      title: "Pay in a Tap",
      description: "Integrated online payments allow guests to pay for their orders instantly and securely, splitting bills with ease and eliminating payment queues.",
      image: paymentsImage,
    },
    {
      value: "notifications",
      trigger: "Order Notifications",
      title: "Stay in the Loop",
      description: "Kitchen and bar staff receive orders in real-time on their devices. Attendees get instant notifications when their order is ready for pickup or on its way.",
      image: notificationsImage,
    },
  ];

  return (
    <section id="solution">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">The Solution</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Welcome to Effortless Events
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              EventFlow transforms the attendee experience with a suite of powerful, easy-to-use digital tools.
            </p>
          </div>
        </div>
        <Tabs defaultValue="ordering" className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-lg mx-auto">
            {solutions.map((solution) => (
              <TabsTrigger key={solution.value} value={solution.value}>{solution.trigger}</TabsTrigger>
            ))}
          </TabsList>
          {solutions.map((solution) => (
            <TabsContent key={solution.value} value={solution.value}>
              <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-center">
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold">{solution.title}</h3>
                  <p className="text-muted-foreground">{solution.description}</p>
                </div>
                <div className="flex justify-center">
                  {solution.image && (
                     <Image
                        src={solution.image.imageUrl}
                        alt={solution.image.description}
                        width={800}
                        height={600}
                        className="rounded-lg shadow-2xl"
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
