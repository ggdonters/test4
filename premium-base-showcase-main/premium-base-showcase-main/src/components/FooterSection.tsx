import { Building2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_URL = "https://wa.me/5551992885195?text=Olá! Gostaria de mais informações.";

const FooterSection = () => {
  return (
    <footer id="contato" className="bg-primary text-primary-foreground py-16 md:py-20">
      <div className="container px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-heading text-xl font-bold mb-4">
              RODAPÉ<span className="text-gradient-gold">PREMIUM</span>
            </h3>
            <p className="text-primary-foreground/60 text-sm leading-relaxed">
              Especialistas em venda e instalação de rodapés de alto padrão em Gravataí e região metropolitana de Porto Alegre.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold tracking-wider uppercase text-gold mb-4">
              Contato
            </h4>
            <div className="space-y-3 text-sm text-primary-foreground/60">
              <div className="flex items-start gap-3">
                <Building2 size={16} className="text-gold shrink-0 mt-0.5" />
                <span>CNPJ: 53.945.957/0001-77</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  Endereço: Via das Margaridas, 180
                  <br />
                  Condomínio Campestre Paragem dos Verdes Campos - Gravataí/RS - CEP: 94.265-209
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  E-mail:{" "}
                  <a
                    href="mailto:contatogexpress@outlook.com.br"
                    className="underline-offset-2 hover:underline text-primary-foreground/80"
                  >
                    contatogexpress@outlook.com.br
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-gold shrink-0" />
                <span>
                  Telefone:{" "}
                  <a href="tel:+5551992885195" className="underline-offset-2 hover:underline text-primary-foreground/80">
                    (51) 9 9288-5195
                  </a>
                </span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold tracking-wider uppercase text-gold mb-4">
              Fale Conosco
            </h4>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button className="bg-gold hover:bg-gold-light text-accent-foreground font-heading font-semibold gap-2 w-full md:w-auto">
                <MessageCircle size={18} />
                WhatsApp
              </Button>
            </a>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="text-primary-foreground/40 text-xs">
            © {new Date().getFullYear()} RodapéPremium. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
