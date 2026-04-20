import React from 'react';
import Sidebar from '@/components/Sidebar';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      <Sidebar />
      <main style={{ flex: 1, padding: '32px', overflowY: 'auto', marginLeft: '260px', position: 'relative' }}>
        <div className="particle" style={{ width: '500px', height: '500px', top: '-100px', left: '-100px', position: 'absolute' }}></div>
        <div className="particle" style={{ width: '600px', height: '600px', bottom: '-200px', right: '-100px', background: 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)', position: 'absolute' }}></div>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', position: 'relative', zIndex: 10 }}>
          <div>
            <h2 style={{ fontWeight: 600, fontSize: '1.5rem' }}>Enterprise</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>Welcome back to KamiTrust</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input type="text" placeholder="Search globally..." style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border)', padding: '10px 20px', borderRadius: '20px', width: '300px', color: 'var(--text-main)', fontSize: '0.9rem', outline: 'none' }} />
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(45deg, #f59e0b, #ef4444)' }}></div>
          </div>
        </header>

        <div style={{ position: 'relative', zIndex: 10 }}>
          {children}
        </div>
      </main>
    </div>
  );
}
