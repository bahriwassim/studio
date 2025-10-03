import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Problem() {
  const problems = [
    {
      title: "Les files d’attente interminables",
      description: "Les files d’attente font perdre des ventes et frustrent vos clients.",
      image: PlaceHolderImages.find(img => img.id === 'problem-queues'),
    },
    {
      title: "Le staff est débordé",
      description: "Pendant les pics d'affluence, le personnel est sous pression, ce qui augmente le risque d'erreurs.",
      image: PlaceHolderImages.find(img => img.id === 'problem-staff'),
    },
    {
      title: "L’expérience client se dégrade",
      description: "Une mauvaise expérience due à l'attente peut ternir la réputation de votre événement.",
      image: PlaceHolderImages.find(img => img.id === 'problem-experience'),
    },
  ];

  return (
    <section id="problem">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Votre service de restauration est un défi ?
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
             Que vous organisiez un salon, un festival ou une soirée éphémère, votre priorité est de fluidifier l’expérience client sans mobiliser une infrastructure lourde ou complexe.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-12 sm:grid-cols-1 lg:grid-cols-3">
          {problems.map((problem) => (
            <div key={problem.title} className="group relative flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2">
               {problem.image && (
                  <div className="overflow-hidden rounded-lg border border-primary/20 shadow-lg shadow-primary/10">
                    <Image
                      src={problem.image.imageUrl}
                      alt={problem.image.description}
                      width={600}
                      height={400}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      data-ai-hint={problem.image.imageHint}
                    />
                  </div>
                )}
              <h3 className="text-2xl font-bold pt-6">{problem.title}</h3>
              <p className="mt-2 text-muted-foreground">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
