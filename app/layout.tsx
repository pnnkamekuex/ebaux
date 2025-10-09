import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-primary' });

export const metadata: Metadata = {
  title: 'Ebaux',
  description:
    'Ebaux centraliza exámenes de EBAU/PAU para que estudiantes y docentes colaboren con materiales actualizados en un entorno moderno.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={plusJakarta.variable}>
      <body>{children}</body>
    </html>
  );
}