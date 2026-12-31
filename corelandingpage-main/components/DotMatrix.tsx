import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export type DotMatrixState = 'idle' | 'scanning' | 'tracking' | 'thinking' | 'alert' | 'success';
export type DotMatrixSize = 'sm' | 'md' | 'lg';

interface DotMatrixProps {
  state?: DotMatrixState;
  size?: DotMatrixSize;
  className?: string;
  label?: string;
}

const SIZE_PX: Record<DotMatrixSize, number> = {
  sm: 18,
  md: 24,
  lg: 34,
};

// Precomputed 25 coordinates in a 5x5 SVG grid (viewBox 0 0 28 28)
const DOTS = Array.from({ length: 25 }, (_, i) => {
  const row = Math.floor(i / 5);
  const col = i % 5;
  return {
    id: i,
    row,
    col,
    cx: 3.5 + col * 5.25,
    cy: 3.5 + row * 5.25,
  };
});

// Helper sets for crisp geometric matrix patterns
const isInnerCrossOrCenter = (r: number, c: number) =>
  (r >= 1 && r <= 3 && c >= 1 && c <= 3) && (r === 2 || c === 2 || (r === 1 && c === 1) || (r === 3 && c === 3));

const isTrackingReticle = (r: number, c: number) => {
  const cornerL =
    (r === 0 && (c === 0 || c === 1 || c === 3 || c === 4)) ||
    (r === 4 && (c === 0 || c === 1 || c === 3 || c === 4)) ||
    (c === 0 && (r === 1 || r === 3)) ||
    (c === 4 && (r === 1 || r === 3));
  const center = r === 2 && c === 2;
  return cornerL || center;
};

const isAlertDiamond = (r: number, c: number) => Math.abs(r - 2) + Math.abs(c - 2) <= 2;

const isSuccessCheck = (r: number, c: number) =>
  (r === 2 && c === 0) ||
  (r === 3 && c === 1) ||
  (r === 4 && c === 2) ||
  (r === 3 && c === 2) ||
  (r === 2 && c === 3) ||
  (r === 1 && c === 4);

const PERIMETER_ORDER = [
  '0,0', '0,1', '0,2', '0,3', '0,4',
  '1,4', '2,4', '3,4', '4,4',
  '4,3', '4,2', '4,1', '4,0',
  '3,0', '2,0', '1,0',
];

export const DotMatrix: React.FC<DotMatrixProps> = ({
  state = 'idle',
  size = 'md',
  className = '',
  label,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const px = SIZE_PX[size];
  const activeColor = state === 'alert' ? '#F43F5E' : '#10B981';

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      role="img"
      aria-label={label || `CORE presence: ${state}`}
    >
      <svg
        width={px}
        height={px}
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        {DOTS.map(({ id, row, col, cx, cy }) => {
          let animateProps: { opacity: number | number[]; scale: number | number[] } = {
            opacity: 0.14,
            scale: 1,
          };
          let transitionProps: Record<string, unknown> = {
            duration: 0.3,
          };

          if (prefersReducedMotion) {
            if (state === 'alert') {
              animateProps = { opacity: isAlertDiamond(row, col) ? 0.95 : 0.14, scale: 1 };
            } else if (state === 'tracking') {
              animateProps = { opacity: isTrackingReticle(row, col) ? 1 : 0.14, scale: 1 };
            } else if (state === 'success') {
              animateProps = { opacity: isSuccessCheck(row, col) ? 1 : 0.14, scale: 1 };
            } else {
              animateProps = { opacity: isInnerCrossOrCenter(row, col) ? 0.85 : 0.14, scale: 1 };
            }
          } else if (state === 'idle') {
            const active = isInnerCrossOrCenter(row, col);
            const dist = Math.abs(row - 2) + Math.abs(col - 2);
            animateProps = active
              ? { opacity: [0.35, 0.95, 0.35], scale: [0.9, 1.08, 0.9] }
              : { opacity: 0.14, scale: 0.95 };
            transitionProps = active
              ? {
                  duration: 2.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: dist * 0.18,
                }
              : { duration: 0.35 };
          } else if (state === 'scanning') {
            animateProps = {
              opacity: [0.16, 1, 0.16],
              scale: [0.85, 1.2, 0.85],
            };
            transitionProps = {
              duration: 1.05,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: (col * 0.07) + (row * 0.03),
            };
          } else if (state === 'tracking') {
            const lit = isTrackingReticle(row, col);
            animateProps = lit
              ? { opacity: 1, scale: row === 2 && col === 2 ? [1.05, 1.25, 1.05] : 1.15 }
              : { opacity: 0.12, scale: 0.85 };
            transitionProps =
              row === 2 && col === 2
                ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                : { type: 'spring', stiffness: 420, damping: 28 };
          } else if (state === 'alert') {
            const inDiamond = isAlertDiamond(row, col);
            const dist = Math.abs(row - 2) + Math.abs(col - 2);
            animateProps = inDiamond
              ? { opacity: [0.45, 1, 0.45], scale: [0.92, 1.22, 0.92] }
              : { opacity: 0.12, scale: 0.85 };
            transitionProps = inDiamond
              ? {
                  duration: 0.95,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: dist * 0.08,
                }
              : { duration: 0.25 };
          } else if (state === 'thinking') {
            const key = `${row},${col}`;
            const idx = PERIMETER_ORDER.indexOf(key);
            if (idx !== -1) {
              animateProps = {
                opacity: [0.15, 1, 0.15],
                scale: [0.88, 1.18, 0.88],
              };
              transitionProps = {
                duration: 1.4,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: idx * 0.08,
              };
            } else if (row === 2 && col === 2) {
              animateProps = { opacity: [0.4, 0.9, 0.4], scale: 1.05 };
              transitionProps = { duration: 1.4, repeat: Infinity, ease: 'easeInOut' };
            } else {
              animateProps = { opacity: 0.12, scale: 0.85 };
            }
          } else if (state === 'success') {
            const isCheck = isSuccessCheck(row, col);
            animateProps = isCheck
              ? { opacity: 1, scale: 1.2 }
              : { opacity: 0.12, scale: 0.85 };
            transitionProps = {
              type: 'spring',
              stiffness: 460,
              damping: 24,
              delay: isCheck ? col * 0.04 : 0,
            };
          }

          return (
            <motion.circle
              key={id}
              cx={cx}
              cy={cy}
              r={1.65}
              fill={activeColor}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              animate={animateProps}
              transition={transitionProps}
            />
          );
        })}
      </svg>
    </span>
  );
};
