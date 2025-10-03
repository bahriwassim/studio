import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  const faqs = [
    {
      question: "Ai-je besoin d’une caisse enregistreuse ?",
      answer: "Non. Un simple ordinateur ou une tablette suffit.",
    },
    {
      question: "Est-ce que je peux encaisser en espèces ?",
      answer: "Oui. Il suffit d’activer l’option “paiement en caisse” lors du paramétrage.",
    },
    {
      question: "Est-ce que ça fonctionne même si le lieu est bruyant ?",
      answer: "Oui. Le client reçoit une notification ou un numéro de commande s’affiche à l’écran.",
    },
    {
      question: "Dois-je acheter du matériel ?",
      answer: "Non, ce n’est pas obligatoire. Mais pour plus de fluidité, vous pouvez commander le pack tablette + imprimante (prix sur demande).",
    },
    {
      question: "Mes clients doivent-ils télécharger une app ?",
      answer: "Non. Tout se passe sur leur navigateur, directement après avoir scanné le QR code.",
    },
  ];

  return (
    <section id="faq" className="bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-semibold">Questions?</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Foire Aux Questions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Voici quelques-unes des questions les plus courantes que nous recevons.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card border-border rounded-lg mb-2 px-4 transition-colors hover:bg-accent">
                <AccordionTrigger className="text-lg text-left hover:text-primary hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
