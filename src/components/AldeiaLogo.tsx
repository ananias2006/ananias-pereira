import React from 'react';
import { MEDIA_ASSETS } from '../assets/media';

interface AldeiaLogoProps {
  size?: number;
  className?: string;
}

export const AldeiaLogoEmblem: React.FC<AldeiaLogoProps> = ({ size = 44, className = '' }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full bg-white p-1 shadow-md ring-2 ring-[#19A8A4]/45 overflow-hidden shrink-0 flex items-center justify-center ${className}`}
    >
      <img
        src={MEDIA_ASSETS.brandLogo}
        alt="Logo Espoleta Pet Hotel"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain rounded-full"
      />
    </div>
  );
};
