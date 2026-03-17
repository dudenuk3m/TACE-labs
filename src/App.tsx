/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlitchTypography } from './components/GlitchTypography';
import { 
  Activity, 
  Layers, 
  Zap, 
  Info, 
  ChevronRight, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Settings,
  Microscope,
  Stethoscope,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Upload,
  Image as ImageIcon
} from 'lucide-react';

// --- Types & Constants ---

type Technique = 'SINGLE' | 'DUAL';
type ScanPhase = 'PLAIN' | 'PRE' | 'POST';

interface TooltipProps {
  text: string;
  link: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ text, link, children }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span 
      className="relative inline-block group"
      onPointerEnter={() => setIsVisible(true)}
      onPointerLeave={() => setIsVisible(false)}
    >
      <a 
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-help border-b border-dotted border-cyan-400 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-400/10 transition-colors px-0.5 rounded"
      >
        {children}
      </a>
      <AnimatePresence>
        {isVisible && (
          <motion.span 
            key="tooltip-content"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute z-[100] bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 bg-zinc-900 border border-zinc-700 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md block pointer-events-auto"
          >
            <span className="text-xs text-zinc-200 leading-relaxed mb-3 block font-medium">{text}</span>
            <span className="flex items-center gap-2 text-[10px] font-bold text-cyan-400 uppercase tracking-widest">
              <ExternalLink size={12} />
              <span>View Clinical Resource</span>
            </span>
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-zinc-900 border-r border-b border-zinc-700 rotate-45" />
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
};

// --- Components ---

const LaunchPage = ({ onEnter }: { onEnter: () => void }) => {
  const [isFilling, setIsFilling] = useState(false);

  const handleEnter = () => {
    setIsFilling(true);
    setTimeout(() => {
      onEnter();
    }, 3000);
  };

  return (
    <div className="fixed inset-0 bg-[#0a0a0a] z-[100] flex flex-col items-center justify-center gap-12">
      <div className="relative">
        {/* Red Tube - approx 8cm (300px) */}
        <div 
          className="h-10 bg-red-600 rounded-full relative overflow-hidden shadow-[0_0_30px_rgba(220,38,38,0.4)] border-2 border-red-500/50"
          style={{ width: '300px' }}
        >
          {/* Flowing Yellow Particles (Normal State) */}
          {!isFilling && [...Array(25)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded-full shadow-[0_0_8px_rgba(250,204,21,0.6)]"
              initial={{ x: -20, y: Math.random() * 24 + 6 }}
              animate={{ x: 320 }}
              transition={{
                duration: 1.5 + Math.random() * 1,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "linear"
              }}
            />
          ))}

          {/* Filling Yellow Bar (Transition State) */}
          <motion.div
            className="absolute inset-y-0 right-0 bg-yellow-400 shadow-[0_0_20px_rgba(250,204,21,0.8)] z-10"
            initial={{ width: 0 }}
            animate={isFilling ? { width: '100%' } : { width: 0 }}
            transition={{ duration: 3, ease: "easeInOut" }}
          />

          {/* Accumulating Particles (Transition State) */}
          {isFilling && [...Array(60)].map((_, i) => (
            <motion.div
              key={`filling-${i}`}
              className="absolute w-1.5 h-1.5 bg-yellow-200 rounded-full z-20"
              initial={{ 
                x: 320, 
                y: Math.random() * 30 + 5,
                opacity: 0,
                scale: 0
              }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
                x: [320, Math.random() * 300],
              }}
              transition={{
                duration: 0.8 + Math.random() * 0.5,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            />
          ))}
        </div>
      </div>

      <motion.button
        whileHover={!isFilling ? { scale: 1.05 } : {}}
        whileTap={!isFilling ? { scale: 0.95 } : {}}
        disabled={isFilling}
        onClick={handleEnter}
        className={`px-10 py-4 bg-zinc-100 text-zinc-900 rounded-2xl text-sm font-sans font-black uppercase tracking-[0.3em] transition-all shadow-[0_20px_40px_rgba(255,255,255,0.1)] ${isFilling ? 'opacity-50 cursor-not-allowed' : 'hover:bg-white'}`}
      >
        {isFilling ? 'Synchronizing...' : 'Enter Interface'}
      </motion.button>
    </div>
  );
};

const HepaticArteryAnimation = () => {
  return (
    <div className="relative w-full h-64 bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800 flex items-center justify-center">
      <svg viewBox="0 0 400 200" className="w-full h-full max-w-md">
        {/* Main Artery */}
        <motion.path
          d="M 0 100 Q 100 100 150 80 T 250 120 T 400 100"
          fill="none"
          stroke="#ef4444"
          strokeWidth="12"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        {/* Branching */}
        <motion.path
          d="M 160 77 Q 190 60 220 40"
          fill="none"
          stroke="#ef4444"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, delay: 1 }}
        />
        <motion.circle
          cx="220"
          cy="40"
          r="15"
          fill="#ef4444"
          fillOpacity="0.2"
          stroke="#ef4444"
          strokeWidth="2"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
        
        {/* Embolic Particles */}
        {[...Array(40)].map((_, i) => {
          const randomX = 220 + (Math.random() - 0.5) * 18;
          const randomY = 40 + (Math.random() - 0.5) * 18;
          const jitter = (Math.random() - 0.5) * 4;
          return (
            <motion.circle
              key={i}
              r="2"
              fill="#fbbf24"
              initial={{ cx: 0, cy: 100, opacity: 0 }}
              animate={{ 
                cx: [0, 80, 160, 190, randomX, randomX],
                cy: [100 + jitter, 100 + jitter, 77 + jitter, 60 + jitter, randomY, randomY],
                opacity: [0, 1, 1, 1, 1, 0],
                scale: [1, 1, 1, 1, 1, 0]
              }}
              transition={{ 
                duration: 7, 
                repeat: Infinity, 
                delay: i * 0.18,
                times: [0, 0.2, 0.4, 0.6, 0.9, 1],
                ease: "easeInOut"
              }}
            />
          );
        })}

        {/* Catheter */}
        <motion.path
          d="M 0 100 Q 100 100 160 77"
          fill="none"
          stroke="#94a3b8"
          strokeWidth="3"
          strokeDasharray="5,3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>
      <div className="absolute bottom-4 left-4 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Hepatic Artery</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Embolic Particles</span>
        </div>
      </div>
    </div>
  );
};

