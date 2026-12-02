import { Playfair_Display, Outfit } from 'next/font/google';
import './globals.css';
const display = Playfair_Display({ subsets: ['latin'], variable: '--f-display', style: ['normal', 'italic'] });
const body = Outfit({ subsets: ['latin'], variable: '--f-body' });
export const metadata = {
  title: 'Chef Faiz Rasool | Chef & Hospitality Consultant',
  description: 'Chef with 18+ years across Pakistan, Saudi Arabia and Oman. Menu R&D, quality control and restaurant consultancy.'
};
export default function RootLayout({ children }) {
  return (<html lang="en" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>);
}
