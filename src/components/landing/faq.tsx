import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  const faqs = [
    {
      question: "What kind of events is EventFlow suitable for?",
      answer: "EventFlow is designed for a wide range of events, including festivals, concerts, food truck rallies, beer gardens, and any event with food and beverage sales. Its flexible setup can be adapted to almost any venue.",
    },
    {
      question: "Is any special hardware required?",
      answer: "No special hardware is needed for your attendees. They can use their own smartphones. For your staff, EventFlow's cash register works on any modern tablet or computer with an internet browser. You can also connect standard receipt and kitchen printers.",
    },
    {
      question: "How do I receive payments?",
      answer: "Payments are processed securely through our integrated payment provider and are deposited directly into your bank account. You can track all transactions in real-time through your dashboard.",
    },
    {
      question: "Can I try EventFlow before committing?",
      answer: "Absolutely! We offer a free, no-obligation demo where we'll walk you through the platform and show you how it can be tailored to your specific event. Just click the 'Request a Free Demo' button to get started.",
    },
  ];

  return (
    <section id="faq" className="bg-card">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Questions?</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Here are some of the most common questions we get about EventFlow.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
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