const CTSlice = ({ 
  technique, 
  keV = 70, 
  mode = 'conventional',
  showIodine = false,
  isPostTace = false,
  isPlainScan = false
}: { 
  technique: Technique, 
  keV?: number, 
  mode?: string,
  showIodine?: boolean,
  isPostTace?: boolean,
  isPlainScan?: boolean
}) => {
  // Calculate visual properties based on keV
  // Low keV (40) = High contrast, high noise
  // High keV (140) = Low contrast, low artifact
  const contrast = useMemo(() => {
    if (technique === 'SINGLE') return 1;
    return 1 + (70 - keV) / 100;
  }, [keV, technique]);

  const brightness = useMemo(() => {
    if (technique === 'SINGLE') return 1;
    return 1 + (keV - 70) / 400;
  }, [keV, technique]);

  const artifactIntensity = useMemo(() => {
    if (!isPostTace) return 0;
    if (technique === 'SINGLE') return 0.8;
    return Math.max(0.1, 0.8 - (keV - 40) / 100);
  }, [keV, technique, isPostTace]);

  const quantificationValue = useMemo(() => {
    if (isPlainScan) return "0.0";
    if (isPostTace) return "3.8";
    return "4.2";
  }, [isPlainScan, isPostTace]);

  return (
    <div className="relative aspect-square w-full max-w-[400px]">
      {/* Main Circular Slice Container */}
      <div className="absolute inset-0 bg-zinc-900 rounded-full border-4 border-zinc-800 overflow-hidden shadow-[inset_0_0_60px_rgba(0,0,0,0.8)]">
        {/* Liver Background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-[85%] h-[85%] opacity-80">
            <path 
              d="M 40 100 Q 40 40 100 40 Q 160 40 160 100 Q 160 160 100 160 Q 40 160 40 100" 
              fill="#27272a" 
              stroke="#3f3f46" 
              strokeWidth="2"
            />
            {/* Vessels */}
            <path d="M 100 100 L 120 80 M 100 100 L 80 120 M 100 100 L 110 130" stroke="#18181b" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>

        {/* Tumor / Lipiodol */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 200 200" className="w-[85%] h-[85%]">
            {/* Tumor Base */}
            <motion.circle
              cx="130"
              cy="80"
              r="25"
              fill={isPostTace ? "#52525b" : (isPlainScan ? "#3f3f46" : "#ffffff")}
              fillOpacity={isPostTace ? 0.3 : (isPlainScan ? 0.2 : (0.6 * contrast))}
              style={{ filter: `blur(${isPostTace ? '4px' : '2px'})` }}
            />

            {/* Enhancement / Iodine Map */}
            {showIodine && !isPlainScan && (
              <motion.path
                d={isPostTace 
                  ? "M 95 65 Q 130 45 165 70 Q 180 100 145 125 Q 105 115 95 65" 
                  : "M 105 80 A 25 25 0 1 0 155 80 A 25 25 0 1 0 105 80"
                }
                fill="url(#iodineGradient)"
                fillOpacity={0.9}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            )}

            {/* Standard Enhancement (Non-Iodine Map) */}
            {!showIodine && !isPostTace && !isPlainScan && (
              <motion.circle
                cx="130"
                cy="80"
                r="20"
                fill="#ffffff"
                fillOpacity={0.8 * contrast}
                animate={{ opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            )}

            {/* Lipiodol (Hyperdense) / Post-TACE ROI */}
            {isPostTace && !showIodine && (
              <>
                <motion.path
                  d="M 100 70 Q 130 50 160 75 Q 170 100 140 115 Q 110 105 100 70"
                  fill="white"
                  fillOpacity={0.9}
                  style={{ filter: `drop-shadow(0 0 ${8 * artifactIntensity}px white)` }}
                />
              </>
            )}

            {/* Artifacts (Beam Hardening / Blooming) */}
            {isPostTace && artifactIntensity > 0 && (
              <g opacity={artifactIntensity}>
                {technique === 'DUAL' && keV < 70 ? (
                  /* Blooming Artifacts - Grows as keV decreases below 70 */
                  <motion.path
                    d="M 100 70 Q 130 50 160 75 Q 170 100 140 115 Q 110 105 100 70"
                    fill="white"
                    fillOpacity={0.3}
                    animate={{
                      scale: 1 + (70 - keV) / 40,
                    }}
                    style={{ 
                      filter: `blur(${(70 - keV) / 3}px)`,
                      transformOrigin: '130px 80px'
                    }}
                  />
                ) : (
                  /* Radial Lines (Standard Beam Hardening) - Reduced state above 70 keV */
                  [0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <line
                      key={angle}
                      x1="130"
                      y1="80"
                      x2={130 + Math.cos(angle * Math.PI / 180) * 100}
                      y2={80 + Math.sin(angle * Math.PI / 180) * 100}
                      stroke="white"
                      strokeWidth="0.5"
                      strokeDasharray="2,4"
                      opacity={0.3}
                    />
                  ))
                )}
              </g>
            )}

            <defs>
              <radialGradient id="iodineGradient">
                <stop offset="0%" stopColor="white" />
                <stop offset="40%" stopColor="#fbbf24" />
                <stop offset="100%" stopColor="#ef4444" />
              </radialGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* Overlays (Outside the overflow-hidden container) */}
      <div className="absolute top-6 left-6 flex flex-col gap-1 z-20">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-tighter bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">
          {technique === 'DUAL' ? `VMI: ${keV} keV` : '120 kVp'}
        </span>
      </div>

      {showIodine && (
        <div className="absolute bottom-4 right-4 bg-black/90 backdrop-blur-xl border border-amber-500/40 rounded-xl p-3 shadow-[0_10px_40px_rgba(0,0,0,0.7)] z-30">
          <div className="text-[9px] text-amber-500/90 uppercase font-black tracking-[0.2em] mb-2 px-2 py-1 border border-amber-500/40 rounded-md inline-block">
            Iodine Quantification
          </div>
          <div className="text-3xl font-mono text-amber-400 leading-none flex items-baseline gap-1">
            {parseFloat(quantificationValue) > 0 ? "+" : "0"} 
            <span className="text-[10px] text-zinc-500 font-sans font-bold">mg/mL</span>
          </div>
        </div>
      )}
    </div>
  );
};

const PhysicsDiagram = () => {
  return (
    <div className="w-full h-48 bg-zinc-950 rounded-xl border border-zinc-800 p-4 relative overflow-hidden">
      <svg viewBox="0 0 300 150" className="w-full h-full">
        {/* Axes */}
        <line x1="20" y1="130" x2="280" y2="130" stroke="#3f3f46" strokeWidth="1" />
        <line x1="20" y1="130" x2="20" y2="20" stroke="#3f3f46" strokeWidth="1" />
        
        {/* Low Energy Spectrum */}
        <motion.path
          d="M 20 130 Q 60 40 120 130"
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2 }}
        />
        
        {/* High Energy Spectrum */}
        <motion.path
          d="M 40 130 Q 140 20 260 130"
          fill="none"
          stroke="#818cf8"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
        />

        {/* Iodine K-Edge Spike */}
        <motion.path
          d="M 80 130 L 80 60 L 85 130"
          fill="#fbbf24"
          fillOpacity="0.3"
          stroke="#fbbf24"
          strokeWidth="1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        />
        <text x="85" y="55" fill="#fbbf24" fontSize="8" fontWeight="bold">K-EDGE (33.2 keV)</text>
        
        <text x="280" y="145" fill="#52525b" fontSize="8" textAnchor="end">Energy (keV)</text>
        <text x="10" y="15" fill="#52525b" fontSize="8" transform="rotate(-90 10 15)">Photon Flux</text>
      </svg>
      <div className="absolute top-2 right-2 flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400" />
          <span className="text-[8px] text-zinc-400 uppercase font-bold">80 kVp</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-indigo-400" />
          <span className="text-[8px] text-zinc-400 uppercase font-bold">140 kVp</span>
        </div>
      </div>
    </div>
  );
};

