import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Interactive Rigged 2D Character with State Machine:
 * States: 'idle' | 'stressed' | 'thinking' | 'happy' | 'celebrate'
 *
 * Features articulated joints (head tilt, blinking eyes, eyebrows, mouth morphs,
 * breathing torso, gesturing arms, and state props). Respects prefers-reduced-motion.
 */
export default function InteractiveCharacter({
  state = 'happy',
  interactive = false,
  shirtColor = '#F25C05',
  className = 'h-48 w-44',
}) {
  const reduce = useReducedMotion();
  const [localState, setLocalState] = useState(state);
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    setLocalState(state);
  }, [state]);

  // Natural periodic eye blink
  useEffect(() => {
    if (reduce) return undefined;
    const interval = setInterval(() => {
      setIsBlinking(true);
      const timeout = setTimeout(() => setIsBlinking(false), 140);
      return () => clearTimeout(timeout);
    }, 3600);
    return () => clearInterval(interval);
  }, [reduce]);

  const activeState = interactive ? localState : state;

  const handleInteract = () => {
    if (!interactive) return;
    setLocalState((prev) => (prev === 'celebrate' ? 'happy' : 'celebrate'));
  };

  // Rig pose parameters per state
  const headRotate =
    activeState === 'thinking' ? -6 : activeState === 'stressed' ? 4 : activeState === 'celebrate' ? -4 : 0;

  const leftArmRotate =
    activeState === 'celebrate' ? -38 : activeState === 'stressed' ? -18 : activeState === 'happy' ? -12 : 0;

  const rightArmRotate =
    activeState === 'celebrate' ? 38 : activeState === 'thinking' ? 28 : activeState === 'happy' ? 14 : 0;

  return (
    <motion.svg
      viewBox="0 0 180 200"
      className={`select-none ${
        activeState === 'celebrate'
          ? 'drop-shadow-[0_0_22px_rgba(34,211,238,0.45)]'
          : 'drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]'
      } ${interactive ? 'cursor-pointer' : ''} ${className}`}
      fill="none"
      onClick={handleInteract}
      whileHover={interactive && !reduce ? { scale: 1.04 } : undefined}
      whileTap={interactive && !reduce ? { scale: 0.97 } : undefined}
      aria-hidden={!interactive}
      role={interactive ? 'button' : undefined}
      aria-label={interactive ? 'Interactive character — tap to celebrate' : undefined}
    >
      {/* Ground shadow */}
      <ellipse cx="90" cy="186" rx="48" ry="8" fill="#0F172A" fillOpacity="0.1" />

      {/* Breathing Torso & Arms */}
      <motion.g
        animate={
          reduce
            ? undefined
            : {
                y: activeState === 'celebrate' ? [0, -5, 0] : [0, -2, 0],
              }
        }
        transition={{
          duration: activeState === 'celebrate' ? 0.9 : 2.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Left Arm */}
        <motion.g
          style={{ originX: '52px', originY: '122px' }}
          animate={reduce ? undefined : { rotate: leftArmRotate }}
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
        >
          <path d="M52 122 L28 148" stroke="#FDBA74" strokeWidth="13" strokeLinecap="round" />
          <circle cx="26" cy="150" r="7.5" fill="#FDBA74" />
        </motion.g>

        {/* Right Arm (waving / gesturing) */}
        <motion.g
          style={{ originX: '128px', originY: '122px' }}
          animate={
            reduce
              ? undefined
              : activeState === 'happy' || activeState === 'celebrate'
                ? { rotate: [rightArmRotate - 8, rightArmRotate + 10, rightArmRotate - 8] }
                : { rotate: rightArmRotate }
          }
          transition={
            activeState === 'happy' || activeState === 'celebrate'
              ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              : { type: 'spring', stiffness: 220, damping: 16 }
          }
        >
          <path d="M128 122 L152 98" stroke="#FDBA74" strokeWidth="13" strokeLinecap="round" />
          <circle cx="154" cy="95" r="7.5" fill="#FDBA74" />
        </motion.g>

        {/* Torso / Shirt */}
        <path
          d="M46 178 L50 132 C50 112, 130 112, 130 132 L134 178 Z"
          fill={shirtColor}
        />
        {/* Collar */}
        <path d="M74 116 L90 134 L106 116 Z" fill="#FFFFFF" />

        {/* Articulated Head */}
        <motion.g
          style={{ originX: '90px', originY: '104px' }}
          animate={reduce ? undefined : { rotate: headRotate }}
          transition={{ type: 'spring', stiffness: 180, damping: 15 }}
        >
          {/* Neck */}
          <rect x="81" y="96" width="18" height="20" rx="8" fill="#FDBA74" />
          {/* Face */}
          <circle cx="90" cy="68" r="33" fill="#FDBA74" />
          {/* Hair */}
          <path
            d="M58 64 C58 38, 122 36, 124 66 C114 52, 68 52, 58 64 Z"
            fill="#1E293B"
          />

          {/* Eyebrows based on state */}
          {activeState === 'stressed' ? (
            <>
              <path d="M70 56 L82 61" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
              <path d="M110 56 L98 61" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : activeState === 'thinking' ? (
            <>
              <path d="M70 57 Q76 53 82 57" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
              <path d="M98 54 Q104 49 110 54" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path d="M70 57 Q76 54 82 57" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M98 57 Q104 54 110 57" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
            </>
          )}

          {/* Eyes (with blink) */}
          {isBlinking ? (
            <>
              <line x1="72" y1="68" x2="82" y2="68" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
              <line x1="98" y1="68" x2="108" y2="68" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="77" cy="68" r="3.4" fill="#0F172A" />
              <circle cx="103" cy="68" r="3.4" fill="#0F172A" />
            </>
          )}

          {/* Cheeks */}
          <circle cx="67" cy="76" r="4" fill="#FB7185" fillOpacity="0.3" />
          <circle cx="113" cy="76" r="4" fill="#FB7185" fillOpacity="0.3" />

          {/* Mouth morphing by state */}
          {activeState === 'stressed' ? (
            <path
              d="M78 85 Q84 80 90 85 Q96 90 102 85"
              stroke="#9A3412"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          ) : activeState === 'thinking' ? (
            <line x1="82" y1="84" x2="98" y2="83" stroke="#9A3412" strokeWidth="2.8" strokeLinecap="round" />
          ) : activeState === 'celebrate' ? (
            <path
              d="M77 80 Q90 95 103 80 Z"
              fill="#9A3412"
            />
          ) : (
            <path
              d="M79 81 Q90 90 101 81"
              stroke="#9A3412"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}

          {/* State Props */}
          {activeState === 'stressed' && (
            <motion.path
              d="M126 48 C126 48, 132 56, 132 60 C132 63, 129 66, 126 66 C123 66, 120 63, 120 60 C120 56, 126 48, 126 48 Z"
              fill="#38BDF8"
              animate={reduce ? undefined : { y: [0, 5, 0], opacity: [0.9, 0.3, 0.9] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
          )}

          {activeState === 'celebrate' && (
            <g>
              <motion.circle
                cx="38"
                cy="42"
                r="4.5"
                fill="#F59E0B"
                animate={reduce ? undefined : { y: [-6, 4, -6], scale: [1, 1.35, 1] }}
                transition={{ duration: 1.1, repeat: Infinity }}
              />
              <motion.circle
                cx="144"
                cy="38"
                r="4.5"
                fill="#10B981"
                animate={reduce ? undefined : { y: [4, -6, 4], scale: [1.2, 0.9, 1.2] }}
                transition={{ duration: 1.3, repeat: Infinity }}
              />
              <motion.circle
                cx="26"
                cy="74"
                r="3.5"
                fill="#22D3EE"
                animate={reduce ? undefined : { y: [-4, 6, -4], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              />
              <motion.circle
                cx="152"
                cy="72"
                r="3.5"
                fill="#A78BFA"
                animate={reduce ? undefined : { y: [5, -5, 5], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
            </g>
          )}
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}
