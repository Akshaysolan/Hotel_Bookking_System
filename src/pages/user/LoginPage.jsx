import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Phone, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import toast from 'react-hot-toast';
import './LoginPage.css';

export default function LoginPage() {
  const { login, register } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', name: '', phone: '' });

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { toast.error('Please fill all fields'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      toast.success(`Welcome back, ${result.user.name.split(' ')[0]}!`);
      navigate(result.user.role === 'admin' ? '/admin' : '/');
    } else {
      toast.error(result.error);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { toast.error('Please fill required fields'); return; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = register(form.name, form.email, form.password, form.phone);
    setLoading(false);
    if (result.success) {
      toast.success('Account created! Welcome to LuxeStay!');
      navigate('/');
    } else {
      toast.error(result.error);
    }
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&auto=format&fit=crop" alt="hotel" />
        <div className="login-left-overlay">
          <div className="login-left-content">
            <div className="login-logo">✦ LuxeStay</div>
            <h2>Experience Luxury Like Never Before</h2>
            <p>Access 2,400+ premium hotels across 62 breathtaking destinations.</p>
            <div className="login-testimonial">
              <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop" alt="" />
              <div>
                <p>"LuxeStay transformed our anniversary trip into pure magic."</p>
                <strong>Amelia Chen — San Francisco</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-form-wrap">
          <div className="login-tabs">
            <button className={tab === 'login' ? 'active' : ''} onClick={() => setTab('login')}>Sign In</button>
            <button className={tab === 'register' ? 'active' : ''} onClick={() => setTab('register')}>Create Account</button>
          </div>

          {tab === 'login' ? (
            <form className="auth-form animate-fade" onSubmit={handleLogin}>
              <h2>Welcome Back</h2>
              <p className="auth-subtitle">Sign in to continue your journey</p>
              <div className="input-icon-wrap">
                <Mail size={16} className="input-icon" />
                <input type="email" placeholder="Email address" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="input-icon-wrap">
                <Lock size={16} className="input-icon" />
                <input type={showPwd ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={e => set('password', e.target.value)} />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                {loading ? <span className="spinner" /> : <>Sign In <ArrowRight size={16} /></>}
              </button>
              <div className="demo-credentials">
                <p>Demo credentials:</p>
                <div className="demo-creds-grid">
                  <button type="button" onClick={() => setForm(f => ({ ...f, email: 'priya@example.com', password: 'user123' }))}>
                    <strong>User</strong> priya@example.com / user123
                  </button>
                  <button type="button" onClick={() => setForm(f => ({ ...f, email: 'admin@luxestay.com', password: 'admin123' }))}>
                    <strong>Admin</strong> admin@luxestay.com / admin123
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form className="auth-form animate-fade" onSubmit={handleRegister}>
              <h2>Join LuxeStay</h2>
              <p className="auth-subtitle">Create your account to start booking</p>
              <div className="input-icon-wrap">
                <User size={16} className="input-icon" />
                <input placeholder="Full name *" value={form.name} onChange={e => set('name', e.target.value)} />
              </div>
              <div className="input-icon-wrap">
                <Mail size={16} className="input-icon" />
                <input type="email" placeholder="Email address *" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
              <div className="input-icon-wrap">
                <Phone size={16} className="input-icon" />
                <input placeholder="Phone (optional)" value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
              <div className="input-icon-wrap">
                <Lock size={16} className="input-icon" />
                <input type={showPwd ? 'text' : 'password'} placeholder="Password (min 6 chars) *" value={form.password} onChange={e => set('password', e.target.value)} />
                <button type="button" className="pwd-toggle" onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              <button type="submit" className="btn btn-primary btn-lg auth-submit" disabled={loading}>
                {loading ? <span className="spinner" /> : <>Create Account <ArrowRight size={16} /></>}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
