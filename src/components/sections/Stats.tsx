import Counter from "../ui/Counter";
import Reveal from "../ui/Reveal";

interface StatItem {
  id: string;
  end: number;
  suffix: string;
  decimals?: number;
  label: string;
  color: string;
}

const stats: StatItem[] = [
  { id: "clients", end: 120, suffix: "+", label: "Happy clients", color: "text-brand" },
  { id: "rating", end: 4.9, suffix: "/5", decimals: 1, label: "Average rating", color: "text-coral" },
  { id: "speed", end: 98, suffix: "%", label: "Speed score", color: "text-emerald-500" },
  { id: "support", end: 24, suffix: "/7", label: "Support", color: "text-amber-500" },
];

export default function Stats() {
  return (
    <section id="stats" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Big statement */}
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center md:flex-row md:items-stretch md:gap-8 md:text-left">
          <div className="md:max-w-xs md:border-r-2 md:border-ink/10 md:pr-8 md:text-right">
            <p className="text-gradient-flow text-5xl font-bold sm:text-6xl">
              <Counter end={3} suffix="k+" />
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
              laborum.
            </p>
          </div>
          <h2 className="flex items-center text-3xl font-bold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Successfully completed projects &amp; ideas
          </h2>
        </Reveal>

        {/* Animated counters */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((item, index) => (
            <Reveal key={item.id} delay={index * 100} direction="zoom">
              <div className="group rounded-3xl border border-ink/10 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10">
                <p className={`text-4xl font-bold sm:text-5xl ${item.color}`}>
                  <Counter end={item.end} suffix={item.suffix} decimals={item.decimals ?? 0} />
                </p>
                <p className="mt-2 text-sm font-medium text-ink-soft">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
