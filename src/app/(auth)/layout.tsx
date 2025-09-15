import React from 'react';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-8rem)] px-4">
      {children}
    </div>
  );
}
