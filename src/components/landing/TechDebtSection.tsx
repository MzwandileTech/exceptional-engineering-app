import { Activity, Zap, ChevronRight, ChevronLeft } from "lucide-react";
import { useRef } from "react";
import AnimatedSection from "./AnimatedSection";

const debtTypes = [
  {
    title: "Gordian Knots",
    subtitle: "Architectural Entanglement",
    description:
      "Convoluted structures where implementations resemble 'balls of spaghetti.' Change is avoided because the risk of breakage is systemic.",
    impact: "Impact: High Friction",
  },
  {
    title: "Barnacle Ware",
    subtitle: "Feature Creep Accretion",
    description:
      "Core features smothered by custom 'barnacles' for individual clients. Soon, the weight of the specialized code exceeds the value of the platform.",
    impact: "Impact: Bloated Maintenance",
  },
  {
    title: "Glut",
    subtitle: "Systemic Congestion",
    description:
      "A system choked by low-value items. Feature, application, and data glut accumulate until they paralyze performance.",
    impact: "Impact: Performance Paralysis",
  },
  {
    title: "Environmental Drag",
    subtitle: "Operational Friction",
    description:
      "The 'slog through mud.' Byzantine processes, cumbersome tools, and ritualistic meetings that create cumulative drag on delivery speed.",
    impact: "Impact: Reduced Velocity",
  },
  {
    title: "The World Moved On...",
    subtitle: "Technological Obsolescence",
    description:
      "Designs trapped in the past. Relying on out-of-date technology or paradigms that no longer match modern engineering approaches.",
    impact: "Impact: Strategic Irrelevance",
  },
  {
    title: "Trap Doors",
    subtitle: "Foundational Fragility",
    description:
      "Progress derailed by missing or incorrect architectural parts. Quick changes become long-term projects when the foundation gives way.",
    impact: "Impact: Unpredictable Delivery",
  },
  {
    title: "Skill Debt",
    subtitle: "Expertise Mismatch",
    description:
      "Lack of experience in critical domains. Even senior engineers become novices when technology moves faster than their training.",
    impact: "Impact: Knowledge Bottlenecks",
  },
];

const TechnicalDebtSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth / 2
          : scrollLeft + clientWidth / 2;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section id="technical-debt" className="py-24 bg-[#F8FAFC] overflow-hidden">
      <div className="container mx-auto px-6">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
                The 7 Types of{" "}
                <span className="italic font-serif text-primary text-5xl md:text-6xl">
                  Technical Debt.
                </span>
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => scroll("left")}
                className="p-3 rounded-full border border-slate-200 hover:bg-white hover:text-primary transition-all shadow-sm bg-white/50"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={() => scroll("right")}
                className="p-3 rounded-full border border-slate-200 hover:bg-white hover:text-primary transition-all shadow-sm bg-white/50"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </AnimatedSection>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {debtTypes.map((debt, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] snap-start">
              <div className="h-full bg-white border border-slate-100 p-8 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-xl transition-all duration-500 group border-b-4 border-b-transparent hover:border-b-primary">
                <div className="flex justify-between items-start mb-8">
                  <span className="text-4xl font-serif italic text-slate-100 group-hover:text-primary/10 transition-colors">
                    0{i + 1}
                  </span>
                  <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-primary/5 transition-colors">
                    <Zap
                      size={18}
                      className="text-slate-300 group-hover:text-primary transition-colors"
                    />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-2 tracking-tight">
                  {debt.title}
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-primary font-bold mb-6">
                  {debt.subtitle}
                </p>

                <p className="text-slate-500 text-sm leading-relaxed mb-8 min-h-[80px]">
                  {debt.description}
                </p>

                <div className="pt-6 border-t border-slate-50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                    {debt.impact}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="h-[1px] flex-1 bg-slate-100" />

          <div className="h-[1px] flex-1 bg-slate-100" />
        </div>
      </div>
    </section>
  );
};

export default TechnicalDebtSection;