const LipiodolDistributionGallery = () => {
  return (
    <div className="flex flex-col gap-12 w-full">
      {/* Row 1: High Success & Upload */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* High Success Indicator */}
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)]" />
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-widest">High Success Indicator</h4>
          </div>
          <div className="relative flex-1 min-h-[200px] w-full bg-zinc-950 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl group hover:border-emerald-500/30 transition-colors flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-[250px] p-4">
              {/* Liver */}
              <path d="M 20 50 Q 20 20 50 20 Q 80 20 80 50 Q 80 80 50 80 Q 20 80 20 50" fill="#18181b" stroke="#27272a" strokeWidth="1" />
              {/* Complete Lipiodol */}
              <motion.circle 
                cx="65" 
                cy="40" 
                r="14" 
                fill="white" 
                fillOpacity="0.95" 
                style={{ filter: 'drop-shadow(0 0 6px white)' }}
                animate={{ opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </svg>
            <div className="absolute bottom-6 inset-x-0 text-center">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Complete Accumulation</span>
            </div>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed italic">
            Dense accumulation throughout entire tumor volume suggests target drug delivery.
          </p>
        </div>

        {/* Clinical Example 1 */}
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.5)]" />
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Clinical Example</h4>
          </div>
          <div className="relative flex-1 min-h-[200px] w-full bg-zinc-950 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl flex items-center justify-center">
            <img 
              src="/tace.jpeg" 
              alt="High Success TACE Scan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed italic">
            Patient scan demonstrating dense, complete Lipiodol accumulation.
          </p>
        </div>
      </div>

      {/* Row 2: Warning Sign & Upload */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Warning Sign */}
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.5)]" />
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Warning Sign</h4>
          </div>
          <div className="relative flex-1 min-h-[200px] w-full bg-zinc-950 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl group hover:border-amber-500/30 transition-colors flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full max-h-[250px] p-4">
              {/* Liver */}
              <path d="M 20 50 Q 20 20 50 20 Q 80 20 80 50 Q 80 80 50 80 Q 20 80 20 50" fill="#18181b" stroke="#27272a" strokeWidth="1" />
              {/* Patchy Lipiodol */}
              <motion.g
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <circle cx="65" cy="40" r="5" fill="white" fillOpacity="0.9" />
                <circle cx="74" cy="48" r="4" fill="white" fillOpacity="0.7" />
                <circle cx="58" cy="35" r="3" fill="white" fillOpacity="0.8" />
                <circle cx="55" cy="46" r="4" fill="white" fillOpacity="0.6" />
              </motion.g>
            </svg>
            <div className="absolute bottom-6 inset-x-0 text-center">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Patchy Deposition</span>
            </div>
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed italic">
            Incomplete deposition correlates with residual viable tumor and recurrence risk.
          </p>
        </div>

        {/* Clinical Example 2 */}
        <div className="space-y-4 flex-1 flex flex-col">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_12px_rgba(6,182,212,0.5)]" />
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Clinical Example</h4>
          </div>
          <div className="relative flex-1 min-h-[200px] w-full bg-zinc-950 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl flex items-center justify-center">
            <img 
              src="/tacepat.jpg" 
              alt="Patchy Deposition TACE Scan" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-sm text-zinc-400 leading-relaxed italic">
            Patient scan demonstrating patchy, incomplete Lipiodol accumulation.
          </p>
        </div>
      </div>
    </div>
  );
};


