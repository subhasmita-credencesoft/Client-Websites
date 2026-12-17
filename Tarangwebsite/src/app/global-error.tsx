'use client';

import React, { useEffect } from 'react';

function isChunkLoadError(error: Error): boolean {
  const msg = `${error?.name || ''} ${error?.message || ''}`.toLowerCase();
  return (
    msg.includes('chunkloaderror') ||
    msg.includes('loading chunk') ||
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('loading css chunk')
  );
}

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('GlobalError caught:', error);

    if (typeof window !== 'undefined' && error && isChunkLoadError(error)) {
      try {
        const key = 'tarangan_global_chunk_reload';
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      } catch {
        // Ignore sessionStorage restrictions
      }
    }
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: '#FAF7F2',
          color: '#122620',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            backgroundColor: '#FFFFFF',
            borderRadius: '20px',
            padding: '36px 28px',
            textAlign: 'center',
            boxShadow: '0 12px 36px rgba(18, 38, 32, 0.1)',
          }}
        >
          <h2 style={{ fontSize: '24px', margin: '0 0 12px' }}>
            Tarangan Resort
          </h2>
          <p style={{ fontSize: '15px', lineHeight: 1.6, color: '#5C5156', margin: '0 0 24px' }}>
            A temporary display error occurred while loading the page. Please reload to view the latest version.
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.location.reload();
                } else {
                  reset();
                }
              }}
              style={{
                backgroundColor: '#122620',
                color: '#FFFFFF',
                padding: '12px 24px',
                borderRadius: '30px',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reload Page
            </button>
            <a
              href="tel:+917756838900"
              style={{
                backgroundColor: '#C59A78',
                color: '#FFFFFF',
                padding: '12px 24px',
                borderRadius: '30px',
                fontSize: '14px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Call +91 77568 38900
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
