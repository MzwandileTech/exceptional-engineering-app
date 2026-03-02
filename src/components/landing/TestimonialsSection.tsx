import { Quote, Star, ArrowUpRight, TrendingUp } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const testimonials = [
  {
    quote:
      "This programme fundamentally changed how our team approaches software architecture. Our deployment frequency increased 3x within six months.",
    name: "Thabo Molefe",
    title: "VP Engineering, FinServe Africa",
    metric: "3x Deployment Frequency",
  },
  {
    quote:
      "The practical, hands-on approach meant I could apply learnings to my day job immediately. The Wits certification opened new career doors.",
    name: "Priya Naidoo",
    title: "Senior Developer, RetailTech",
    metric: "Immediate Career Impact",
  },
  {
    quote:
      "We sent our entire platform team. The ROI was clear within the first quarter — fewer incidents, faster releases, happier engineers.",
    name: "David Botha",
    title: "CTO, CloudScale SA",
    metric: "Positive ROI in Q1",
  },
];

const TestimonialsSection = () => (
  <section
    id="testimonials"
    className="py-24 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800"
  >
    <div className="container mx-auto px-6">
      {/* Executive Header */}
      <AnimatedSection>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
              Client <br />
              <span className="italic font-serif text-primary">
                Testimonials.
              </span>
            </h2>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonial Grid - Architectural One-Page Layout */}
      <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
        {testimonials.map((t, i) => (
          <AnimatedSection key={t.name} delay={i * 100}>
            <div className="group p-10 md:p-12 transition-all duration-500 hover:bg-slate-50 dark:hover:bg-slate-900/50 h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp size={14} className="text-primary" />
                  <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                    {t.metric}
                  </span>
                </div>

                <Quote
                  size={24}
                  className="text-slate-200 dark:text-slate-800 mb-6"
                />

                <p className="text-md font-medium text-slate-700 dark:text-slate-300 italic leading-relaxed mb-10">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                  {t.name}
                </h4>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                  {t.title}
                </p>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-[-10px] group-hover:translate-x-0">
                  <span className="text-[9px] font-black uppercase tracking-widest text-primary">
                    Case Study
                  </span>
                  <ArrowUpRight size={10} className="text-primary" />
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
