import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const WHATSAPP_URL = "https://wa.me/5551992885195?text=Olá! Gostaria de solicitar um orçamento para rodapés.";

const HeroSection = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Ambiente luxuoso com rodapé de alto padrão"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-primary/70" />
      
      <div className="relative z-10 container text-center px-4 py-32 md:py-0">
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
          <span className="inline-block text-gold font-heading text-sm md:text-base font-semibold tracking-[0.3em] uppercase">
            Excelência em Acabamento
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight">
            Transforme seus Ambientes com a Elegância dos{" "}
            <span className="text-gradient-gold">Melhores Rodapés</span>
          </h1>
          <p className="text-primary-foreground/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Acabamento impecável, durabilidade e sofisticação para sua casa ou escritório. 
            Especialistas em instalação e venda em Gravataí e região.
          </p>
          <div className="pt-4">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-gold hover:bg-gold-light text-accent-foreground font-heading font-semibold text-base px-8 py-6 gap-3 shadow-lg shadow-gold/25">
                <MessageCircle size={22} />
                Falar com Consultor
              </Button>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
