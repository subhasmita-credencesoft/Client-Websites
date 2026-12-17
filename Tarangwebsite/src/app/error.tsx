'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RESORT_DATA } from '@/data/resortData';

function isChunkLoadError(error: Error): boolean {
  const msg = `${error?.name || ''} ${error?.message || ''}`.toLowerCase();
  return (
    msg.includes('chunkloaderror') ||
    msg.includes('loading chunk') ||
    msg.includes('failed to fetch dynamically imported module') ||
    msg.includes('loading css chunk')
  );
}

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Route ErrorBoundary caught:', error);

    // Auto-recover once if a stale deployment chunk failed to load
    if (typeof window !== 'undefined' && error && isChunkLoadError(error)) {
      try {
        const key = 'tarangan_chunk_reload';
        if (!window.sessionStorage.getItem(key)) {
          window.sessionStorage.setItem(key, '1');
          window.location.reload();
        }
      } catch {
        // Ignore sessionStorage restrictions in private/embedded WebViews
      }
    }
  }, [error]);

  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 20px 60px',
        backgroundColor: '#FAF7F2',
        color: '#122620',
      }}
    >
      <div
        style={{
          maxWidth: '540px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '36px 28px',
          textAlign: 'center',
          boxShadow: '0 12px 36px rgba(18, 38, 32, 0.08)',
          border: '1px solid rgba(197, 154, 120, 0.25)',
        }}
      >
        <p
          style={{
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            color: '#C59A78',
            marginBottom: '10px',
          }}
        >
          Tarangan Resort • Nagaon, Alibag
        </p>
        <h1
          style={{
            fontSize: '26px',
            fontWeight: 700,
            marginBottom: '12px',
            color: '#122620',
          }}
        >
          We hit a temporary hiccup
        </h1>
        <p
          style={{
            fontSize: '15px',
            lineHeight: 1.6,
            color: '#5C5156',
            marginBottom: '24px',
          }}
        >
          Something unexpected happened while loading this section. Please refresh or return to the homepage.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
            marginBottom: '20px',
          }}
        >
          <button
            type="button"
            onClick={() => reset()}
            style={{
              backgroundColor: '#122620',
              color: '#FFFFFF',
              padding: '12px 22px',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined') window.location.reload();
            }}
            style={{
              backgroundColor: '#C59A78',
              color: '#FFFFFF',
              padding: '12px 22px',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            Reload Page
          </button>
          <Link
            href="/"
            style={{
              backgroundColor: '#FAF7F2',
              color: '#122620',
              padding: '12px 22px',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: 600,
              border: '1px solid rgba(18, 38, 32, 0.15)',
              textDecoration: 'none',
            }}
          >
            Go to Home
          </Link>
        </div>
        <p style={{ fontSize: '13px', color: '#8A7F83' }}>
          Need immediate assistance? Call{' '}
          <a href={`tel:${RESORT_DATA.phone}`} style={{ color: '#C59A78', fontWeight: 600 }}>
            {RESORT_DATA.formattedPhone}
          </a>
        </p>
      </div>
    </div>
  );
}
