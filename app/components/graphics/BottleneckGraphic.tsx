'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const C = 260;
const R = 168;
const labels = ['Pricing', 'Hiring', 'Product', 'Support', 'Spend', 'Marketing', 'Sales', 'Planning'];
const nodes = labels.map((label, i) => {
  const a = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
  return { label, x: C + R * Math.cos(a), y: C + R * Math.sin(a), lx: C + (R + 42) * Math.cos(a), ly: C + (R + 42) * Math.sin(a), a };
});

const STONE = '#f7f5f0';
const GOLD = '#efbf62';

export default function BottleneckGraphic() {
  const reduceMotion = useReducedMotion();
  const [carried, setCarried] = useState(false);

  return (
    <div className="w-full">
      <svg viewBox="0 0 520 520" role="img" aria-label={carried ? 'Work flowing between teammates without passing through the founder' : 'Every decision routed through the founder in the centre'} className="mx-auto h-auto w-full max-w-[34rem]">
        {/* subtle outer reference ring */}
        <circle cx={C} cy={C} r={R} fill="none" stroke={STONE} strokeOpacity={0.08} strokeDasharray="4 6" strokeWidth={1} />
        {/* spokes */}
        {nodes.map((n, i) => (
          <motion.line
            key={`spoke-${i}`}
            x1={n.x}
            y1={n.y}
            x2={C}
            y2={C}
            stroke={carried ? STONE : GOLD}
            strokeWidth={1.5}
            initial={false}
            animate={{ opacity: carried ? 0.08 : 0.45 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
          />
        ))}
        {/* ring */}
        {nodes.map((n, i) => {
          const m = nodes[(i + 1) % nodes.length];
          return (
            <motion.line
              key={`ring-${i}`}
              x1={n.x}
              y1={n.y}
              x2={m.x}
              y2={m.y}
              stroke={GOLD}
              strokeWidth={1.75}
              initial={false}
              animate={{ opacity: carried ? 0.7 : 0, pathLength: carried ? 1 : 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.8, delay: carried ? i * 0.05 : 0 }}
            />
          );
        })}

        {/* packets */}
        {!reduceMotion && <g key={carried ? 'carried' : 'routed'}>
          {nodes.map((n, i) => {
            const m = nodes[(i + 1) % nodes.length];
            const to = carried ? m : { x: C, y: C };
            return (
              <motion.circle
                key={`p-${i}`}
                r={4.5}
                fill={carried ? GOLD : STONE}
                initial={{ cx: n.x, cy: n.y, opacity: 0 }}
                animate={{ cx: [n.x, to.x], cy: [n.y, to.y], opacity: [0, 1, 1, 0] }}
                transition={{ duration: carried ? 1.8 : 2.4, delay: i * (carried ? 0.22 : 0.3), repeat: Infinity, ease: 'easeInOut', times: [0, 0.15, 0.85, 1] }}
              />
            );
          })}
        </g>}

        {/* the founder */}
        <motion.circle
          cx={C}
          cy={C}
          fill="none"
          stroke={GOLD}
          strokeWidth={1.75}
          initial={false}
          animate={carried ? { r: 16, opacity: 0.55 } : { r: reduceMotion ? 40 : [40, 49, 40], opacity: 0.9 }}
          transition={reduceMotion ? { duration: 0 } : carried ? { duration: 0.6 } : { duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.circle cx={C} cy={C} fill={carried ? GOLD : STONE} initial={false} animate={{ r: carried ? 6 : 30 }} transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 160, damping: 18 }} />
        <motion.text x={C} y={C + 5} textAnchor="middle" fontSize="14" fontWeight="600" fill="#141412" initial={false} animate={{ opacity: carried ? 0 : 1 }}>
          You
        </motion.text>

        {/* team nodes */}
        {nodes.map((n) => (
          <g key={n.label}>
            <circle cx={n.x} cy={n.y} r={8.5} fill="#161614" stroke={carried ? GOLD : STONE} strokeWidth={2} />
            <text x={n.lx} y={n.ly + 5} textAnchor="middle" fontSize="16" fontWeight="500" fill={STONE} fillOpacity={0.85}>
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      <div className="mx-auto mt-6 flex w-fit rounded-full border border-white/10 bg-white/[0.06] p-1.5 backdrop-blur-sm" role="group" aria-label="Show how work flows">
        <button
          type="button"
          aria-pressed={!carried}
          onClick={() => setCarried(false)}
          className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${!carried ? 'bg-[#f4f2ec] text-[#141412] shadow-sm' : 'text-white/80 hover:text-white'}`}
        >
          Through you
        </button>
        <button
          type="button"
          aria-pressed={carried}
          onClick={() => setCarried(true)}
          className={`min-h-[44px] rounded-full px-4 text-sm font-medium transition-colors ${carried ? 'bg-[#f7f5f0] text-[#111111]' : 'text-white/80 hover:text-white'}`}
        >
          Through the team
        </button>
      </div>
    </div>
  );
}
