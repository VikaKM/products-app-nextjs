import type { Metadata } from 'next';
import AuthProvider from '@/components/AuthProvider/AuthProvider';
import './globals.scss';

export const metadata: Metadata = {
  title: 'AbeloHost Shop',
  description: 'Test task with Next.js, Zustand and DummyJSON',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
