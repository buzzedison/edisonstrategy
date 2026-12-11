import { Cormorant, Montserrat } from 'next/font/google';

export const display = Cormorant({ subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-display' });
export const body = Montserrat({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body' });

export const btnPrimary =
  'group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#1C1917] px-7 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#A16207] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A16207]';
export const btnGold =
  'group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#CA8A04] px-7 text-sm font-semibold text-[#1C1917] transition-all duration-200 hover:bg-[#EAB308] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAB308]';
export const textLink =
  'group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold underline decoration-[#A16207]/50 decoration-2 underline-offset-[6px] transition-colors duration-200 hover:decoration-[#A16207]';
export const kicker = 'text-sm font-semibold text-[#A16207]';
export const kickerDark = 'text-sm font-semibold text-[#E0B04A]';
export const h2 = 'font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.02] tracking-[-0.015em]';

