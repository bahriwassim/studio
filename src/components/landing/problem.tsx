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

        <div className="grid gap-16">
          {problems.map((problem, index) => (
            <div key={problem.title} className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
              <div className={`flex flex-col justify-center space-y-4 ${index % 2 === 1 ? 'md:order-last' : ''}`}>
                <h3 className="text-3xl font-bold">{problem.title}</h3>
                <p className="text-muted-foreground md:text-lg">{problem.description}</p>
              </div>
              {problem.image && (
                <div className="group relative">
                  <Image
                    src={problem.image.imageUrl}
                    alt={problem.image.description}
                    width={600}
                    height={400}
                    className="aspect-video w-full overflow-hidden rounded-xl object-cover shadow-2xl transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={problem.image.imageHint}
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
