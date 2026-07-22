import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { getConfig } from '@/lib/getConfig';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const config = getConfig();
  const primaryColor = config?.theme?.primary_color || '#007bff';
  const secondaryColor = config?.theme?.secondary_color || '#6c757d';
  const buttonStyleClass = config?.theme?.button_style 
    ? `btn-style-${config.theme.button_style}` 
    : 'btn-style-rounded';

  return (
    <html lang="id" className={inter.className}>
      <head>
        <link
          rel="stylesheet"
          type="text/css"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/regular/style.css"
        />
        <style>{`
          :root {
            --primary-color: ${primaryColor};
            --secondary-color: ${secondaryColor};
          }
        `}</style>
      </head>
      <body className={buttonStyleClass}>{children}</body>
    </html>
  );
}
