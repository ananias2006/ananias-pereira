import React from 'react';
import { Phone, MessageCircle, Instagram } from 'lucide-react';
import { AldeiaLogoEmblem } from './AldeiaLogo';

interface FooterProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenWhatsApp }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B0938] text-[#FAF7F2] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <AldeiaLogoEmblem size={56} />
              <div>
                <p className="font-display font-bold text-xl text-[#FAF7F2] leading-tight">
                  Espoleta Pet Hotel
                </p>
                <p className="text-xs font-medium text-[#24C4BE] tracking-wide">
                  Cão e Gato · Hotel e Day Care
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF7F2]/75 leading-relaxed max-w-[38ch]">
              Onde o amor e o cuidado fazem toda a diferença para que seu melhor amigo se sinta
              sempre em casa.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-display font-semibold text-sm text-[#F8BE2C] tracking-wide">
              Navegação
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <a href="#inicio" className="hover:text-[#F8BE2C] transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#conheca" className="hover:text-[#F8BE2C] transition-colors">
                  Conheça o Espoleta Pet Hotel
                </a>
              </li>
              <li>
                <a href="#servicos" className="hover:text-[#F8BE2C] transition-colors">
                  Nossos Serviços
                </a>
              </li>
              <li>
                <a href="#espaco" className="hover:text-[#F8BE2C] transition-colors">
                  Nosso Espaço
                </a>
              </li>
              <li>
                <a href="#momentos" className="hover:text-[#F8BE2C] transition-colors">
                  Momentos Especiais
                </a>
              </li>
              <li>
                <a href="#depoimentos" className="hover:text-[#F8BE2C] transition-colors">
                  Depoimentos
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display font-semibold text-sm text-[#F8BE2C] tracking-wide">
              Contato & Redes
            </h3>
            <div className="space-y-3 text-sm text-[#FAF7F2]/85">
              <a
                href="tel:+554187385001"
                className="flex items-center gap-3 hover:text-[#F8BE2C] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#EE5B4E] shrink-0" />
                <span className="tabular-nums font-medium">(41) 8738-5001</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenWhatsApp()}
                className="flex items-center gap-3 hover:text-[#F8BE2C] transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-[#24C4BE] shrink-0" />
                <span>WhatsApp · Atendimento Personalizado</span>
              </button>

              <div className="flex items-center gap-3 text-[#FAF7F2]/80">
                <Instagram className="w-4 h-4 text-[#F8BE2C] shrink-0" />
                <span>Instagram · @espoletapethotel</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/60">
          <p>© {currentYear} Espoleta Pet Hotel. Todos os direitos reservados.</p>
          <p>Cuidado, acolhimento e bem-estar animal.</p>
        </div>
      </div>
    </footer>
  );
};
