import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import PartnerSection from "@/components/PartnerSection";
import ProductsSection from "@/components/ProductsSection";
import FooterSection from "@/components/FooterSection";
import WhatsAppFab from "@/components/WhatsAppFab";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <PartnerSection />
      <ProductsSection />
      <FooterSection />
      <WhatsAppFab />
    </div>
  );
};

export default Index;
