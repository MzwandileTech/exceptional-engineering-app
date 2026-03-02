import { Heart, Star, Target, Users, Zap, ArrowUpRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const factors = [
  {
    icon: Heart,
    title: "Commitment",
    desc: "Full immersion with dedicated mentorship, regular check-ins, and accountability structures that ensure completion and mastery.",
    num: "01",
  },
  {
    icon: Star,
    title: "Quality",
    desc: "Industry-leading curriculum designed by practitioners with decades of real-world engineering leadership experience.",
    num: "02",
  },
  {
    icon: Target,
    title: "Value",
    desc: "Measurable outcomes tied to engineering KPIs — from reduced cycle time to improved code quality and team velocity.",
    num: "03",
  },
  {
    icon: Users,
    title: "Culture",
    desc: "Build a culture of engineering excellence that attracts top talent and retains your best engineers long-term.",
    num: "04",
  },
];

const XFactorsSection = () => (
  <section
    id="xfactors"
    className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900"
  >
    <div className="container mx-auto px-6">
      {/* Premium Header Architecture */}
      <AnimatedSection>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              The X-Factors of <br />
              <span className="italic font-serif text-primary">
                Excellence.
              </span>
            </h2>
          </div>
        </div>
      </AnimatedSection>

      {/* Grid Architecture - One Page Friendly */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
        {factors.map((f, i) => (
          <AnimatedSection key={f.title} delay={i * 100}>
            <div className="group p-10 transition-all duration-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 h-full relative">
              {/* Vertical Labeling */}
              <div className="flex justify-between items-start mb-12">
                <span className="text-[10px] font-black text-slate-300 dark:text-slate-700 tracking-widest group-hover:text-primary transition-colors">
                  PHASE // {f.num}
                </span>
                <f.icon
                  size={18}
                  className="text-slate-400 group-hover:text-primary transition-colors"
                />
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight">
                {f.title}
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8">
                {f.desc}
              </p>

              {/* Minimalist interactive element */}
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-[9px] font-bold uppercase tracking-widest text-primary">
                  Mastery Focus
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

export default XFactorsSection;
