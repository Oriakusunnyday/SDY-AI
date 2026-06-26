import { useState, useEffect } from 'react';
import Head from 'next/head';
import { AdminLayout } from './index';
import { adminAPI } from '../../utils/api';

export default function AdminVideos(){
  const [videos,setVideos]=useState([]);
  const [days,setDays]=useState([]);
  const [form,setForm]=useState({dayId:'',title:'',videoUrl:'',videoType:'youtube',duration:''});
  const [msg,setMsg]=useState('');

  useEffect(()=>{
    adminAPI.videos().then(setVideos).catch(()=>setVideos([
      {id:1,title:'Intro to AI',batch_name:'Batch 1',day_title:'Day 1',duration:'1:24:30',video_type:'youtube'},
      {id:2,title:'Python for AI',batch_name:'Batch 1',day_title:'Day 2',duration:'58:12',video_type:'youtube'},
    ]));
    adminAPI.days().then(setDays).catch(()=>setDays([
      {id:1,batch_name:'Batch 1',day_number:1,title:'Day 1 — Intro'},{id:2,batch_name:'Batch 1',day_number:2,title:'Day 2 — Python'},
    ]));
  },[]);

  const add=async()=>{
    if(!form.title||!form.videoUrl)return setMsg('Title and video URL are required.');
    try{
      const v=await adminAPI.addVideo(form);
      setVideos([v,...videos]);
      setForm({dayId:'',title:'',videoUrl:'',videoType:'youtube',duration:''});
      setMsg('✅ Video added!');
    }catch(e){setMsg(e.message);}
  };

  const del=async(id)=>{
    await adminAPI.deleteVideo(id).catch(()=>{});
    setVideos(videos.filter(v=>v.id!==id));
  };

  const inp={width:'100%',padding:'10px 12px',border:'1px solid #E2E8F0',borderRadius:'8px',fontSize:'14px',color:'#0F172A',outline:'none',marginBottom:'1rem'};

  return(
    <>
      <Head><title>Videos — SDY AI App Admin</title></Head>
      <AdminLayout title="Video Management" active="/admin/videos">
        <div style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1.25rem',marginBottom:'1rem'}}>
          <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A',marginBottom:'1rem'}}>Add video</div>
          {msg&&<div style={{padding:'10px',borderRadius:'8px',fontSize:'13px',marginBottom:'1rem',background:msg.startsWith('✅')?'#ECFDF5':'#FEF2F2',color:msg.startsWith('✅')?'#059669':'#DC2626'}}>{msg}</div>}
          <input style={inp} placeholder="Video title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          <input style={inp} placeholder="YouTube URL, Vimeo URL, or direct MP4 link" value={form.videoUrl} onChange={e=>setForm({...form,videoUrl:e.target.value})} />
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:'12px',marginBottom:'1rem'}}>
            <select style={{...inp,marginBottom:0}} value={form.videoType} onChange={e=>setForm({...form,videoType:e.target.value})}>
              <option value="youtube">YouTube</option>
              <option value="vimeo">Vimeo</option>
              <option value="mp4">MP4 (direct)</option>
            </select>
            <select style={{...inp,marginBottom:0}} value={form.dayId} onChange={e=>setForm({...form,dayId:e.target.value})}>
              <option value="">Select day</option>
              {days.map(d=><option key={d.id} value={d.id}>{d.batch_name} — Day {d.day_number}</option>)}
            </select>
            <input style={{...inp,marginBottom:0}} placeholder="Duration (e.g. 1:24:30)" value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} />
          </div>
          <button onClick={add} style={{background:'linear-gradient(135deg,#2563EB,#7C3AED)',color:'#fff',border:'none',borderRadius:'8px',padding:'10px 20px',fontSize:'14px',fontWeight:500,cursor:'pointer'}}>🎬 Add video</button>
        </div>
        <div style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1.25rem'}}>
          <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A',marginBottom:'1rem'}}>All videos ({videos.length})</div>
          <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}>
            <thead><tr>{['Title','Batch','Day','Duration','Type','Actions'].map(h=><th key={h} style={{textAlign:'left',padding:'8px 12px',fontSize:'12px',fontWeight:500,color:'#94A3B8',textTransform:'uppercase',borderBottom:'1px solid #E2E8F0'}}>{h}</th>)}</tr></thead>
            <tbody>{videos.map(v=>(
              <tr key={v.id} style={{borderBottom:'1px solid #F1F5F9'}}>
                <td style={{padding:'12px',fontSize:'13px',fontWeight:500,color:'#0F172A',maxWidth:'200px'}}>{v.title}</td>
                <td style={{padding:'12px',fontSize:'12px',color:'#475569'}}>{v.batch_name}</td>
                <td style={{padding:'12px',fontSize:'12px',color:'#475569'}}>{v.day_title}</td>
                <td style={{padding:'12px',fontSize:'12px',color:'#94A3B8',fontFamily:'monospace'}}>{v.duration}</td>
                <td style={{padding:'12px'}}><span style={{background:'#EDE9FE',color:'#7C3AED',fontSize:'11px',padding:'3px 8px',borderRadius:'100px'}}>{v.video_type}</span></td>
                <td style={{padding:'12px'}}><button onClick={()=>del(v.id)} style={{background:'transparent',border:'1px solid #FECACA',borderRadius:'6px',padding:'4px 10px',fontSize:'11px',cursor:'pointer',color:'#DC2626'}}>Delete</button></td>
              </tr>
            ))}</tbody>
          </table></div>
        </div>
      </AdminLayout>
    </>
  );
}
