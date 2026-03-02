import {
  Building2,
  User,
  CheckCircle2,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";

const TransformSection = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900">
      <div className="container mx-auto px-6">
        {/* Compact Header */}
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tighter leading-none">
                Two Paths. One <br />
                <span className="italic font-serif text-primary">
                  Standard.
                </span>
              </h2>
            </div>
          </div>
        </AnimatedSection>

        {/* Split Architecture */}
        <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-100 dark:divide-slate-800 border-y border-slate-100 dark:border-slate-800">
          {/* Left Side: Corporate */}
          <div className="py-12 md:pr-12 group">
            <div className="flex items-center gap-3 mb-8">
              <Building2 size={18} className="text-primary" />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">
                For Companies
              </h3>
            </div>

            <p className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-8 leading-tight">
              Scale your engineering culture and transform capability into a
              competitive advantage.
            </p>

            <ul className="space-y-3 mb-10">
              {[
                "Reduce technical debt and accelerate cycles by up to 30%",
                "Access B-BBEE and SDL funding to optimize investments",
                "Dramatically reduce rework and improve first-time delivery",
                "Create a culture that attracts and retains top talent",
              ].map((text, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-slate-500 dark:text-slate-400"
                >
                  <CheckCircle2
                    size={14}
                    className="text-primary mt-1 shrink-0"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <Button className="h-12 px-8 rounded-none bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-bold text-[11px] uppercase tracking-widest hover:bg-primary transition-colors">
              Schedule A Strategy Call <ArrowRight className="ml-2 w-3 h-3" />
            </Button>
          </div>

          {/* Right Side: Individual */}
          <div className="py-12 md:pl-12 group">
            <div className="flex items-center gap-3 mb-8">
              <User size={18} className="text-primary" />
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 dark:text-white">
                For Individuals
              </h3>
            </div>

            <p className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-8 leading-tight">
              Master engineering excellence and earn a world-recognized Wits
              University qualification.
            </p>

            <ul className="space-y-3 mb-10">
              {[
                "Earn an approved certificate from Wits University",
                "Master principles from world-class global instructors",
                "Develop expertise in managing complex technical debt",
                "Join an elite network of industry-leading engineers",
              ].map((text, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-sm text-slate-500 dark:text-slate-400"
                >
                  <CheckCircle2
                    size={14}
                    className="text-primary mt-1 shrink-0"
                  />
                  <span>{text}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="outline"
              className="h-12 px-8 rounded-none border-slate-200 dark:border-slate-800 text-[11px] font-bold uppercase tracking-widest hover:bg-slate-50 transition-all"
            >
              Apply For Next Intake <ArrowRight className="ml-2 w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TransformSection;
