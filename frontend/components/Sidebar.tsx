'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const getNavLinkClass = (path: string) => {
    const isActive = pathname === path || (path !== '/' && pathname.startsWith(path));
    return `nav-item ${isActive ? 'active' : ''}`;
  };

  return (
    <aside style={{ width: '260px', padding: '24px', display: 'flex', flexDirection: 'column', borderRight: '1px solid var(--border)', background: 'rgba(15, 23, 42, 0.8)', zIndex: 10, height: '100vh', position: 'fixed', left: 0, top: 0 }}>
      <div style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '40px', background: 'linear-gradient(45deg, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '24px', height: '24px', background: 'linear-gradient(45deg, var(--primary), var(--secondary))', borderRadius: '6px' }}></div>
        KamiTrust
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <Link href="/dashboard" className={getNavLinkClass('/dashboard')}>Dashboard</Link>
        <Link href="/dashboard/crm" className={getNavLinkClass('/dashboard/crm')}>CRM & Leads</Link>
        <Link href="/dashboard/campaigns" className={getNavLinkClass('/dashboard/campaigns')}>Email Campaigns</Link>
        <Link href="/dashboard/builder" className={getNavLinkClass('/dashboard/builder')}>Builder</Link>
        <Link href="/dashboard/affiliates" className={getNavLinkClass('/dashboard/affiliates')}>Affiliates</Link>
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
        <Link href="/login" className="nav-item" style={{ color: '#f43f5e', textDecoration: 'none' }}>Logout / Switch Account</Link>
      </div>

    </aside>
  );
}
