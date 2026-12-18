import React from 'react';

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen w-full bg-clinical-canvas text-clinical-ink">
      <main className="w-full min-h-screen px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
        {children}
      </main>
    </div>
  );
}
