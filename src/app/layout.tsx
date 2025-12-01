import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'BeaconMind Technologies',
  description: 'Building modern SaaS solutions for the future.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 100 100"><g transform="translate(0 -10)"><path d="M50 5 L90 30 V90 L50 115 L10 90 V30 Z" stroke="hsl(var(--foreground))" stroke-width="3" fill="transparent" opacity="0.8"/><path d="M20 30 C 40 20, 60 20, 80 30" stroke="hsl(210 80% 70%)" stroke-width="4" fill="transparent" stroke-linecap="round"/><g fill="hsl(210 80% 70%)"><path d="M50 40 L75 65 L25 65 Z"/></g><g fill="hsl(210 80% 80%)"><path d="M25 65 L75 65 L50 95 Z"/></g><g stroke="hsl(var(--border))" stroke-width="2"><line x1="25" y1="65" x2="50" y2="40"/><line x1="50" y1="40" x2="75" y2="65"/><line x1="75" y1="65" x2="25" y2="65"/><line x1="25" y1="65" x2="50" y2="95"/><line x1="50" y1="95" x2="75" y2="65"/></g><g fill="hsl(var(--foreground))" opacity="0.9"><circle cx="25" cy="65" r="5"/><circle cx="75" cy="65" r="5"/><circle cx="50" cy="95" r="5"/><circle cx="37.5" cy="52.5" r="5"/><circle cx="62.5" cy="52.5" r="5"/></g><circle cx="50" cy="35" r="7" fill="hsl(210 80% 60%)"/></g></svg>`;
  const faviconDataUri = `data:image/svg+xml;base64,${btoa(faviconSvg)}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={faviconDataUri} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
