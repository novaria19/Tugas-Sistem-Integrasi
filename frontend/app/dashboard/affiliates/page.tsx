import React from 'react';

export default function AffiliatesPage() {
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '32px' }}>
        <div className="card glass" style={{ padding: '24px', transition: 'all 0.3s' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Total Referrals</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>1,450</div>
        </div>
        <div className="card glass" style={{ padding: '24px', transition: 'all 0.3s' }}>
          <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '8px' }}>Pending Payouts</div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>$8,230</div>
        </div>
      </div>
      <div className="glass" style={{ padding: '24px' }}>
        <h3>Top Affiliates</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Affiliate ID</th>
              <th>Link Clicks</th>
              <th>Conversions</th>
              <th>Commission</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#AFF-1092</td>
              <td>4,500</td>
              <td>102</td>
              <td>$2,040.00</td>
            </tr>
            <tr>
              <td>#AFF-1144</td>
              <td>3,200</td>
              <td>85</td>
              <td>$1,700.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
