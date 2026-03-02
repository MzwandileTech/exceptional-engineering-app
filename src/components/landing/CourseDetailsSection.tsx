import {
  Calendar,
  Clock,
  Award,
  DollarSign,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  Target,
  Users,
  Layout,
  Lightbulb,
  FileText,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "./AnimatedSection";

const courseMetrics = [
  { icon: Calendar, label: "Duration", value: "9 Months" },
  { icon: Clock, label: "Effort", value: "4-6 Weekly Hours" },
  { icon: Layout, label: "Notional Hours", value: "113.5 Hours" },
  { icon: DollarSign, label: "Investment", value: "R 80,000" },
  { icon: GraduationCap, label: "Next Intake", value: "1 April 2025" },
];

const learningOutcomes = [
  "Making commitments that you can meet or beat",
  "Delivering high-quality systems with minimum rework",
  "Mastering design principles for stakeholder value",
  "Managing projects focused on speed-to-value",
  "Creating positive and energizing work environments",
];

const CourseDetailsSection = () => (
  <div id="course" className="bg-[#F8FAFC] min-h-screen relative">
    {/* 1. STICKY METRICS STRIP - Pins to top only when within this section */}
    <div className="sticky top-[80px] z-[40] w-full border-b border-slate-200 bg-white/95 backdrop-blur-md overflow-x-auto no-scrollbar">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 divide-x divide-slate-100 min-w-[700px] md:min-w-full">
          {courseMetrics.map((metric, i) => (
            <div
              key={i}
              className="py-5 px-4 text-center group hover:bg-slate-50 transition-colors"
            >
              <p className="text-[9px] uppercase tracking-[0.2em] text-slate-400 font-bold mb-1">
                {metric.label}
              </p>
              <p className="text-[11px] md:text-sm font-bold text-slate-900 tracking-tight">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* 2. COURSE OVERVIEW & OBJECTIVES */}
    <section className="py-32 container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-24 items-start">
        <AnimatedSection>
          <div className="space-y-8">
            <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tighter leading-[0.9]">
              Master the <br />
              <span className="italic font-serif text-primary">X-Factors.</span>
            </h2>
            <p className="text-xl text-slate-500 font-light leading-relaxed max-w-lg">
              The Exceptional Engineering Experience provides the knowledge,
              skills, and conviction to create a culture of excellence in
              software-intensive systems development.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <div className="bg-white p-10 rounded-3xl border border-slate-200 shadow-sm space-y-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900 border-b border-slate-100 pb-4">
              Key Learning Outcomes
            </h3>
            <ul className="space-y-6">
              {learningOutcomes.map((outcome, i) => (
                <li key={i} className="flex gap-4 group">
                  <div className="mt-1 h-5 w-5 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <CheckCircle2
                      size={12}
                      className="text-primary group-hover:text-white"
                    />
                  </div>
                  <span className="text-slate-600 font-medium leading-tight">
                    {outcome}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* 3. AUDIENCE & STRUCTURE (The Two-Column Grid) */}
    <section className="py-24 bg-slate-900 text-white rounded-[3rem] md:rounded-[4rem] mx-4 overflow-hidden">
      <div className="container mx-auto px-10">
        <div className="grid lg:grid-cols-2 gap-32">
          {/* Is this for you? */}
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold mb-6 tracking-tight">
                Is this course for you?
              </h3>
              <p className="text-slate-400 font-light">
                Designed for individuals in software-intensive system
                development teams, including leaders and architects.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Engineering Leaders",
                "Software Engineers",
                "System Architects",
                "Product Owners",
              ].map((role) => (
                <div
                  key={role}
                  className="flex items-center gap-3 p-4 rounded-xl border border-white/10 bg-white/5"
                >
                  <Users size={16} className="text-primary" />
                  <span className="text-sm font-medium">{role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Programme Structure */}
          <div className="space-y-12">
            <h3 className="text-3xl font-bold tracking-tight text-primary">
              Programme Structure
            </h3>
            <div className="space-y-8">
              {[
                {
                  title: "4 X-Factor Learning Cycles",
                  desc: "Commitment, Quality, Value, and Culture.",
                },
                {
                  title: "Expert Mentorship",
                  desc: "One-on-one coaching sessions and lab work for practical application.",
                },
                {
                  title: "Sprint-Based Learning",
                  desc: "Three two-week sprints per X-Factor cycle with dialogs and exercises.",
                },
              ].map((step, i) => (
                <div key={i} className="relative pl-8 border-l border-white/10">
                  <div className="absolute -left-[5px] top-0 h-2.5 w-2.5 rounded-full bg-primary" />
                  <h4 className="font-bold mb-1 tracking-tight">
                    {step.title}
                  </h4>
                  <p className="text-sm text-slate-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* 4. PRESTIGIOUS CERTIFICATION SECTION */}
    <section className="py-40 container mx-auto px-6">
      <div className="max-w-4xl mx-auto text-center space-y-16">
        <div className="space-y-6">
          <Award className="mx-auto text-primary" size={48} strokeWidth={1} />
          <h2 className="text-5xl font-extrabold text-slate-900 tracking-tight leading-none">
            Wits Institutional{" "}
            <span className="italic font-serif text-primary">Recognition.</span>
          </h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Upon successful completion, learners receive an approved certificate
            from the University of the Witwatersrand’s Centre for Part-Time
            Studies, endorsed by the DVC Research and Innovation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          {[
            {
              title: "Official Certification",
              desc: "Issued by the DVC Research and Innovation through the Wits Centre for Part-Time Studies.",
            },
            {
              title: "Academic Standards",
              desc: "Rigorous assessment criteria designed to ensure comprehensive mastery of principles.",
            },
            {
              title: "Digital Credentials",
              desc: "Your digital certificate will be issued in your legal name upon successful completion.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow"
            >
              <h4 className="font-bold text-slate-900 mb-3 tracking-tight">
                {card.title}
              </h4>
              <p className="text-sm text-slate-500 leading-relaxed font-light">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="inline-flex flex-col items-center gap-6">
          <Button
            variant="outline"
            className="rounded-full px-10 h-14 border-slate-200 text-xs font-bold tracking-widest uppercase hover:bg-slate-50 transition-all group"
          >
            <FileText className="mr-2 w-4 h-4 text-slate-400 group-hover:text-primary transition-colors" />
            View Sample Certificate
          </Button>
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.4em] text-slate-300 font-bold">
              Attendance Requirement: 80% Minimum
            </p>
            <div className="h-px w-12 bg-slate-200 mx-auto" />
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default CourseDetailsSection;
