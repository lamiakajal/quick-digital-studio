import ButtonLink from "../ui/ButtonLink";
import Reveal from "../ui/Reveal";

export default function CallToAction() {
  return (
    <section aria-labelledby="cta-title" className="bg-surface px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <Reveal direction="zoom">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand-dark to-[#7a5cff] px-6 py-14 text-center shadow-2xl shadow-brand/30 sm:px-12 sm:py-20">
          {/* Moving decorations */}
          <div aria-hidden="true" className="animate-drift absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl" />
          <div aria-hidden="true" style={{ animationDelay: "-8s" }} className="animate-drift absolute -bottom-20 -right-10 h-72 w-72 rounded-full bg-coral/30 blur-3xl" />
          <div aria-hidden="true" className="animate-spin-slow absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border-2 border-dashed border-white/25" />
          <div aria-hidden="true" className="animate-spin-reverse absolute -left-20 top-1/3 h-52 w-52 rounded-full border-2 border-dashed border-white/20" />

          <div className="relative">
            <h2 id="cta-title" className="mx-auto max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Ready to amplify your online business?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-white/80 sm:text-lg">
              Tell me about your idea. You will get a friendly reply within 24 hours, no strings attached.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href="/#contact" variant="white" arrow>
                Start your project
              </ButtonLink>
              <ButtonLink
                href="/#work"
                variant="ghost"
                shimmerDelay="1.2s"
                className="border-white/40! bg-transparent! text-white! hover:bg-white/10!"
              >
                Browse our work
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
