import React from 'react';
import { WaveDivider } from './WaveDivider';
import { MEDIA_ASSETS } from '../assets/media';

export const HeroVideo: React.FC = () => {
  return (
    <section
      id="inicio"
      aria-label="Apresentação em vídeo da Dogtopia"
      className="relative w-full aspect-video md:aspect-auto md:h-[100svh] md:min-h-[540px] md:max-h-[1080px] bg-gradient-to-b from-[#7B5038] via-[#8B5D42] to-[#5E3924] overflow-hidden flex items-center justify-center"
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

      {/* Seamless organic bottom transition into the warm mocha trust band */}
      <div className="absolute -bottom-[1px] left-0 right-0 z-10 pointer-events-none">
        <WaveDivider fill="#5E3924" accentLayer accentColor="#D6A06E" />
      </div>
    </section>
  );
};
