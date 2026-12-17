import React from 'react';
import Link from 'next/link';
import { RESORT_DATA } from '@/data/resortData';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '120px 20px 60px',
        backgroundColor: '#FAF7F2',
      }}
    >
      <div
        style={{
          maxWidth: '540px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '20px',
          padding: '40px 28px',
          textAlign: 'center',
          boxShadow: '0 12px 36px rgba(18, 38, 32, 0.08)',
        }}
      >
        <p
          style={{
            fontSize: '13px',
            fontWeight: 700,
            letterSpacing: '1.5px',
            color: '#C59A78',
            textTransform: 'uppercase',
            marginBottom: '10px',
          }}
        >
          404 — Page Not Found
        </p>
        <h1 style={{ fontSize: '28px', color: '#122620', marginBottom: '12px' }}>
          Looking for your coastal getaway?
        </h1>
        <p style={{ fontSize: '15px', color: '#5C5156', lineHeight: 1.6, marginBottom: '26px' }}>
          The page you requested could not be found. Explore our deluxe AC cottages, pool facilities, or book directly.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/"
            style={{
              backgroundColor: '#122620',
              color: '#FFFFFF',
              padding: '12px 24px',
              borderRadius: '30px',
              fontSize: '14px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Back to Homepage
          </Link>
          <Link
            href="/rooms"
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
            Explore Rooms
          </Link>
        </div>
        <p style={{ fontSize: '13px', color: '#8A7F83', marginTop: '20px' }}>
          Helpdesk:{' '}
          <a href={`tel:${RESORT_DATA.phone}`} style={{ color: '#C59A78', fontWeight: 600 }}>
            {RESORT_DATA.formattedPhone}
          </a>
        </p>
      </div>
    </div>
  );
}
