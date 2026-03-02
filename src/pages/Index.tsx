import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PartnersSection from "@/components/landing/PartnersSection";
import TechDebtSection from "@/components/landing/TechDebtSection";
import TransformSection from "@/components/landing/TransformSection";
import CourseDetailsSection from "@/components/landing/CourseDetailsSection";
import XFactorsSection from "@/components/landing/XFactorsSection";
import InstructorsSection from "@/components/landing/InstructorsSection";
import FundingSection from "@/components/landing/FundingSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import Footer from "@/components/landing/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <TechDebtSection />
      <TransformSection />
      <CourseDetailsSection />
      <XFactorsSection />
      <InstructorsSection />
      <FundingSection />
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Index;
