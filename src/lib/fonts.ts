import { Bungee, Bungee_Inline, Barlow } from 'next/font/google';

export const bungee = Bungee({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bungee',
});

export const bungeeInline = Bungee_Inline({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bungee-inline',
});

export const barlow = Barlow({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-barlow',
});
