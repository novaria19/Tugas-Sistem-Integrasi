import React from 'react';

export default function BuilderPage() {
  return (
    <div style={{ display: 'flex', gap: '24px', height: '70vh' }}>
      <div className="glass" style={{ width: '250px', padding: '24px' }}>
        <h3 style={{ marginBottom: '16px', fontSize: '1rem' }}>UI Blocks</h3>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '8px', cursor: 'move', textAlign: 'center' }}>Header Hero</div>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '8px', cursor: 'move', textAlign: 'center' }}>Feature Grid</div>
        <div style={{ padding: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border)', borderRadius: '8px', marginBottom: '8px', cursor: 'move', textAlign: 'center' }}>CTA Form</div>
      </div>
      <div className="glass" style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border)' }}>
        <div style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '16px' }}>Visual Canvas Viewer</div>
        <p style={{ color: 'var(--text-muted)' }}>Drag blocks here to build your landing page.</p>
      </div>
    </div>
  );
}
