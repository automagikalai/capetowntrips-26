import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";

/** A gentle closing call to action for articles: invites a question, never pushes a booking. */
export function SoftCta() {
  return (
    <section className="bg-cape-slate py-[76px] text-center text-white max-sm:py-[60px]">
      <div className="container-page">
        <Eyebrow onDark>Want a hand?</Eyebrow>
        <h2 className="mx-auto mb-3.5 mt-4 max-w-[720px] text-[clamp(1.9rem,3.6vw,3rem)] text-white!">
          Tell us your dates and we’ll help shape the trip.
        </h2>
        <p className="mx-auto max-w-[560px] text-[1.08rem] text-white/80!">
          Ask us anything, or send a short enquiry. There’s no payment online, no obligation, and we’ll call to talk it through.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3.5">
          <Button variant="gold" href="/contact">Ask us a question</Button>
          <Button variant="ghost" href="/tours">Browse our tours</Button>
        </div>
      </div>
    </section>
  );
}
