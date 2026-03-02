import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Program", href: "#program" },
    { label: "Tech Debt", href: "#technical-debt" },
    { label: "Course", href: "#course" },
    { label: "X-Factors", href: "#xfactors" },
    { label: "Funding", href: "#funding" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between py-5 px-6">
        <a
          href="#"
          className="text-xl font-extrabold text-slate-900 tracking-tighter flex items-center gap-2"
        >
          EXCEPTIONAL
          <span className="italic font-serif text-primary font-normal">
            Engineering
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href="https://calendly.com/munya-hflr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="sm"
              className="h-11 px-6 bg-slate-900 hover:bg-slate-800 text-white rounded-none font-bold tracking-tight transition-all"
            >
              Apply Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-slate-900"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 px-6 pb-8 animate-fade-in">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setIsOpen(false)}
              className="block py-4 text-[10px] font-bold uppercase tracking-widest text-slate-500 border-b border-slate-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://calendly.com/munya-hflr"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full mt-6 bg-slate-900 text-white rounded-none py-6">
              Apply Now
            </Button>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
