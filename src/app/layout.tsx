import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Sidebar } from '@/components/Sidebar';

export const metadata = {
  title: 'Rick and Morty App',
  description: 'Character listing application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const sidebarItems = [
    { label: 'Characters', href: '/' },
    { label: 'Dashboard', href: '/dashboard' },
  ];

  return (
    <html lang="en">
      <body style={{ display: 'flex', margin: 0 }}>
        <Sidebar title="Rick & Morty Characters" items={sidebarItems} />
        <main style={{
          flex: 1,
          overflow: 'auto',
          marginLeft: '240px',
          minHeight: '100vh'
        }}>
          {children}
        </main>
      </body>
    </html>
  )
}
