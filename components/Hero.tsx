import Link from "next/link";
import HeroMascot from "@/components/mascot/HeroMascot";
import AnimatedTitle from "@/components/animations/AnimatedTitle";

export default function Hero() {
  return (
    <section className="flex-1 flex items-center justify-center px-4 sm:px-6 md:px-12 pt-4 pb-8 md:py-10 lg:py-12 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center w-full">
        
        {/* Colonna Testi */}
        <div className="md:col-span-7 flex flex-col items-center md:items-start text-center md:text-left order-2 md:order-1">
          
          {/* Badge Ruolo */}
          <span className="px-3.5 py-2 mb-3.5 text-xs font-bold tracking-wider uppercase bg-[#fde047] text-[#13032b] light:bg-[#13032b] light:text-[#fde047] rounded-full border-2 border-[#7C3AED] shadow-md">
            Web Developer & Creative Mind
          </span>
          
          {/* Titolo Principale Animato */}
          <AnimatedTitle
            as="h1"
            lines={[
              "Building high-performance",
              "web apps with",
              "distinctive design.",
            ]}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight mb-4 leading-[1.08]"
          />
          
          {/* Sottotitolo / Descrizione */}
          <p className="text-[#f3e8ff] light:text-[#13032b] text-sm sm:text-base lg:text-lg mb-6 md:mb-7 max-w-2xl leading-relaxed font-medium opacity-90">
            Bridging technical precision and visual craftsmanship. From modern Next.js architectures and headless backends to robust database setups, I build scalable digital products tailored for remote teams worldwide.
          </p>
          
          {/* Pulsanti Call to Action */}
          <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full sm:w-auto justify-center md:justify-start">
            <Link 
              href="Projects" 
              className="px-6 sm:px-7 py-3 font-bold bg-transparent border-2 border-current rounded-xl hover:bg-black/5 light:hover:bg-white/5 active:scale-95 text-center text-sm sm:text-base
                          hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Explore Projects
            </Link>
            <Link 
              href="Contact" 
              className="px-6 sm:px-7 py-3 font-bold bg-transparent border-2 border-current rounded-xl hover:bg-black/5 light:hover:bg-white/5 active:scale-95 text-center text-sm sm:text-base
                          hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200 cursor-pointer"
            >
              Let's Connect
            </Link>
          </div>

        </div>

        {/* Colonna Destra: Mascotte Vettoriale Colorata */}
        <div className="md:col-span-5 flex justify-center items-center order-1 md:order-2">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 xl:w-96 xl:h-96">

            <HeroMascot />

          </div>
        </div>

      </div>
    </section>
  );
}