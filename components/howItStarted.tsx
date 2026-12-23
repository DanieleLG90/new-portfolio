import Image from "next/image";

export default function HowItStarted() {
  return (
    <section
      id="how-it-started"
      className="mt-20 pt-10 border-t border-yellow-300/20"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center">

        {/* Screenshot del vecchio portfolio */}
        <div className="md:col-span-5 order-1">
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden border-2 border-yellow-300/30 light:border-[#13032b] bg-purple-950 light:bg-purple-950 shadow-xl">
            <Image
              src="/img-progetti/vecchio-portfolio.png"
              alt="First portfolio — Projects page, 2024"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Testo */}
        <div className="md:col-span-7 order-2">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-yellow-300 light:text-[#7C3AED] mb-3">
            2024 · First portfolio
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-yellow-300 light:text-[#13032b] mb-4">
            How it started
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-purple-100 light:text-[#13032b] opacity-90 max-w-xl">
            Hand-coded HTML, CSS and JavaScript, no framework. Seven practice
            projects — a quiz game, a food ordering app, a unit converter — each
            one teaching layout, state management and shipping to production.
            No clients yet, just a lot of building.
          </p>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-purple-100 light:text-[#13032b] opacity-90 max-w-xl">
            From there: React, Next.js, TypeScript, headless architectures, and
            real projects live in production.
          </p>
        </div>

      </div>
    </section>
  );
}