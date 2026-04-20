import React from 'react';
import Link from 'next/link';

export default function OverviewPage() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div className="card glass" style={{ padding: '24px', transition: 'all 0.3s' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Revenue</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>$124,500</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--success)', marginTop: '8px', display: 'inline-block', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>+14.5% vs last month</div>
        </div>
        <div className="card glass" style={{ padding: '24px', transition: 'all 0.3s' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Active Leads</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>2,845</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--success)', marginTop: '8px', display: 'inline-block', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>+5.2% vs last month</div>
        </div>
        <div className="card glass" style={{ padding: '24px', transition: 'all 0.3s' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Conversion Rate</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>12.4%</div>
          <div style={{ fontSize: '0.85rem', color: '#f43f5e', marginTop: '8px', display: 'inline-block', background: 'rgba(244, 63, 94, 0.1)', padding: '4px 8px', borderRadius: '12px' }}>-1.2% vs last month</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
        <div className="glass" style={{ height: '350px', padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ margin: 0 }}>Revenue Analytics</h3>
          <div style={{ flex: 1, marginTop: '20px', display: 'flex', alignItems: 'flex-end', gap: '12px', borderBottom: '1px solid var(--border)' }}>
            <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', borderRadius: '4px 4px 0 0', height: '40%' }}></div>
            <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', borderRadius: '4px 4px 0 0', height: '60%' }}></div>
            <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', borderRadius: '4px 4px 0 0', height: '80%' }}></div>
            <div style={{ flex: 1, background: 'linear-gradient(to top, var(--primary), var(--secondary))', borderRadius: '4px 4px 0 0', height: '100%' }}></div>
          </div>
        </div>
        <div className="glass" style={{ padding: '24px', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ marginBottom: '16px' }}>Quick Actions</h3>
          <Link href="/dashboard/crm" className="btn" style={{ width: '100%', marginBottom: '12px', textAlign: 'center', textDecoration: 'none', display: 'block' }}>View All Leads</Link>
          <Link href="/dashboard/campaigns" className="btn" style={{ width: '100%', marginBottom: '12px', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border)', textAlign: 'center', textDecoration: 'none', display: 'block' }}>Create Campaign</Link>
          <Link href="/dashboard/builder" className="btn" style={{ width: '100%', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border)', textAlign: 'center', textDecoration: 'none', display: 'block' }}>Edit Landing Page</Link>
        </div>
      </div>
    </div>
  );
}
