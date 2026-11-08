import Accordion from "../ui/Accordion";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { faqs } from "../../data/faqs";

export default function Faq() {
  return (
    <section id="faq" className="bg-brand-light/50 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions? Answers."
            description="Everything you might want to know before we start working together."
          />
        </Reveal>
        <Reveal delay={120}>
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
