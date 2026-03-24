import { ShieldCheck, Droplets, Bug } from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Qualidade Garantida",
    description: "Rodapés fabricados com os melhores materiais, garantindo durabilidade e acabamento perfeito.",
  },
  {
    icon: Droplets,
    title: "Resistente à Água",
    description: "PVC e poliestireno de alta densidade: ideais para áreas úmidas sem deformação.",
  },
  {
    icon: Bug,
    title: "Livre de Cupins",
    description: "Diferente da madeira, nossos rodapés são imunes a cupins e pragas.",
  },
];

const PartnerSection = () => {
  return (
    <section id="sobre" className="py-20 md:py-28 bg-secondary">
      <div className="container px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-heading text-sm font-semibold tracking-[0.2em] uppercase">
            Parceria Oficial
          </span>
          <h2 className="font-heading text-2xl md:text-4xl font-bold text-foreground mt-3">
            Distribuidor Autorizado <span className="text-gradient-gold">Bazze</span>
          </h2>
          <p className="text-muted-foreground mt-4 leading-relaxed">
            Trabalhamos exclusivamente com rodapés Bazze, referência nacional em qualidade. 
            Nossos produtos em PVC e poliestireno oferecem resistência superior à água e cupins, 
            com acabamento que simula perfeitamente a madeira nobre.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-background rounded-lg p-8 text-center border border-border hover:border-gold/40 transition-colors group"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 text-gold mb-5 group-hover:bg-gold/20 transition-colors">
                <feature.icon size={28} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
