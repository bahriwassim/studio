import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Frown, Users } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Problem() {
  const queuesImage = PlaceHolderImages.find(img => img.id === 'problem-queues');
  const staffImage = PlaceHolderImages.find(img => img.id === 'problem-staff');

  const problems = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Endless Queues",
      description: "Long waiting times for ordering and payment frustrate attendees and lead to lost sales, diminishing the overall event experience.",
      image: queuesImage,
    },
    {
      icon: <Frown className="h-8 w-8 text-primary" />,
      title: "Overwhelmed Staff",
      description: "Manual order taking and payment processing during peak hours overwhelm your staff, leading to errors and slower service.",
      image: staffImage,
    },
  ];

  return (
    <section id="problem" className="bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">The Problem</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Tired of Event Chaos?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Traditional event management is plagued with inefficiencies that can turn a great event into a stressful ordeal for everyone involved.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 py-12 sm:grid-cols-2">
          {problems.map((problem) => (
            <Card key={problem.title} className="h-full transform transition-all duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="items-center text-center">
                {problem.icon}
                <CardTitle className="text-2xl pt-2">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {problem.image && (
                  <div className="overflow-hidden rounded-lg">
                    <Image
                      src={problem.image.imageUrl}
                      alt={problem.image.description}
                      width={600}
                      height={400}
                      className="aspect-video w-full object-cover"
                      data-ai-hint={problem.image.imageHint}
                    />
                  </div>
                )}
                <p className="text-center text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
