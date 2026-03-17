import React, { useState } from 'react';
import { Sun, Moon, Waves, Trees, Star, Save, Bell, Globe, Shield, CreditCard } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';

const THEMES = [
  { id: 'light', label: 'Light', icon: Sun, desc: 'Clean & minimal' },
  { id: 'dark', label: 'Dark', icon: Moon, desc: 'Easy on the eyes' },
  { id: 'ocean', label: 'Ocean', icon: Waves, desc: 'Calm blue tones' },
  { id: 'forest', label: 'Forest', icon: Trees, desc: 'Natural greens' },
  { id: 'midnight', label: 'Midnight', icon: Star, desc: 'Deep indigo' },
];

export default function AdminSettings() {
  const { theme, setTheme } = useApp();
  const [settings, setSettings] = useState({
    siteName: 'LuxeStay', siteEmail: 'admin@luxestay.com', currency: 'USD',
    notifications: true, twoFactor: false, autoConfirm: false,
    taxRate: 12, serviceFee: 25,
  });
  const set = (k, v) => setSettings(p => ({ ...p, [k]: v }));

  return (
    <div>
      <div className="admin-page-header">
        <div><h1>Settings</h1><p>Manage site configuration</p></div>
        <button className="btn btn-primary" onClick={() => toast.success('Settings saved!')}><Save size={15} /> Save All</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Theme */}
        <div style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: 24, gridColumn: '1/-1' }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Sun size={16} /> Appearance</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
            {THEMES.map(t => {
              const Icon = t.icon;
              return (
                <button key={t.id}
                  onClick={() => setTheme(t.id)}
                  style={{
                    padding: '14px 10px',
                    border: `2px solid ${theme === t.id ? 'var(--accent)' : 'var(--border)'}`,
                    borderRadius: 10,
                    background: theme === t.id ? 'var(--accent-light)' : 'var(--bg-2)',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 6,
                    transition: 'all 0.2s',
                  }}>
                  <Icon size={18} style={{ color: theme === t.id ? 'var(--accent)' : 'var(--text-2)' }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: theme === t.id ? 'var(--accent)' : 'var(--text)' }}>{t.label}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-3)' }}>{t.desc}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* General */}
        <div style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Globe size={16} /> General</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Site Name', key: 'siteName' },
              { label: 'Contact Email', key: 'siteEmail' },
              { label: 'Currency', key: 'currency' },
            ].map(({ label, key }) => (
              <div key={key} className="form-group">
                <label>{label}</label>
                <input value={settings[key]} onChange={e => set(key, e.target.value)} />
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><CreditCard size={16} /> Pricing</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="form-group">
              <label>Tax Rate (%)</label>
              <input type="number" min={0} max={30} value={settings.taxRate} onChange={e => set('taxRate', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Service Fee ($)</label>
              <input type="number" min={0} value={settings.serviceFee} onChange={e => set('serviceFee', e.target.value)} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderTop: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>Auto-confirm bookings</div>
                <div style={{ fontSize: 12, color: 'var(--text-3)' }}>Skip manual approval</div>
              </div>
              <button onClick={() => set('autoConfirm', !settings.autoConfirm)}
                style={{ width: 44, height: 24, borderRadius: 12, background: settings.autoConfirm ? 'var(--accent)' : 'var(--bg-2)', border: '1.5px solid var(--border)', cursor: 'pointer', position: 'relative', transition: 'all 0.2s' }}>
                <div style={{ width: 18, height: 18, borderRadius: 9, background: '#fff', position: 'absolute', top: 2, left: settings.autoConfirm ? 22 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Bell size={16} /> Notifications</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Email notifications', sub: 'New bookings & cancellations', key: 'notifications' },
              { label: 'Two-factor auth', sub: 'Require 2FA for admin login', key: 'twoFactor' },
            ].map(({ label, sub, key }) => (
              <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{label}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-3)' }}>{sub}</div>
                </div>
                <button onClick={() => set(key, !settings[key])}
                  style={{ width: 44, height: 24, borderRadius: 12, background: settings[key] ? 'var(--accent)' : 'var(--bg-2)', border: '1.5px solid var(--border)', cursor: 'pointer', position: 'relative', transition: 'all 0.2s', flexShrink: 0 }}>
                  <div style={{ width: 18, height: 18, borderRadius: 9, background: '#fff', position: 'absolute', top: 2, left: settings[key] ? 22 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Security */}
        <div style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius)', padding: 24 }}>
          <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}><Shield size={16} /> Security</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ padding: 14, background: 'var(--bg-2)', borderRadius: 8, fontSize: 13, color: 'var(--text-2)' }}>
              <strong style={{ color: 'var(--text)' }}>Session timeout:</strong> 24 hours
            </div>
            <div style={{ padding: 14, background: 'var(--bg-2)', borderRadius: 8, fontSize: 13, color: 'var(--text-2)' }}>
              <strong style={{ color: 'var(--text)' }}>Failed login limit:</strong> 5 attempts
            </div>
            <button className="btn btn-secondary btn-sm" onClick={() => toast.success('Password reset email sent!')}>
              Change Admin Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
