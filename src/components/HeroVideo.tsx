import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo do Espoleta Pet Hotel"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[1080px] bg-gradient-to-b from-[#230B46] via-[#27104E] to-[#27104E] overflow-hidden flex items-center justify-center"
    >
      <video
        src={MEDIA_ASSETS.heroVideo}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="w-full h-full object-contain md:object-cover md:object-center block"
      />

      {/* Seamless organic bottom transition into the royal purple trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#27104E" accentLayer accentColor="#19A8A4" />
      </div>
    </section>
  );
};
