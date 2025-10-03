import type {Metadata} from 'next';
import { Toaster } from "@/components/ui/toaster";
import './globals.css';
import { ContactForm } from '@/components/landing/contact-form';

export const metadata: Metadata = {
  title: 'EventFlow - Servez plus vite, sans file d’attente.',
  description: 'La commande et le paiement à table pensés pour les pros de l’événementiel.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-purple-950/30 via-transparent to-blue-950/30 -z-10" />
        {children}
        <Toaster />
        <ContactForm />
      </body>
    </html>
  );
}
