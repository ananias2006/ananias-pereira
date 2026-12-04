import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Heart, MessageCircle } from 'lucide-react';
import { WaveDivider } from './WaveDivider';

interface TestimonialsSectionProps {
  onOpenWhatsApp: (presetService?: string) => void;
}

const TESTIMONIAL_SLOTS = [
  {
    id: 'slot-1',
    label: 'Avaliação de Tutor · Hospedagem Pet',
    placeholderQuote:
      'Espaço preparado para receber o depoimento verdadeiro de um tutor que confiou a estadia do seu pet à Dogtopia.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-2',
    label: 'Avaliação de Tutor · Day Care',
    placeholderQuote:
      'Espaço reservado para compartilhar a experiência real de famílias que acompanham o dia a dia do seu melhor amigo aqui.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
  {
    id: 'slot-3',
    label: 'Avaliação de Tutor · Cuidado e Carinho',
    placeholderQuote:
      'Área pronta para publicar novas histórias autênticas de carinho, confiança e bem-estar vividas na Dogtopia.',
    tutorPlaceholder: 'Nome do Tutor',
    petPlaceholder: 'Tutor(a) de [Nome do Pet]',
  },
];

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenWhatsApp }) => {
  return (
    <section
      id="depoimentos"
      className="relative bg-[#5E3924] text-[#FAF4EC] pt-14 sm:pt-20 pb-28 sm:pb-36 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18 space-y-4"
        >
          <div className="inline-flex items-center justify-center gap-2 text-sm font-semibold tracking-wide text-[#E8B888]">
            <span>Depoimentos</span>
            <Heart className="w-4 h-4 fill-[#D6A06E]/30 text-[#E8B888]" />
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#FAF4EC]">
            Quem ama, <span className="text-[#E8B888]">recomenda.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#FAF4EC]/80 leading-relaxed">
            Espaços reservados para exibir avaliações reais e verificadas dos tutores da família
            Dogtopia.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIAL_SLOTS.map((slot, idx) => (
            <motion.article
              key={slot.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-[2rem] border border-white/15 bg-white/[0.06] p-7 sm:p-8 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-1" aria-label="Espaço para avaliação de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 text-[#E8B888] fill-[#E8B888]/35"
                        strokeWidth={1.6}
                      />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#D6A06E]/80" strokeWidth={1.6} />
                </div>

                <p className="text-xs font-medium text-[#E8B888] mb-3">{slot.label}</p>
                <p className="text-sm sm:text-base text-[#FAF4EC]/85 leading-relaxed italic">
                  “{slot.placeholderQuote}”
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-full border border-dashed border-[#E8B888]/55 bg-[#3E2416] flex items-center justify-center text-xs font-semibold text-[#E8B888] shrink-0">
                  Pet
                </div>
                <div>
                  <p className="font-display font-semibold text-base text-[#FAF4EC]">
                    {slot.tutorPlaceholder}
                  </p>
                  <p className="text-xs text-[#FAF4EC]/65">{slot.petPlaceholder}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onOpenWhatsApp('Enviar Depoimento')}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#FAF4EC]/85 hover:text-[#E8B888] transition-colors cursor-pointer py-2"
          >
            <MessageCircle className="w-4 h-4 text-[#E8B888]" />
            <span>Já é cliente? Envie sua avaliação pelo WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Terracotta Wave into Contact Section */}
      <div className="absolute -bottom-[1px] left-0 right-0 pointer-events-none">
        <WaveDivider fill="#A56644" accentLayer accentColor="#D6A06E" />
      </div>
    </section>
  );
};
