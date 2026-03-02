import {
  ArrowRight,
  Terminal,
  Sparkles,
  PlayCircle,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#F8FAFC]">
    {/* Subtle Architectural Grid */}
    <div
      className="absolute inset-0 z-0 opacity-[0.03]"
      style={{
        backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
      }}
    />

    {/* Soft, High-Key Light Orbs */}
    <div className="absolute inset-0 z-0">
      <div className="absolute top-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-primary/10 blur-[100px]" />
      <div className="absolute bottom-[10%] left-[-5%] w-[20%] h-[20%] rounded-full bg-blue-400/10 blur-[80px]" />
    </div>

    <div className="container relative z-10 px-4 text-center">
      <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-black/5 bg-white shadow-sm mb-10 animate-fade-in">
        <Layers className="w-3.5 h-3.5 text-primary" />
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.25em]">
          Wits University • Tshimologong • Exceptional Difference
        </span>
      </div>

      <h1 className="text-5xl md:text-8xl font-extrabold tracking-tight mb-8 text-slate-900 leading-[1.05]">
        Master the Art of <br />
        <span className="text-primary italic font-serif">
          Technical Wealth.
        </span>
      </h1>

      <div className="max-w-2xl mx-auto mb-12">
        <p className="text-lg md:text-xl text-slate-600 font-medium leading-relaxed">
          Legacy systems aren't a life sentence.
        </p>
        <p className="text-base md:text-lg text-slate-400 leading-relaxed mt-4">
          The Exceptional Engineering masterclass transforms the "slog" of
          technical debt into a strategic asset. We bridge the gap between
          architectural theory and your reality, empowering your teams to
          deliver 10x the value.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <Button
          size="lg"
          className="h-14 px-10 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-lg transition-all hover:shadow-primary/20"
        >
          Begin The Journey <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
        <a
          href="https://youtu.be/B5paoViKK2c"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button
            variant="outline"
            size="lg"
            className="h-14 px-10 border-slate-200 text-slate-600 hover:bg-white hover:text-primary rounded-full transition-all"
          >
            Exceptional Difference <PlayCircle className="ml-2 w-4 h-4" />
          </Button>
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
