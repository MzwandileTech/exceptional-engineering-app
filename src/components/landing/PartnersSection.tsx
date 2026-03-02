import {
  Building2,
  GraduationCap,
  Sparkles,
  Award,
  ArrowUpRight,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const partners = [
  {
    name: "Tshimologong",
    logo: "/tshimologong-dark-logo.svg", // Replace with your actual path
    description:
      "Africa's premier digital innovation precinct, facilitating the intersection of hardware and software entrepreneurship.",
    icon: Building2,
    badge: "Innovation Hub",
  },
  {
    name: "Wits University",
    logo: "/wits-logo.svg", // Replace with your actual path
    description:
      "A global research powerhouse providing the academic rigour and engineering excellence that anchors our curriculum.",
    icon: GraduationCap,
    badge: "Academic Authority",
  },
  {
    name: "Exceptional Difference",
    logo: "/exceptional-difference.png", // Replace with your actual path
    description:
      "Architects of the systematic technical debt elimination frameworks used by high-growth engineering teams globally.",
    icon: Sparkles,
    badge: "Methodology Partner",
  },
];

const PartnersSection = () => {
  return (
    <section
      id="program"
      className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900"
    >
      <div className="container mx-auto px-6">
        {/* Architectural Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
                Strategic <br />
                <span className="italic font-serif text-primary">
                  Partners.
                </span>
              </h2>
            </div>
          </div>
        </AnimatedSection>

        {/* Triple Column Institutional Grid with Logo Integration */}
        <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
          {partners.map((p, i) => (
            <AnimatedSection key={p.name} delay={i * 100}>
              <div className="group p-12 transition-all duration-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 h-full relative overflow-hidden">
                {/* Logo Area */}
                <div className="h-16 mb-12 flex items-center">
                  <img
                    src={p.logo}
                    alt={`${p.name} logo`}
                    className="h-10 w-auto object-contain grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                  />
                </div>

                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-black text-slate-300 dark:text-slate-700 tracking-[0.2em] uppercase group-hover:text-primary transition-colors">
                    {p.badge}
                  </span>
                  <p.icon
                    size={16}
                    className="text-slate-300 group-hover:text-primary transition-colors"
                  />
                </div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                  {p.name}
                </h3>

                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8">
                  {p.description}
                </p>

                {/* Aesthetic Detail */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary">
                    Entity Profile
                  </span>
                  <ArrowUpRight size={10} className="text-primary" />
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
