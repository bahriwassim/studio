import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Users, Annoyed } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Problem() {
  const queuesImage = PlaceHolderImages.find(img => img.id === 'problem-queues');
  const staffImage = PlaceHolderImages.find(img => img.id === 'problem-staff');
  const experienceImage = PlaceHolderImages.find(img => img.id === 'problem-experience');


  const problems = [
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Les files d’attente interminables",
      description: "Les files d’attente font perdre des ventes et frustrent vos clients.",
      image: queuesImage,
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Le staff est débordé",
      description: "Pendant les pics d'affluence, le personnel est sous pression, ce qui augmente le risque d'erreurs.",
      image: staffImage,
    },
    {
      icon: <Annoyed className="h-8 w-8 text-primary" />,
      title: "L’expérience client se dégrade",
      description: "Une mauvaise expérience due à l'attente peut ternir la réputation de votre événement.",
      image: experienceImage,
    },
  ];

  return (
    <section id="problem" className="bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Votre service de restauration est un défi ?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
             Que vous organisiez un salon, un festival ou une soirée éphémère, votre priorité est de fluidifier l’expérience client sans mobiliser une infrastructure lourde ou complexe.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <Card key={problem.title} className="h-full bg-background border-border/50 transition-all duration-300 hover:border-accent hover:shadow-[0_0_20px_theme(colors.accent/30%)]">
               {problem.image && (
                  <div className="overflow-hidden rounded-t-lg">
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
              <CardHeader className="items-center text-center">
                {problem.icon}
                <CardTitle className="text-2xl pt-2">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">{problem.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
