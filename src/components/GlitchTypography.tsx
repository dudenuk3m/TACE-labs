import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface GlitchTypographyProps {
  text1: string;
  text2: string;
  isGlitching?: boolean;
  currentText?: string;
}

export const GlitchTypography: React.FC<GlitchTypographyProps> = ({ 
  text1, 
  text2, 
  isGlitching: controlledIsGlitching, 
  currentText: controlledCurrentText 
}) => {
  const [internalCurrentText, setInternalCurrentText] = useState(text1);
  const [internalIsGlitching, setInternalIsGlitching] = useState(false);

  const isGlitching = controlledIsGlitching !== undefined ? controlledIsGlitching : internalIsGlitching;
  const currentText = isGlitching ? internalCurrentText : (controlledCurrentText !== undefined ? controlledCurrentText : internalCurrentText);

  useEffect(() => {
    if (isGlitching) {
      const flickerInterval = setInterval(() => {
        setInternalCurrentText(prev => prev === text1 ? text2 : text1);
      }, 50);
      return () => clearInterval(flickerInterval);
    }
  }, [isGlitching, text1, text2]);

  useEffect(() => {
    if (controlledIsGlitching !== undefined) return;

    const triggerGlitch = () => {
      setInternalIsGlitching(true);
      
      setTimeout(() => {
        setInternalCurrentText(prev => prev === text1 ? text2 : text1);
        setTimeout(() => {
          setInternalIsGlitching(false);
        }, 200);
      }, 400);
    };

    const mainInterval = setInterval(triggerGlitch, 5000);
    return () => clearInterval(mainInterval);
  }, [text1, text2, controlledIsGlitching]);

  return (
    <div className="relative inline-block font-bold tracking-tighter">
      <div className="relative">
        {/* Base Text */}
        <span className={`${isGlitching ? 'opacity-0' : 'opacity-100'} transition-opacity duration-75`}>
          {currentText}
        </span>

        {/* Glitch Overlay */}
        {isGlitching && (
          <div className="absolute inset-0 pointer-events-none">
            {/* RGB Split - Red */}
            <span className="absolute inset-0 text-red-500 translate-x-[3px] animate-glitch mix-blend-screen opacity-80">
              {currentText}
            </span>
            
            {/* RGB Split - Cyan */}
            <span className="absolute inset-0 text-cyan-400 -translate-x-[3px] animate-glitch-2 mix-blend-screen opacity-80">
              {currentText}
            </span>

            {/* Pixel Sorting / Bar Simulation */}
            <div className="absolute inset-0 overflow-hidden opacity-50">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i}
                  className="absolute w-full bg-white/20"
                  style={{
                    top: `${Math.random() * 100}%`,
                    height: `${Math.random() * 4}px`,
                    left: `${(Math.random() - 0.5) * 20}px`,
                    animation: `glitch-bar ${0.1 + Math.random() * 0.2}s infinite`
                  }}
                />
              ))}
            </div>

            {/* VHS Scanlines & Noise */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.05),rgba(0,255,0,0.02),rgba(0,255,255,0.05))] bg-[length:100%_3px,4px_100%] z-50" />
            
            {/* Ghosting Effect */}
            <span className="absolute inset-0 text-white/20 translate-x-[10px] blur-[1px] scale-y-110">
              {currentText}
            </span>
          </div>
        )}
      </div>

      <style>{`
        @keyframes glitch-bar {
          0% { transform: translateX(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
