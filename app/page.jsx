'use client';

import { useDisclosure } from 'boodoo/react';

export default function HomePage() {
  const { isOpen, toggle } = useDisclosure();

  return (
    <main className="container py-3">
      <div className="card p-2">
        <h1 className="fs-2xl mb-1">
          <i className="hi-rocket" aria-hidden="true"></i>
          <span>Boodoo + Next.js</span>
        </h1>
        <p className="text-muted mb-2">
          <span>App Router starter with Boodoo CSS and boodoo/react hooks.</span>
        </p>
        <div>
          <button type="button" className="btn btn-primary" onClick={toggle}>
            <span>{isOpen ? 'Hide Details' : 'Show Details'}</span>
          </button>
        </div>
        {isOpen && (
          <div className="alert alert-info mt-1">
            <span>Powered by boodoo/react useDisclosure()</span>
          </div>
        )}
      </div>
    </main>
  );
}
