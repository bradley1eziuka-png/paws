import { SectionHeading } from "./section-heading";

const STEPS = [
  {
    number: "1",
    title: "Request Your Free Estimate",
    description:
      "Tell us where you live, how many dogs you have and what type of cleanup you need.",
  },
  {
    number: "2",
    title: "Find the Right Cleanup Plan",
    description:
      "We'll assess your yard and discuss the best service frequency for your household. If an initial spring cleanup is needed, we'll explain the pricing before you get started.",
  },
  {
    number: "3",
    title: "Enjoy Your Yard Again",
    description:
      "Receive arrival and completion notifications when your scheduled cleanup takes place.",
  },
];

export function Process() {
  return (
    <section id="how-it-works" className="section-pad scroll-mt-24 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="Getting Started Is as Easy as 1, 2, 3"
          description="Three simple steps from your first message to a cleaner yard."
        />

        <div className="relative mt-16">
          <div
            className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-0.5 bg-border sm:block"
            aria-hidden
          />
          <ol className="grid gap-10 sm:grid-cols-3 sm:gap-8">
            {STEPS.map((step) => (
              <li key={step.number} className="relative flex flex-col items-center text-center">
                <span className="flex size-14 items-center justify-center rounded-full border-2 border-primary bg-accent font-display text-xl font-black text-primary shadow-sm">
                  {step.number}
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-primary">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-[0.95rem] leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
