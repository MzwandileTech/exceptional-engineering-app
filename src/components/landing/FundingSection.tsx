import {
  ShieldCheck,
  CheckCircle2,
  ArrowUpRight,
  Landmark,
  PieChart,
  Users,
  Wallet,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const corporatePaths = [
  {
    title: "Skills Development Levy (SDL)",
    desc: "Utilize your company's SDL contributions to claim back up to 20% through SETA grants. Align training with your WSP and ATR.",
    icon: Landmark,
    points: [
      "SETA Grant eligibility",
      "Tax incentive benefits",
      "WSP/ATR Alignment",
    ],
  },
  {
    title: "B-BBEE Scorecard",
    desc: "Earn up to 20 points on your scorecard. Our program qualifies for skills development initiatives for black employees.",
    icon: PieChart,
    points: [
      "Scorecard optimization",
      "Employment equity",
      "Targeted development",
    ],
  },
];

const individualPaths = [
  {
    title: "Employer Sponsorship",
    desc: "Leverage your L&D budget. We provide a structured 'Request for Funding' guide to help you build your internal business case.",
    icon: Users,
    points: [
      "ROI-focused proposal",
      "Leadership alignment",
      "Corporate offering",
    ],
  },
  {
    title: "Flexible Payment Plans",
    desc: "Pay upfront or choose our 3-part payment plan for courses 10 weeks and longer to spread the investment over time.",
    icon: Wallet,
    points: ["0% Interest options", "Extended terms", "Secure financing"],
  },
];

const FundingSection = () => (
  <section
    id="funding"
    className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800"
  >
    <div className="container mx-auto px-6">
      {/* Executive Header */}
      <AnimatedSection>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Fund Your <br />
              <span className="italic font-serif text-primary">Training.</span>
            </h2>
          </div>
        </div>
      </AnimatedSection>

      {/* Main Framework Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
        {/* Combine Corporate and Individual for a single row effect */}
        {[...corporatePaths, ...individualPaths].map((path, i) => (
          <AnimatedSection key={path.title} delay={i * 100}>
            <div className="group p-10 transition-all duration-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 h-full flex flex-col">
              <div className="mb-8 flex justify-between items-start">
                <div className="w-10 h-10 bg-slate-50 dark:bg-slate-900 rounded-lg flex items-center justify-center text-primary border border-slate-100 dark:border-slate-800">
                  <path.icon size={20} />
                </div>
                <span className="text-[10px] font-black text-slate-300 dark:text-slate-700 tracking-widest">
                  {i < 2 ? "CORPORATE" : "INDIVIDUAL"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 tracking-tight leading-tight">
                {path.title}
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8 flex-grow">
                {path.desc}
              </p>

              <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                {path.points.map((point) => (
                  <div key={point} className="flex items-center gap-2">
                    <CheckCircle2 size={12} className="text-primary" />
                    <span className="text-[10px] font-bold uppercase tracking-tight text-slate-900 dark:text-slate-200">
                      {point}
                    </span>
                  </div>
                ))}

                <div className="pt-4 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary">
                    Inquire Now
                  </span>
                  <ArrowUpRight size={10} className="text-primary" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Trust Footer */}
      <AnimatedSection delay={500}>
        <div className="mt-12 text-center">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.4em]">
            Wits University Accredited • SETA Compliant • B-BBEE Scorecard
            Optimized
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default FundingSection;
