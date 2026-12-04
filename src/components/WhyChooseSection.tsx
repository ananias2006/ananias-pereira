import React from 'react';
import { motion } from 'motion/react';
import { Home, UserCheck, Sun, Trees, HeartHandshake, Sparkles } from 'lucide-react';

const DIFFERENTIALS = [
  {
    icon: Home,
    title: 'Ambiente acolhedor',
    description:
      'Espaços tranquilos, iluminados e pensados para reduzir o estresse e acolher desde o primeiro minuto.',
  },
  {
    icon: UserCheck,
    title: 'Atenção individualizada',
    description:
      'Respeitamos a personalidade, o porte, a idade e as preferências particulares de cada cão ou gato.',
  },
  {
    icon: Sun,
    title: 'Diversão e socialização',
    description:
      'Brincadeiras monitoradas e grupos equilibrados para estimular a alegria e o convívio saudável.',
  },
  {
    icon: Trees,
    title: 'Espaços preparados para os pets',
    description:
      'Pisos seguros, áreas sombreadas, piscina recreativa e suítes pensadas exclusivamente para o conforto animal.',
  },
  {
    icon: HeartHandshake,
    title: 'Carinho e dedicação em cada detalhe',
    description:
      'Nossa equipe acompanha cada refeição, passeio, descanso e carinho com presença verdadeira.',
  },
  {
    icon: Sparkles,
    title: 'Experiências pensadas para o bem-estar animal',
    description:
      'Rotinas equilibradas entre movimento, enriquecimento ambiental e descanso sereno.',
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative bg-[#F2ECE3]/75 text-[#231142] py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl mb-14 sm:mb-18 space-y-3"
        >
          <span className="inline-block text-sm font-semibold tracking-wide text-[#19A8A4]">
            Por que escolher o Espoleta Pet Hotel?
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-[#231142]">
            Mais que cuidado.{' '}
            <span className="text-[#EE5B4E]">Uma segunda casa para seu pet.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col items-start pt-6 border-t border-[#231142]/12"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#27104E] text-[#F8BE2C] flex items-center justify-center mb-5 transition-transform duration-200 group-hover:-translate-y-1 group-hover:bg-[#EE5B4E] group-hover:text-white">
                  <Icon className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="font-display font-bold text-xl text-[#231142] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#5A4A75] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
