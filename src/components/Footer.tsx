import React from 'react';
import { Phone, MessageCircle, Instagram } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#3E2416] text-[#FAF4EC] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-xl text-[#FAF4EC] leading-tight">
                  Dogtopia
                </p>
                <p className="text-xs font-medium text-[#E8B888] tracking-wide">
                  Cuidado que Transforma
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF4EC]/80 leading-relaxed max-w-[38ch]">
              Um lugar feito com amor para cuidar de quem você ama, com segurança e bem-estar todos
              os dias.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#E8B888] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF4EC]/85">
              <li>
                <a href="#inicio" className="hover:text-[#E8B888] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#E8B888] transition-colors">
                  Conheça a Dogtopia
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#E8B888] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#E8B888] transition-colors">
                  Nosso Espaço
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#E8B888] transition-colors">
                  Momentos Especiais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#E8B888] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#E8B888] tracking-wide">
              Contato & Redes
            </h3>
            <div className="space-y-3 text-sm text-[#FAF4EC]/85">
              <a
                href="tel:+554188073193"
                className="flex items-center gap-3 hover:text-[#E8B888] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D6A06E] shrink-0" />
                <span className="tabular-nums font-medium">(41) 8807-3193</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#E8B888] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#E8B888] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-[#FAF4EC]/80">
                <Instagram className="w-4 h-4 text-[#D6A06E] shrink-0" />
                <span>Instagram · @dogtopia</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF4EC]/65">
          <p>© {currentYear} Dogtopia. Todos os direitos reservados.</p>
          <p>Cuidado, acolhimento e bem-estar animal.</p>
        </div>
      </div>
    </footer>
  );
};
