import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { RESORT_DATA } from '@/data/resortData';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Tarangan Resort Nagaon-Alibag',
  description: 'Stay terms, check-in policies, and reservation guidelines at Tarangan Resort Nagaon-Alibag.',
  alternates: {
    canonical: '/terms-and-conditions',
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div style={{ backgroundColor: '#FAF7F2', minHeight: '100vh', padding: '120px 20px 80px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', background: '#FFFFFF', padding: 'clamp(24px, 5vw, 48px)', borderRadius: '20px', boxShadow: '0 8px 30px rgba(18, 38, 32, 0.06)' }}>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#666', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#1B2D2A', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={14} />
          <span>Terms & Conditions</span>
        </nav>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(197, 154, 120, 0.15)', borderRadius: '20px', color: '#C59A78', fontSize: '12px', fontWeight: 600, marginBottom: '16px' }}>
          <ShieldCheck size={16} />
          <span>Resort Stay Guidelines</span>
        </div>

        <h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)', color: '#122620', marginBottom: '20px' }}>Terms & Conditions</h1>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '24px' }}>
          Welcome to {RESORT_DATA.name}. By confirming a reservation or staying at our property, you agree to comply with our resort rules and stay guidelines.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>1. Check-In & Check-Out Timings</h2>
        <ul style={{ color: '#5C5156', lineHeight: 1.8, paddingLeft: '20px', marginBottom: '16px' }}>
          <li><strong>Check-in Time:</strong> {RESORT_DATA.policies.checkInTime}</li>
          <li><strong>Check-out Time:</strong> {RESORT_DATA.policies.checkOutTime}</li>
          <li>Early check-in and late check-out are subject to availability and prior confirmation with reception.</li>
        </ul>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>2. Identity Verification</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '16px' }}>
          As per government regulations, all adult guests must present a valid government-issued photo ID (Aadhar Card, Passport, Voter ID, or Driving License) upon check-in. PAN cards are not accepted as proof of identity.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>3. Swimming Pool Rules</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '16px' }}>
          Appropriate swimwear is compulsory for pool entry. Children must be supervised by an adult at all times. Food, glassware, and alcoholic beverages are strictly prohibited in the pool area.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>4. Pet & Smoking Policies</h2>
        <ul style={{ color: '#5C5156', lineHeight: 1.8, paddingLeft: '20px', marginBottom: '16px' }}>
          <li><strong>Pet Policy:</strong> {RESORT_DATA.policies.petPolicy}</li>
          <li><strong>Smoking Policy:</strong> {RESORT_DATA.policies.smokingPolicy}</li>
        </ul>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>5. Cancellation & Refunds</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '24px' }}>
          {RESORT_DATA.policies.cancellation} For modifications or cancellations, please reach out to our desk at{' '}
          <a href={`tel:${RESORT_DATA.phone}`} style={{ color: '#C59A78', fontWeight: 600 }}>{RESORT_DATA.formattedPhone}</a>.
        </p>

        <div style={{ borderTop: '1px solid #EEE', paddingTop: '20px', marginTop: '30px' }}>
          <Link href="/" style={{ color: '#122620', fontWeight: 600, textDecoration: 'none' }}>← Return to Homepage</Link>
        </div>
      </div>
    </div>
  );
}
