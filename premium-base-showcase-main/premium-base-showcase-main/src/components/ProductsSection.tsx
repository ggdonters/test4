import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import productsBg from "@/assets/products-bg.jpg";

const WHATSAPP_URL = "https://wa.me/5551992885195?text=Olá! Gostaria de saber mais sobre os produtos disponíveis.";

const ProductsSection = () => {
  return (
    <section id="produtos" className="py-20 md:py-28">
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-sm font-semibold tracking-[0.2em] uppercase">
            Nossos Produtos
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-foreground mt-3">
            Rodapés para Todos os <span className="text-gradient-gold">Estilos</span>
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            De ambientes clássicos a contemporâneos, temos a linha ideal para o seu projeto.
          </p>
        </div>

        <div className="relative rounded-xl overflow-hidden">
          <img
            src={productsBg}
            alt="Ambiente com rodapés de alto padrão instalados"
            className="w-full h-64 md:h-96 object-cover"
            loading="lazy"
            width={1280}
            height={720}
          />
          <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
            <div className="text-center space-y-4 px-4">
              <h3 className="font-heading text-xl md:text-3xl font-bold text-primary-foreground">
                Consulte Nossa Linha Completa
              </h3>
              <p className="text-primary-foreground/80 max-w-lg mx-auto text-sm md:text-base">
                Rodapés em PVC, poliestireno e MDF. Diversos modelos, cores e alturas disponíveis.
              </p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-gold hover:bg-gold-light text-accent-foreground font-heading font-semibold gap-3 mt-2">
                  <MessageCircle size={20} />
                  Ver Catálogo no WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