// --- Main App ---

export default function App() {
  const [showLaunchPage, setShowLaunchPage] = useState(true);
  const [technique, setTechnique] = useState<Technique>('SINGLE');
  const [isGlitching, setIsGlitching] = useState(false);
  const [glitchEnabled, setGlitchEnabled] = useState(true);
  const [keV, setKeV] = useState(70);
  const [showIodine, setShowIodine] = useState(false);
  const [scanPhase, setScanPhase] = useState<ScanPhase>('PRE');
  const [quizStep, setQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState<number | null>(null);

  const quizQuestions = [
    {
      q: "When is low keV (e.g., 40-55 keV) preferred in liver imaging?",
      a: ["To reduce metal artifact", "To increase iodine conspicuity", "To reduce radiation dose", "To visualize bone detail"],
      correct: 1,
      explanation: "Low keV VMIs are closer to the k-edge of iodine, significantly increasing the attenuation of iodinated contrast."
    },
    {
      q: "Why does Lipiodol cause significant artifacts on single-energy CT?",
      a: ["It is too cold", "It moves during scan", "High atomic number causes beam hardening", "It absorbs all X-rays"],
      correct: 2,
      explanation: "Lipiodol is highly radiopaque; its high atomic number leads to beam hardening and photon starvation artifacts."
    },
    {
      q: "What does an Iodine Map quantify?",
      a: ["Blood flow speed", "Hounsfield Units", "Iodine concentration in mg/mL", "Tumor volume"],
      correct: 2,
      explanation: "Dual Energy CT can decompose materials to provide a quantitative map of iodine concentration."
    },
    {
      q: "Why is the arterial phase critical for HCC assessment?",
      a: ["HCC is primarily supplied by the portal vein", "HCC is primarily supplied by the hepatic artery", "To see the gallbladder better", "It isn't critical"],
      correct: 1,
      explanation: "Classic HCC shows intense arterial phase hyperenhancement because it derives its blood supply from the hepatic artery."
    },
    {
      q: "What clinical problem does high keV (e.g., 110-140 keV) help solve?",
      a: ["Low contrast tumors", "Reducing beam hardening artifacts", "Increasing iodine signal", "Measuring fat content"],
      correct: 1,
      explanation: "Higher energy photons are less susceptible to beam hardening, helping to 'see through' dense materials like lipiodol or metal."
    }
  ];

  const handleQuizAnswer = (index: number) => {
    if (quizAnswered !== null) return;
    setQuizAnswered(index);
    if (index === quizQuestions[quizStep].correct) {
      setQuizScore(s => s + 1);
    }
  };

  useEffect(() => {
    if (!glitchEnabled) return;

    const triggerGlitch = () => {
      setIsGlitching(true);
      
      setTimeout(() => {
        setTechnique(prev => prev === 'SINGLE' ? 'DUAL' : 'SINGLE');
        setTimeout(() => {
          setIsGlitching(false);
        }, 200);
      }, 400);
    };

    const mainInterval = setInterval(triggerGlitch, 6000);
    return () => clearInterval(mainInterval);
  }, [glitchEnabled]);

  const nextQuiz = () => {
    if (quizStep < quizQuestions.length - 1) {
      setQuizStep(s => s + 1);
      setQuizAnswered(null);
    } else {
      setQuizFinished(true);
    }
  };

  const phaseInfo = {
    PLAIN: {
      title: "Baseline Assessment",
      text: "Pre-TACE Plain scans establish a baseline to identify pre-existing hyperdense materials (calcifications, hemorrhage) and facilitate Virtual Non-Contrast (VNC) subtraction in spectral imaging."
    },
    PRE: {
      title: "Vascular Mapping",
      text: "Pre-TACE Contrast (Arterial Phase) is critical for identifying the characteristic hypervascularity of HCC and mapping the specific arterial feeders required for targeted catheterization."
    },
    POST: {
      title: "Response Evaluation",
      text: "Post-TACE Contrast scans evaluate treatment efficacy. Spectral imaging is vital here to differentiate residual active tumor (iodine) from dense embolic agents (Lipiodol) that cause artifacts."
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-cyan-500/30">
      <AnimatePresence>
        {showLaunchPage && (
          <motion.div
            key="launch-page"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <LaunchPage onEnter={() => setShowLaunchPage(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/50 backdrop-blur-xl border-b border-zinc-800 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center border border-amber-500/20 overflow-hidden relative">
              <svg viewBox="0 0 40 40" className="w-full h-full">
                {[...Array(12)].map((_, i) => (
                  <motion.circle
                    key={i}
                    r="1.5"
                    fill="#fbbf24"
                    initial={{ cx: -5, cy: 10 + (i % 4) * 5 + Math.random() * 5 }}
                    animate={{ 
                      cx: 45,
                      opacity: [0, 1, 1, 0]
                    }}
                    transition={{ 
                      duration: 1.2 + Math.random() * 0.8, 
                      repeat: Infinity, 
                      delay: i * 0.15,
                      ease: "linear"
                    }}
                  />
                ))}
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">TACE Imaging Lab</h1>
              <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Optimizing Liver Tumor Assessment</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setGlitchEnabled(!glitchEnabled)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                glitchEnabled 
                  ? 'bg-red-500/10 border-red-500/30 text-red-500 hover:bg-red-500/20' 
                  : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20'
              }`}
            >
              {glitchEnabled ? (
                <>
                  <RotateCcw size={14} className="animate-spin-slow" />
                  Stop Glitch
                </>
              ) : (
                <>
                  <Zap size={14} />
                  Start Glitch
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        
        {/* Hero Section */}
        <section className="grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6 self-start">
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              <GlitchTypography 
                text1="Single" 
                text2="Dual" 
                isGlitching={isGlitching}
                currentText={technique === 'SINGLE' ? 'Single' : 'Dual'}
              /> Energy CT <br />
              <span className="text-zinc-500 italic">in Liver Tumor TACE</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-xl">
              Explore how advanced <Tooltip text="Computed Tomography (CT) imaging uses X-rays to create detailed cross-sectional images of the body." link="https://radiopaedia.org/articles/computed-tomography">CT imaging</Tooltip> techniques enhance the planning, 
              execution, and follow-up of Transarterial Chemoembolization (TACE).
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex-1 min-w-[200px]">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                  <Layers size={20} />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-bold uppercase">Tumor Focus</div>
                  <div className="text-sm font-semibold">Hepatocellular Carcinoma</div>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex-1 min-w-[200px]">
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                  <Settings size={20} />
                </div>
                <div>
                  <div className="text-xs text-zinc-500 font-bold uppercase">CT Technique</div>
                  <div className="text-sm font-semibold">{technique === 'SINGLE' ? 'Single Energy (120 kVp)' : 'Dual Energy (Spectral)'}</div>
                </div>
              </div>
            </div>

            {/* TACE Overview for Radiographers */}
            <div className="mt-2 p-5 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 space-y-4">
              <div>
                <h3 className="text-sm font-bold text-zinc-200 mb-1 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                  What is TACE?
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Transarterial Chemoembolization is a targeted treatment for liver cancer. It delivers high-dose chemotherapy directly to the tumor via the hepatic artery, followed by embolization to block its blood supply and induce necrosis.
                </p>
              </div>
              <div className="pt-4 border-t border-zinc-800/50">
                <h3 className="text-sm font-bold text-zinc-200 mb-1 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  The Radiographer's Role
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  High-quality multiphasic CT imaging is critical. Pre-procedure scans map the complex hepatic vasculature to guide the interventional radiologist, while post-procedure scans evaluate lipiodol retention and confirm treatment success.
                </p>
              </div>
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
            id="tace-procedure-visualization"
          >
            <div className="relative group">
              <div className="absolute -top-3 -left-3 z-10 px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg text-[10px] font-bold text-zinc-500 uppercase tracking-widest shadow-xl">
                TACE Procedure Model
              </div>
              <HepaticArteryAnimation />
            </div>
            <div className="p-4 bg-zinc-900/40 border border-zinc-800 rounded-2xl">
              <p className="text-[10px] text-zinc-500 font-bold uppercase mb-2">TACE Objective</p>
              <p className="text-xs text-zinc-300 leading-snug">Inducing tumor ischemia while delivering high-dose chemotherapy directly via the hepatic artery.</p>
            </div>
            
            {/* Medical Illustration */}
            <div className="relative w-full bg-zinc-950/50 rounded-2xl border border-zinc-800 overflow-hidden shadow-2xl">
              <img 
                src="/tace.png" 
                alt="TACE Medical Illustration" 
                className="w-full h-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </section>

        {/* Technique Selection Tabs - Only one visible at a time */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div 
              key={technique}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ 
                opacity: isGlitching ? 0.5 : 1, 
                scale: isGlitching ? 0.98 : 1,
                filter: isGlitching ? 'blur(2px)' : 'blur(0px)'
              }}
              exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
              className="inline-flex p-1.5 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-xl relative overflow-hidden"
            >
              {isGlitching && (
                <div className="absolute inset-0 z-10 bg-white/5 animate-pulse pointer-events-none" />
              )}
              
              {technique === 'SINGLE' ? (
                <div className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold bg-zinc-800 text-white shadow-lg border border-zinc-700/50">
                  <Layers size={18} className="text-zinc-400" />
                  <span>Single Energy CT Mode</span>
                  <div className="ml-2 w-2 h-2 rounded-full bg-zinc-500 animate-pulse" />
                </div>
              ) : (
                <div className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-bold bg-cyan-500/20 text-cyan-400 shadow-lg border border-cyan-500/30">
                  <Zap size={18} className="text-cyan-400" />
                  <span>Dual Energy Spectral Mode</span>
                  <div className="ml-2 w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dynamic Content Section */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={technique}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid lg:grid-cols-12 gap-8"
          >
            {/* Left Column: Interactive Visualization */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-zinc-900/40 rounded-3xl border border-zinc-800 p-8 flex flex-col items-center gap-8 backdrop-blur-sm">
                <CTSlice 
                  technique={technique} 
                  keV={keV} 
                  showIodine={showIodine}
                  isPostTace={scanPhase === 'POST'}
                  isPlainScan={scanPhase === 'PLAIN'}
                />
                
                <div className="w-full space-y-6">
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => setScanPhase('PLAIN')}
                      className={`px-3 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all border ${scanPhase === 'PLAIN' ? 'bg-zinc-100 text-zinc-900 border-zinc-100 shadow-lg' : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:text-zinc-300'}`}
                    >
                      Pre-TACE Plain
                    </button>
                    <button 
                      onClick={() => setScanPhase('PRE')}
                      className={`px-3 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all border ${scanPhase === 'PRE' ? 'bg-zinc-100 text-zinc-900 border-zinc-100 shadow-lg' : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:text-zinc-300'}`}
                    >
                      Pre-TACE Contrast
                    </button>
                    <button 
                      onClick={() => setScanPhase('POST')}
                      className={`px-3 py-2 rounded-xl text-[9px] font-bold uppercase tracking-widest transition-all border ${scanPhase === 'POST' ? 'bg-zinc-100 text-zinc-900 border-zinc-100 shadow-lg' : 'bg-zinc-800 text-zinc-500 border-zinc-700 hover:text-zinc-300'}`}
                    >
                      Post-TACE Contrast
                    </button>
                  </div>

                  <div className="w-full p-4 bg-zinc-900/60 rounded-2xl border border-zinc-800/50 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                      <h4 className="text-[10px] font-bold text-zinc-300 uppercase tracking-widest">{phaseInfo[scanPhase].title}</h4>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed italic">
                      {phaseInfo[scanPhase].text}
                    </p>
                  </div>

                  {technique === 'DUAL' && (
                    <div className="space-y-4 pt-4 border-t border-zinc-800">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Spectral Energy (keV)</label>
                        <span className="text-lg font-mono text-cyan-400">{keV} keV</span>
                      </div>
                      <input 
                        type="range" 
                        min="40" 
                        max="140" 
                        step="1" 
                        value={keV}
                        onChange={(e) => setKeV(parseInt(e.target.value))}
                        className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                      />
                      <div className="flex justify-between text-[10px] text-zinc-600 font-bold">
                        <span>40 keV (High Contrast)</span>
                        <span>140 keV (Low Artifact)</span>
                      </div>

                      <div className="flex flex-col gap-3">
                        <button 
                          onClick={() => setShowIodine(!showIodine)}
                          className={`w-full p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${showIodine ? 'bg-amber-500/20 border-amber-500/50 text-amber-400' : 'bg-zinc-800 border-zinc-700 text-zinc-400'}`}
                        >
                          <Microscope size={14} />
                          Iodine Map
                        </button>
                      </div>
                    </div>
                  )}

                  {technique === 'SINGLE' && (
                    <div className="w-full p-4 bg-zinc-950/50 rounded-2xl border border-zinc-800/50">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="text-zinc-500 shrink-0" size={18} />
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Single energy CT is limited to 120 kVp attenuation. It cannot differentiate between{" "}
                          <Tooltip text="The apparent increase in enhancement of a lesion due to artifact from nearby high-density material." link="https://radiopaedia.org/articles/pseudoenhancement">pseudo-enhancement</Tooltip> and true viability.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Educational Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Clinical Context */}
              <div className={`space-y-4 relative transition-all duration-75 ${isGlitching ? 'opacity-50 scale-[0.98] blur-[1px]' : 'opacity-100 scale-100 blur-0'}`}>
                {isGlitching && (
                  <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
                    <div className="absolute inset-0 bg-cyan-500/10 animate-pulse mix-blend-overlay" />
                    <div className="absolute top-1/4 w-full h-[1px] bg-white/20 animate-glitch" />
                    <div className="absolute top-3/4 w-full h-[2px] bg-red-500/10 animate-glitch-2" />
                  </div>
                )}
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  <Stethoscope className="text-red-500" size={24} />
                  Clinical Value in HCC
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <h4 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Viability Detection</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {technique === 'SINGLE' 
                        ? "Relies on visual assessment of arterial enhancement, which can be masked by Lipiodol."
                        : "Iodine maps allow for quantitative assessment of residual enhancement even behind dense Lipiodol."}
                    </p>
                  </div>
                  <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
                    <h4 className="text-sm font-bold text-zinc-300 uppercase tracking-wider">Artifact Management</h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {technique === 'SINGLE'
                        ? (
                          <>
                            Lipiodol causes significant <Tooltip text="Artifact caused by the absorption of lower energy photons from a polychromatic X-ray beam." link="https://radiopaedia.org/articles/beam-hardening-artifact">beam hardening</Tooltip> artifacts.
                          </>
                        )
                        : "High keV VMIs (110-140 keV) effectively suppress beam hardening artifacts from Lipiodol deposits."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Physics Section (Only for DECT) */}
              {technique === 'DUAL' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Zap className="text-cyan-400" size={20} />
                    Spectral Physics Basics
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6 items-center">
                    <PhysicsDiagram />
                    <div className="space-y-3">
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        DECT utilizes two different X-ray spectra (e.g., 80 and 140 kVp) to differentiate materials based on their <Tooltip text="The process of determining the concentration of specific materials (like iodine or water) based on their energy-dependent attenuation." link="https://radiopaedia.org/articles/material-decomposition-dual-energy-ct">material decomposition</Tooltip>.
                      </p>
                      <ul className="space-y-2">
                        <li className="flex items-center gap-2 text-xs text-zinc-300">
                          <CheckCircle2 size={14} className="text-cyan-400" />
                          Exploits the <Tooltip text="The binding energy of the innermost electron shell; for iodine, it is 33.2 keV." link="https://radiopaedia.org/articles/k-edge">K-edge</Tooltip> of Iodine.
                        </li>
                        <li className="flex items-center gap-2 text-xs text-zinc-300">
                          <CheckCircle2 size={14} className="text-cyan-400" />
                          Generates <Tooltip text="Images that simulate what the object would look like if scanned with a single energy X-ray beam." link="https://radiopaedia.org/articles/virtual-monochromatic-imaging">Virtual Monochromatic Images</Tooltip>.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* TACE Workflow Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Settings className="text-zinc-400" size={20} />
                  Protocol & Reconstruction Logic
                </h3>
                <div className="bg-zinc-900/60 rounded-2xl border border-zinc-800 overflow-hidden">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-zinc-800/50 text-zinc-500 uppercase tracking-widest">
                        <th className="px-4 py-3 font-bold">Phase</th>
                        <th className="px-4 py-3 font-bold">Timing / Logic</th>
                        <th className="px-4 py-3 font-bold">Reconstruction</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-zinc-300">Arterial</td>
                        <td className="px-4 py-3 text-zinc-400">Bolus tracking (15-20s delay)</td>
                        <td className="px-4 py-3 text-zinc-400">Thin slice (0.625mm), VMI 50 keV</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-zinc-300">Portal Venous</td>
                        <td className="px-4 py-3 text-zinc-400">60-70s post-injection</td>
                        <td className="px-4 py-3 text-zinc-400">VMI 70 keV, Iodine Map</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 font-semibold text-zinc-300">Delayed</td>
                        <td className="px-4 py-3 text-zinc-400">3-5 mins (for washout)</td>
                        <td className="px-4 py-3 text-zinc-400">VMI 70 keV, VNC (Virtual Non-Contrast)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
                    <p className="text-xs text-blue-400 leading-relaxed italic">
                      <strong>Optimization Tip:</strong> For post-TACE scans, always reconstruct a high keV (120-140 keV) series 
                      to evaluate the liver parenchyma immediately adjacent to dense Lipiodol deposits.
                    </p>
                  </div>
                  <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl">
                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-2">Technical Pitfalls</div>
                    <ul className="space-y-1 text-[10px] text-zinc-400">
                      <li className="flex items-center gap-2">• Motion artifacts degrading spectral decomposition</li>
                      <li className="flex items-center gap-2">• Incorrect keV selection masking subtle enhancement</li>
                      <li className="flex items-center gap-2">• Misinterpreting high-density Lipiodol as active iodine</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* cTACE Evaluation Section */}
        <section className="bg-zinc-900/40 rounded-3xl border border-zinc-800 p-8 space-y-12">
          <div className="text-center space-y-3">
            <h3 className="text-3xl font-bold">cTACE Evaluation</h3>
            <p className="text-zinc-500 text-sm max-w-2xl mx-auto leading-relaxed">
              Immediate non-contrast CT checks the distribution of ethiodized oil (Lipiodol) to predict treatment efficacy. 
              Dense accumulation throughout the tumor volume correlates with successful drug delivery and better outcomes.
            </p>
          </div>

          <div className="bg-zinc-950/30 p-8 md:p-16 rounded-[2rem] border border-zinc-800/50 shadow-2xl">
            <LipiodolDistributionGallery />
          </div>
        </section>

        {/* Knowledge Check */}
        <section className="bg-zinc-900/40 rounded-3xl border border-zinc-800 p-8">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20">
                <Info size={20} />
              </div>
              <div>
                <h3 className="text-xl font-bold">Knowledge Check</h3>
                <p className="text-xs text-zinc-500 font-medium uppercase tracking-widest">Question {quizStep + 1} of {quizQuestions.length}</p>
              </div>
            </div>

            {!quizFinished ? (
              <div className="space-y-6">
                <p className="text-lg font-medium text-zinc-200">{quizQuestions[quizStep].q}</p>
                <div className="grid gap-3">
                  {quizQuestions[quizStep].a.map((option, i) => (
                    <button
                      key={i}
                      onClick={() => handleQuizAnswer(i)}
                      className={`w-full p-4 rounded-xl text-left text-sm font-medium transition-all border ${
                        quizAnswered === null 
                          ? 'bg-zinc-800/50 border-zinc-700 hover:border-zinc-500 hover:bg-zinc-800' 
                          : i === quizQuestions[quizStep].correct
                            ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                            : quizAnswered === i
                              ? 'bg-red-500/10 border-red-500/50 text-red-400'
                              : 'bg-zinc-900 border-zinc-800 text-zinc-600'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {quizAnswered !== null && i === quizQuestions[quizStep].correct && <CheckCircle2 size={16} />}
                        {quizAnswered === i && i !== quizQuestions[quizStep].correct && <AlertCircle size={16} />}
                      </div>
                    </button>
                  ))}
                </div>

                {quizAnswered !== null && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-zinc-950 rounded-xl border border-zinc-800"
                  >
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      <span className="font-bold text-zinc-200 uppercase mr-2">Explanation:</span>
                      {quizQuestions[quizStep].explanation}
                    </p>
                    <button 
                      onClick={nextQuiz}
                      className="mt-4 w-full py-3 bg-zinc-100 text-zinc-900 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2"
                    >
                      {quizStep === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                      <ChevronRight size={14} />
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="text-center space-y-6 py-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-4">
                  <CheckCircle2 size={40} />
                </div>
                <h4 className="text-3xl font-bold">Quiz Complete!</h4>
                <p className="text-zinc-400">You scored {quizScore} out of {quizQuestions.length}</p>
                <button 
                  onClick={() => {
                    setQuizStep(0);
                    setQuizScore(0);
                    setQuizFinished(false);
                    setQuizAnswered(null);
                  }}
                  className="px-8 py-3 bg-zinc-800 text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-zinc-700 transition-colors flex items-center justify-center gap-2 mx-auto"
                >
                  <RotateCcw size={14} />
                  Restart Quiz
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 p-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-zinc-500">
            <div className="w-4 h-4 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.6)]" />
            <span className="text-xs font-bold uppercase tracking-widest">
              TACE<a href="https://effervescent-kitten-d7c4df.netlify.app/" target="_blank" rel="noopener noreferrer" className="text-red-600 font-black hover:text-red-500 transition-colors">ET</a> Imaging Lab © 2026
            </span>
          </div>
          <div className="flex gap-6">
            <a href="https://radiopaedia.org/articles/transcatheter-arterial-chemoembolisation" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-500 uppercase hover:text-cyan-400 transition-colors">Radiopaedia</a>
            <a href="https://radiopaedia.org/articles/effective-atomic-number" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-500 uppercase hover:text-cyan-400 transition-colors">Z-Effective</a>
            <a href="https://pubs.rsna.org/doi/10.1148/radiol.241096" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-500 uppercase hover:text-cyan-400 transition-colors">RSNA</a>
            <a href="https://www.jacr.org/article/S1546-1440(22)00639-1/fulltext" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold text-zinc-500 uppercase hover:text-cyan-400 transition-colors">ACR</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
