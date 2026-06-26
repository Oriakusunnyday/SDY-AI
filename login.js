import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { authAPI } from '../../utils/api';

export default function AdminLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ email:'', password:'' });
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = async (e) => {
    e.preventDefault();
    setErr('');
    setLoading(true);
    try {
      const data = await authAPI.login(form);
      if (data.role !== 'admin') return setErr('Not an admin account.');
      localStorage.setItem('sdy_token', data.token);
      localStorage.setItem('sdy_role', 'admin');
      router.replace('/admin');
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  };

  const s={minHeight:'100vh',background:'linear-gradient(135deg,#1E1B4B 0%,#0A1628 100%)',display:'flex',alignItems:'center',justifyContent:'center',padding:'2rem'};
  const c={background:'rgba(255,255,255,0.05)',border:'1px solid rgba(255,255,255,0.12)',borderRadius:'16px',padding:'2.5rem',width:'100%',maxWidth:'400px'};
  const i={width:'100%',padding:'10px 14px',background:'rgba(255,255,255,0.07)',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',color:'#fff',fontSize:'14px',outline:'none',marginBottom:'1rem'};

  return (
    <>
      <Head><title>Admin Login — SDY AI App</title></Head>
      <div style={s}><div style={c}>
        <div style={{ textAlign:'center',marginBottom:'1.5rem' }}>
          <div style={{ fontSize:'2rem',marginBottom:'4px' }}>⚙️</div>
          <div style={{ fontSize:'1.3rem',fontWeight:700,color:'#fff' }}>Admin Panel</div>
          <div style={{ fontSize:'12px',color:'#A78BFA' }}>SDY AI App — Administrator</div>
        </div>
        {err && <div style={{ background:'rgba(220,38,38,0.15)',border:'1px solid rgba(220,38,38,0.3)',color:'#FCA5A5',borderRadius:'8px',padding:'10px 14px',fontSize:'13px',marginBottom:'1rem' }}>{err}</div>}
        <form onSubmit={handle}>
          <label style={{ display:'block',fontSize:'12px',fontWeight:500,color:'#CBD5E1',marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px' }}>Admin email</label>
          <input style={i} type="email" placeholder="admin@sdy.ai" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <label style={{ display:'block',fontSize:'12px',fontWeight:500,color:'#CBD5E1',marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px' }}>Password</label>
          <input style={i} type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <button style={{ width:'100%',padding:'12px',background:'linear-gradient(135deg,#7C3AED,#4338CA)',color:'#fff',border:'none',borderRadius:'8px',fontSize:'15px',fontWeight:600,cursor:'pointer' }} type="submit" disabled={loading}>
            {loading?'Signing in...':'Sign in as Admin →'}
          </button>
        </form>
        <div style={{ textAlign:'center',marginTop:'1rem' }}>
          <Link href="/login" style={{ fontSize:'12px',color:'#64748B' }}>← Student login</Link>
        </div>
      </div></div>
    </>
  );
}
