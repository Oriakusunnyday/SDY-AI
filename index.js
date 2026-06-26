import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import { adminAPI } from '../../utils/api';

const NAVS=[{href:'/admin',icon:'📊',label:'Overview'},{href:'/admin/users',icon:'👥',label:'Users'},{href:'/admin/videos',icon:'🎬',label:'Videos'},{href:'/admin/materials',icon:'📄',label:'Materials'},{href:'/admin/courses',icon:'📚',label:'Courses'},{href:'/admin/announcements',icon:'📢',label:'Announcements'}];

export function AdminLayout({children,title='Admin',active='/admin'}){
  const router=useRouter();
  const logout=()=>{localStorage.clear();router.push('/admin/login');};
  useEffect(()=>{if(!localStorage.getItem('sdy_token'))router.replace('/admin/login');},[]);
  return(
    <div style={{display:'flex',minHeight:'100vh'}}>
      <nav style={{width:'220px',background:'#1E1B4B',display:'flex',flexDirection:'column',flexShrink:0,position:'sticky',top:0,height:'100vh'}}>
        <div style={{padding:'1.25rem 1rem',borderBottom:'1px solid rgba(255,255,255,0.08)'}}>
          <div style={{fontSize:'1rem',fontWeight:700,color:'#fff'}}>⚙️ SDY Admin</div>
          <div style={{fontSize:'10px',color:'#A78BFA'}}>Administrator Panel</div>
        </div>
        <div style={{flex:1,padding:'0.5rem 0',overflowY:'auto'}}>
          {NAVS.map(n=>(
            <Link key={n.href} href={n.href} style={{display:'flex',alignItems:'center',gap:'10px',padding:'10px 1rem',color:active===n.href?'#C4B5FD':'#94A3B8',fontSize:'13px',fontWeight:500,textDecoration:'none',background:active===n.href?'rgba(167,139,250,0.15)':'transparent',borderLeft:active===n.href?'3px solid #A78BFA':'3px solid transparent'}}>
              <span>{n.icon}</span>{n.label}
            </Link>
          ))}
          <button onClick={logout} style={{display:'flex',width:'100%',alignItems:'center',gap:'10px',padding:'10px 1rem',color:'#94A3B8',fontSize:'13px',background:'transparent',border:'none',borderLeft:'3px solid transparent',cursor:'pointer',textAlign:'left'}}>
            🚪 Logout
          </button>
        </div>
      </nav>
      <div style={{flex:1,background:'#F1F5F9',overflow:'auto'}}>
        <div style={{background:'#1E1B4B',borderBottom:'1px solid rgba(255,255,255,0.08)',padding:'0.75rem 1.5rem',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div style={{fontSize:'1rem',fontWeight:600,color:'#fff'}}>{title}</div>
          <button onClick={logout} style={{background:'transparent',border:'1px solid rgba(255,255,255,0.15)',borderRadius:'8px',padding:'6px 12px',fontSize:'12px',cursor:'pointer',color:'#94A3B8'}}>Logout</button>
        </div>
        <div style={{padding:'1.5rem'}}>{children}</div>
      </div>
    </div>
  );
}

export default function AdminDashboard(){
  const [stats,setStats]=useState({totalUsers:0,paidUsers:0,totalVideos:0,totalMaterials:0});
  useEffect(()=>{adminAPI.stats().then(setStats).catch(()=>setStats({totalUsers:5,paidUsers:3,totalVideos:6,totalMaterials:5}));},[]);
  const cards=[
    {icon:'👥',label:'Total students',val:stats.totalUsers,bg:'#EFF6FF',ic:'#2563EB'},
    {icon:'💳',label:'Paid students',val:stats.paidUsers,bg:'#ECFDF5',ic:'#059669'},
    {icon:'🎬',label:'Videos uploaded',val:stats.totalVideos,bg:'#EDE9FE',ic:'#7C3AED'},
    {icon:'📄',label:'Materials uploaded',val:stats.totalMaterials,bg:'#FFFBEB',ic:'#D97706'},
  ];
  return(
    <>
      <Head><title>Admin — SDY AI App</title></Head>
      <AdminLayout title="Admin Overview" active="/admin">
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(150px,1fr))',gap:'1rem',marginBottom:'1.5rem'}}>
          {cards.map(c=>(
            <div key={c.label} style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1rem 1.25rem'}}>
              <div style={{width:'36px',height:'36px',borderRadius:'8px',background:c.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'18px',marginBottom:'10px'}}>{c.icon}</div>
              <div style={{fontSize:'1.5rem',fontWeight:700,color:'#0F172A'}}>{c.val}</div>
              <div style={{fontSize:'12px',color:'#94A3B8',marginTop:'2px'}}>{c.label}</div>
            </div>
          ))}
        </div>
        <div style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1.25rem'}}>
          <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A',marginBottom:'1rem'}}>Quick actions</div>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'10px'}}>
            {[{href:'/admin/users',label:'Manage students',icon:'👥'},{href:'/admin/videos',label:'Upload video',icon:'🎬'},{href:'/admin/materials',label:'Upload material',icon:'📄'},{href:'/admin/announcements',label:'Post announcement',icon:'📢'}].map(a=>(
              <Link key={a.href} href={a.href} style={{display:'flex',alignItems:'center',gap:'10px',padding:'12px 14px',border:'1px solid #E2E8F0',borderRadius:'8px',textDecoration:'none',color:'#0F172A',fontSize:'13px',fontWeight:500}}>
                <span style={{fontSize:'18px'}}>{a.icon}</span>{a.label}
              </Link>
            ))}
          </div>
        </div>
      </AdminLayout>
    </>
  );
}
