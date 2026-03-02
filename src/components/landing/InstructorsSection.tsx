import { Award, Linkedin, ArrowUpRight, Globe } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const instructors = [
  {
    name: "Alan Willett",
    role: "Lead Instructor & Co-Founder",
    bio: "Expert consultant and award-winning author of 'Leading the Unleadable' and 'Lead With Speed'. Alan has consulted for NASA, Microsoft, Oracle, and GM over two decades of global practice.",
    imagePlaceholder: "AW",
    linkedin:
      "https://www.linkedin.com/search/results/all/?keywords=alan%20willett",
    credentials: ["Author", "Executive Consultant", "Global Speaker"],
  },
  {
    name: "Julia Mullaney",
    role: "Lead Instructor & Co-Founder",
    bio: "Award-winning engineer and former key contributor at IBM and the Software Engineering Institute (SEI). Architect of the Personal Software Process (PSP) and Team Software Process (TSP).",
    imagePlaceholder: "JM",
    linkedin: "https://www.linkedin.com/in/julia-mullaney-ab6501a/",
    credentials: ["Certified Navigator", "Ex-IBM", "IEEE Chairperson"],
  },
];

const InstructorsSection = () => (
  <section
    id="instructors"
    className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800"
  >
    <div className="container mx-auto px-6">
      {/* Premium Header */}
      <AnimatedSection>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Meet Your <br />
              <span className="italic font-serif text-primary">
                Instructors.
              </span>
            </h2>
          </div>
        </div>
      </AnimatedSection>

      {/* Instructor Grid - Two Column Executive Style */}
      <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
        {instructors.map((inst, i) => (
          <AnimatedSection key={inst.name} delay={i * 100}>
            <div className="group p-10 md:p-14 transition-all duration-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 h-full">
              <div className="flex flex-col md:flex-row gap-10">
                {/* Image Space Wrapper */}
                <div className="relative shrink-0">
                  <div className="w-32 h-40 bg-slate-100 dark:bg-slate-800 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                    {/* SPACE FOR IMAGE ICON / PHOTO */}
                    <div className="w-full h-full flex items-center justify-center text-slate-300 dark:text-slate-600 font-serif italic text-4xl">
                      {inst.imagePlaceholder}
                    </div>
                  </div>
                  <a
                    href={inst.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute -bottom-3 -right-3 w-10 h-10 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-colors shadow-sm"
                  >
                    <Linkedin size={16} />
                  </a>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {inst.credentials.map((cred) => (
                      <span
                        key={cred}
                        className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 border border-slate-200 dark:border-slate-700 text-slate-400"
                      >
                        {cred}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 tracking-tight">
                    {inst.name}
                  </h3>
                  <p className="text-primary text-xs font-black uppercase tracking-widest mb-6">
                    {inst.role}
                  </p>

                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium mb-8">
                    {inst.bio}
                  </p>

                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                    <span className="text-[9px] font-black uppercase tracking-widest text-primary">
                      View Pedigree
                    </span>
                    <ArrowUpRight size={12} className="text-primary" />
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>

      {/* Trust Footer */}
      <AnimatedSection delay={300}>
        <div className="mt-12 flex flex-wrap justify-center gap-x-12 gap-y-4 opacity-40">
          <span className="text-[10px] font-bold uppercase tracking-widest">
            NASA
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Microsoft
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest">
            IBM
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Oracle
          </span>
          <span className="text-[10px] font-bold uppercase tracking-widest">
            General Motors
          </span>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default InstructorsSection;
