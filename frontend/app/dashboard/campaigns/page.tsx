import React from 'react';

export default function CampaignsPage() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
      <div className="glass" style={{ padding: '24px' }}>
        <h3 style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Drafts</h3>
        <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px', border: '1px dashed var(--border)' }}>
          <h4>Welcome Sequence V2</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Trigger: New Registration</p>
        </div>
      </div>
      <div className="glass" style={{ padding: '24px' }}>
        <h3 style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Queued (BullMQ)</h3>
        <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '16px', borderRadius: '8px', border: '1px solid var(--primary)' }}>
          <h4>Q2 Promo Blast</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Sending to 12,450 leads...</p>
          <div style={{ height: '4px', background: 'rgba(0,0,0,0.5)', marginTop: '8px', borderRadius: '2px' }}>
            <div style={{ width: '45%', height: '100%', background: 'var(--primary)', borderRadius: '2px' }}></div>
          </div>
        </div>
      </div>
      <div className="glass" style={{ padding: '24px' }}>
        <h3 style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>Sent / Completed</h3>
        <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '8px', border: '1px solid var(--success)' }}>
          <h4>Easter Special</h4>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>Open Rate: 42% | Clicks: 15%</p>
        </div>
      </div>
    </div>
  );
}
