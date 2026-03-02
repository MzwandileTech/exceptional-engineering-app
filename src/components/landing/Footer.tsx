import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => (
  <footer className="bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-900 pt-20 pb-10">
    <div className="container mx-auto px-6">
      {/* Premium Newsletter / CTA Area */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 pb-20 border-b border-slate-100 dark:border-slate-900">
        <div className="max-w-xl">
          <h3 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tighter leading-none mb-4">
            Stay in the <br />
            <span className="italic font-serif text-primary">Circle.</span>
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
            Join our network for updates on upcoming cohorts, engineering
            excellence insights, and exclusive leadership events.
          </p>
        </div>

        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            placeholder="Executive email address"
            className="h-14 px-6 md:w-80 border border-slate-200 dark:border-slate-800 bg-transparent text-sm focus:outline-none focus:border-primary transition-colors uppercase tracking-widest font-bold placeholder:text-slate-300"
          />
          <Button className="h-14 px-8 rounded-none bg-slate-900 dark:bg-white dark:text-slate-900 text-white font-black text-[10px] uppercase tracking-[0.3em] hover:bg-primary transition-colors">
            Subscribe
          </Button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 py-20">
        {/* Brand & Mission */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white">
              About
            </span>
          </div>
          <p className="text-xs text-slate-400 font-medium leading-loose uppercase tracking-widest">
            A strategic partnership between Wits University, Tshimologong, and
            Exceptional Difference.
          </p>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 gap-8 lg:col-span-2">
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              {["Program", "Tech Debt", "Course", "Instructors", "Funding"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-xs font-bold text-slate-400 hover:text-primary transition-colors uppercase tracking-widest"
                    >
                      {link}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white mb-6">
              Connect
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-xs font-bold text-slate-400 hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">
                <Linkedin size={14} /> LinkedIn
              </li>
              <li className="flex items-center gap-3 text-xs font-bold text-slate-400 hover:text-primary transition-colors cursor-pointer uppercase tracking-widest">
                <Globe size={14} /> Global Site
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-900 dark:text-white mb-6">
            Headquarters
          </h4>
          <ul className="space-y-6 text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed">
            <li className="flex gap-3">
              <MapPin size={14} className="text-primary shrink-0" />
              <span>
                Tshimologong Precinct,
                <br />
                Braamfontein, JHB
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={14} className="text-primary shrink-0" />
              info@exceptional.co.za
            </li>
          </ul>
        </div>
      </div>

      {/* Legal & Attribution */}
      <div className="border-t border-slate-100 dark:border-slate-900 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.4em]">
          © {new Date().getFullYear()} Exceptional Engineering • All Rights
          Reserved
        </span>
        <div className="flex gap-8">
          <a
            href="#"
            className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.4em] hover:text-primary"
          >
            Privacy
          </a>
          <a
            href="#"
            className="text-[9px] font-black text-slate-300 dark:text-slate-700 uppercase tracking-[0.4em] hover:text-primary"
          >
            Terms
          </a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
