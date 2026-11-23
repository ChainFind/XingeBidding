import { Header } from "@/components/Header";
import { MobileBottomBar } from "@/components/MobileBottomBar";
import { Footer } from "@/components/Footer";
import { AdvantagesSection } from "@/sections/AdvantagesSection";
import { AIReviewSection } from "@/sections/AIReviewSection";
import { AIWritingSection } from "@/sections/AIWritingSection";
import { CTASection } from "@/sections/CTASection";
import { FAQSection } from "@/sections/FAQSection";
import { HeroSection } from "@/sections/HeroSection";
import { KnowledgeBaseSection } from "@/sections/KnowledgeBaseSection";
import { PainPointsSection } from "@/sections/PainPointsSection";
import { PricingSection } from "@/sections/PricingSection";
import { ProductOverviewSection } from "@/sections/ProductOverviewSection";
import { ProductShowcaseSection } from "@/sections/ProductShowcaseSection";
import { ScenariosSection } from "@/sections/ScenariosSection";
import { WorkflowSection } from "@/sections/WorkflowSection";
import { AppProvider } from "@/context/AppContext";
import { ToastProvider } from "@/context/ToastContext";

export default function App() {
  return (
    <ToastProvider>
      <AppProvider>
        <div className="flex min-h-dvh flex-col bg-white">
          <Header />

          <main className="flex-1">
            <HeroSection />
            <ProductOverviewSection />
            <PainPointsSection />
            <AIWritingSection />
            <AIReviewSection />
            <WorkflowSection />
            <ProductShowcaseSection />
            <KnowledgeBaseSection />
            <AdvantagesSection />
            <ScenariosSection />
            <PricingSection />
            <FAQSection />
            <CTASection />
          </main>

          <Footer />
          <MobileBottomBar />
        </div>
      </AppProvider>
    </ToastProvider>
  );
}
