import { useState, useEffect } from 'react';
import Head from 'next/head';
import { AdminLayout } from './index';
import { adminAPI } from '../../utils/api';

export default function AdminAnnouncements(){
  const [anns,setAnns]=useState([]);
  const [form,setForm]=useState({title:'',content:''});
  const [msg,setMsg]=useState('');

  useEffect(()=>{adminAPI.announcements().then(setAnns).catch(()=>setAnns([
    {id:1,title:'Welcome to SDY AI App!',content:'Welcome to your AI learning journey!',created_at:'2024-01-10'},
  ]));},[]);

  const post=async()=>{
    if(!form.title||!form.content)return setMsg('Both title and content are required.');
    try{
      const a=await adminAPI.addAnnouncement(form);
      setAnns([a,...anns]);
      setForm({title:'',content:''});
      setMsg('✅ Announcement posted!');
    }catch(e){setMsg(e.message);}
  };

  const del=async(id)=>{
    await adminAPI.deleteAnnouncement(id).catch(()=>{});
    setAnns(anns.filter(a=>a.id!==id));
  };

  const inp={width:'100%',padding:'10px 12px',border:'1px solid #E2E8F0',borderRadius:'8px',fontSize:'14px',color:'#0F172A',outline:'none',marginBottom:'1rem'};

  return(
    <>
      <Head><title>Announcements — SDY AI App Admin</title></Head>
      <AdminLayout title="Announcements" active="/admin/announcements">
        <div style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1.25rem',marginBottom:'1rem'}}>
          <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A',marginBottom:'1rem'}}>Post new announcement</div>
          {msg&&<div style={{padding:'10px 14px',borderRadius:'8px',fontSize:'13px',marginBottom:'1rem',background:msg.startsWith('✅')?'#ECFDF5':'#FEF2F2',color:msg.startsWith('✅')?'#059669':'#DC2626'}}>{msg}</div>}
          <input style={inp} placeholder="Announcement title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          <textarea style={{...inp,minHeight:'100px',resize:'vertical'}} placeholder="Write your announcement..." value={form.content} onChange={e=>setForm({...form,content:e.target.value})} />
          <button onClick={post} style={{background:'linear-gradient(135deg,#2563EB,#7C3AED)',color:'#fff',border:'none',borderRadius:'8px',padding:'10px 20px',fontSize:'14px',fontWeight:500,cursor:'pointer'}}>📢 Post announcement</button>
        </div>
        {anns.map(a=>(
          <div key={a.id} style={{padding:'1rem 1.25rem',background:'#fff',border:'1px solid #E2E8F0',borderLeft:'4px solid #7C3AED',borderRadius:'8px',marginBottom:'10px',display:'flex',alignItems:'start',justifyContent:'space-between',gap:'1rem'}}>
            <div style={{flex:1}}>
              <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A',marginBottom:'4px'}}>{a.title}</div>
              <div style={{fontSize:'13px',color:'#475569',lineHeight:'1.6',marginBottom:'6px'}}>{a.content}</div>
              <div style={{fontSize:'11px',color:'#94A3B8'}}>{new Date(a.created_at).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</div>
            </div>
            <button onClick={()=>del(a.id)} style={{background:'transparent',border:'1px solid #FECACA',borderRadius:'6px',padding:'5px 10px',fontSize:'12px',cursor:'pointer',color:'#DC2626',flexShrink:0}}>Delete</button>
          </div>
        ))}
      </AdminLayout>
    </>
  );
}
