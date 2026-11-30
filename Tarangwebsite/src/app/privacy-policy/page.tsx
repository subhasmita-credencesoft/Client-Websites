import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ChevronRight } from 'lucide-react';
import { RESORT_DATA } from '@/data/resortData';

export const metadata: Metadata = {
  title: 'Privacy Policy | Tarangan Resort Nagaon-Alibag',
  description: 'Privacy policy and guest data protection commitment at Tarangan Resort Nagaon-Alibag.',
  alternates: {
    canonical: '/privacy-policy',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div style={{ backgroundColor: '#FAF7F2', minHeight: '100vh', padding: '120px 20px 80px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', background: '#FFFFFF', padding: 'clamp(24px, 5vw, 48px)', borderRadius: '20px', boxShadow: '0 8px 30px rgba(18, 38, 32, 0.06)' }}>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#666', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#1B2D2A', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={14} />
          <span>Privacy Policy</span>
        </nav>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(197, 154, 120, 0.15)', borderRadius: '20px', color: '#C59A78', fontSize: '12px', fontWeight: 600, marginBottom: '16px' }}>
          <ShieldCheck size={16} />
          <span>Guest Privacy & Data Trust</span>
        </div>

        <h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)', color: '#122620', marginBottom: '20px' }}>Privacy Policy</h1>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '24px' }}>
          At {RESORT_DATA.name}, accessible from {RESORT_DATA.website}, the privacy of our visitors and guests is of utmost importance. This Privacy Policy outlines the types of information we collect, how it is used, and how we protect your personal details.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>1. Information We Collect</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '16px' }}>
          When you make a reservation inquiry, contact our front desk, or book a stay, we may collect your name, phone number, email address, city of residence, and stay dates. This information is required for check-in compliance, reservation verification, and guest service communication.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>2. How We Use Your Information</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '16px' }}>
          Your details are strictly utilized to confirm your cottage reservation, provide travel assistance to Nagaon-Alibag, process invoicing, and respond to your direct queries. We do not sell, rent, or lease guest information to third parties.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>3. Secure Direct Bookings</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '16px' }}>
          Online reservations and payments are securely processed through our certified booking partner BookOne and authorized payment gateways utilizing industry-standard encryption protocols.
        </p>

        <h2 style={{ fontSize: '20px', color: '#122620', marginTop: '28px', marginBottom: '12px' }}>4. Contact Desk</h2>
        <p style={{ color: '#5C5156', lineHeight: 1.7, marginBottom: '24px' }}>
          If you have questions regarding this policy or your personal data, feel free to contact us at{' '}
          <a href={`mailto:${RESORT_DATA.email}`} style={{ color: '#C59A78', fontWeight: 600 }}>{RESORT_DATA.email}</a> or call{' '}
          <a href={`tel:${RESORT_DATA.phone}`} style={{ color: '#C59A78', fontWeight: 600 }}>{RESORT_DATA.formattedPhone}</a>.
        </p>

        <div style={{ borderTop: '1px solid #EEE', paddingTop: '20px', marginTop: '30px' }}>
          <Link href="/" style={{ color: '#122620', fontWeight: 600, textDecoration: 'none' }}>← Return to Homepage</Link>
        </div>
      </div>
    </div>
  );
}
