import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/5551992885195?text=Olá! Gostaria de solicitar um orçamento.";

const WhatsAppFab = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#1ebe5a] text-white rounded-full p-4 shadow-lg shadow-black/20 transition-transform hover:scale-110"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppFab;
