import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'dofurs | Premium Pet Services',
  description: 'dofurs connects pet owners with trusted, premium pet service providers.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="bg-white text-ink antialiased">{children}</body>
    </html>
  );
}
