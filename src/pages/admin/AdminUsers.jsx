import React, { useState } from 'react';
import { Search, Shield, User } from 'lucide-react';
import { USERS_DB } from '../../data/hotels.js';
import { useApp } from '../../context/AppContext.jsx';

export default function AdminUsers() {
  const { bookings } = useApp();
  const [search, setSearch] = useState('');

  const users = USERS_DB.filter(u =>
    !search ||
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="admin-page-header">
        <div><h1>Users</h1><p>{USERS_DB.length} registered accounts</p></div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '0 12px', maxWidth: 360, marginBottom: 20 }}>
        <Search size={15} style={{ color: 'var(--text-3)' }} />
        <input style={{ border: 'none', background: 'transparent', padding: '10px 0', fontSize: 14, color: 'var(--text)', outline: 'none', width: '100%' }}
          placeholder="Search users..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      <div className="table-wrap">
        <table>
          <thead><tr>
            <th>User</th><th>Email</th><th>Phone</th><th>Role</th><th>Bookings</th><th>Joined</th>
          </tr></thead>
          <tbody>
            {users.map(user => {
              const userBookings = bookings.filter(b => b.userId === user.id);
              const totalSpent = userBookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + (b.totalPrice || 0), 0);
              return (
                <tr key={user.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: user.role === 'admin' ? 'var(--accent)' : 'var(--bg-2)', color: user.role === 'admin' ? '#fff' : 'var(--text-2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 600, flexShrink: 0 }}>
                        {user.name[0]}
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{user.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text-3)' }}>ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ fontSize: 13 }}>{user.email}</td>
                  <td style={{ fontSize: 13, color: 'var(--text-2)' }}>{user.phone || '—'}</td>
                  <td>
                    <span className={`badge ${user.role === 'admin' ? 'badge-accent' : 'badge-success'}`}>
                      {user.role === 'admin' ? <Shield size={11} /> : <User size={11} />}
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <div style={{ fontSize: 13 }}>
                      <strong>{userBookings.length}</strong> bookings
                      {totalSpent > 0 && <div style={{ fontSize: 11, color: 'var(--text-3)' }}>${totalSpent.toLocaleString()} spent</div>}
                    </div>
                  </td>
                  <td style={{ fontSize: 12, color: 'var(--text-3)' }}>{user.joined}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
