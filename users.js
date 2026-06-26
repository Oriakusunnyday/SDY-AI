import { useState, useEffect } from 'react';
import Head from 'next/head';
import { AdminLayout } from './index';
import { adminAPI } from '../../utils/api';

const SAMPLE=[
  {id:1,first_name:'Amaka',last_name:'Okonkwo',email:'amaka@example.com',status:'active',payment_status:'paid',email_verified:true,created_at:'2024-01-10'},
  {id:2,first_name:'Chidi',last_name:'Eze',email:'chidi@example.com',status:'active',payment_status:'paid',email_verified:true,created_at:'2024-01-12'},
  {id:3,first_name:'Fatima',last_name:'Aliyu',email:'fatima@example.com',status:'inactive',payment_status:'unpaid',email_verified:false,created_at:'2024-01-15'},
  {id:4,first_name:'Emeka',last_name:'Nwosu',email:'emeka@example.com',status:'active',payment_status:'paid',email_verified:true,created_at:'2024-01-18'},
  {id:5,first_name:'Ngozi',last_name:'Adeyemi',email:'ngozi@example.com',status:'active',payment_status:'unpaid',email_verified:true,created_at:'2024-01-20'},
];

export default function AdminUsers(){
  const [users,setUsers]=useState([]);
  const [search,setSearch]=useState('');
  useEffect(()=>{adminAPI.users().then(setUsers).catch(()=>setUsers(SAMPLE));},[]);
  const filtered=users.filter(u=>`${u.first_name} ${u.last_name} ${u.email}`.toLowerCase().includes(search.toLowerCase()));

  const toggle=async(u)=>{
    const s=u.status==='active'?'inactive':'active';
    await adminAPI.updateUserStatus(u.id,s).catch(()=>{});
    setUsers(users.map(x=>x.id===u.id?{...x,status:s}:x));
  };
  const del=async(id)=>{
    if(!confirm('Delete this user? This cannot be undone.'))return;
    await adminAPI.deleteUser(id).catch(()=>{});
    setUsers(users.filter(u=>u.id!==id));
  };
  const confirmPay=async(id)=>{
    await adminAPI.confirmUserPayment(id).catch(()=>{});
    setUsers(users.map(u=>u.id===id?{...u,payment_status:'paid'}:u));
  };

  return(
    <>
      <Head><title>Users — SDY AI App Admin</title></Head>
      <AdminLayout title="User Management" active="/admin/users">
        <div style={{background:'#fff',border:'1px solid #E2E8F0',borderRadius:'12px',padding:'1.25rem'}}>
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'1rem'}}>
            <div style={{fontWeight:600,fontSize:'14px',color:'#0F172A'}}>All students ({filtered.length})</div>
            <div style={{display:'flex',alignItems:'center',gap:'8px',background:'#F8FAFC',border:'1px solid #E2E8F0',borderRadius:'8px',padding:'6px 10px'}}>
              🔍<input style={{border:'none',outline:'none',background:'transparent',fontSize:'13px',width:'180px'}} placeholder="Search students..." value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
          </div>
          <div style={{overflowX:'auto'}}>
            <table style={{width:'100%',borderCollapse:'collapse'}}>
              <thead>
                <tr>{['Name','Email','Status','Payment','Verified','Joined','Actions'].map(h=><th key={h} style={{textAlign:'left',padding:'8px 12px',fontSize:'12px',fontWeight:500,color:'#94A3B8',textTransform:'uppercase',letterSpacing:'0.5px',borderBottom:'1px solid #E2E8F0'}}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {filtered.map(u=>(
                  <tr key={u.id} style={{borderBottom:'1px solid #F1F5F9'}}>
                    <td style={{padding:'12px',fontSize:'13px',fontWeight:500,color:'#0F172A'}}>{u.first_name} {u.last_name}</td>
                    <td style={{padding:'12px',fontSize:'13px',color:'#475569'}}>{u.email}</td>
                    <td style={{padding:'12px'}}><span style={{background:u.status==='active'?'#ECFDF5':'#FEF2F2',color:u.status==='active'?'#065F46':'#991B1B',fontSize:'11px',padding:'3px 10px',borderRadius:'100px',fontWeight:500}}>{u.status}</span></td>
                    <td style={{padding:'12px'}}><span style={{background:u.payment_status==='paid'?'#EFF6FF':'#FFFBEB',color:u.payment_status==='paid'?'#1E40AF':'#92400E',fontSize:'11px',padding:'3px 10px',borderRadius:'100px',fontWeight:500}}>{u.payment_status}</span></td>
                    <td style={{padding:'12px',fontSize:'13px',color:u.email_verified?'#059669':'#DC2626'}}>{u.email_verified?'✓ Yes':'✗ No'}</td>
                    <td style={{padding:'12px',fontSize:'12px',color:'#94A3B8'}}>{new Date(u.created_at).toLocaleDateString()}</td>
                    <td style={{padding:'12px'}}>
                      <div style={{display:'flex',gap:'4px'}}>
                        <button onClick={()=>toggle(u)} style={{background:'transparent',border:'1px solid #E2E8F0',borderRadius:'6px',padding:'4px 8px',fontSize:'11px',cursor:'pointer',color:'#475569'}}>{u.status==='active'?'Deactivate':'Activate'}</button>
                        {u.payment_status!=='paid'&&<button onClick={()=>confirmPay(u.id)} style={{background:'transparent',border:'1px solid #BBDEFB',borderRadius:'6px',padding:'4px 8px',fontSize:'11px',cursor:'pointer',color:'#1565C0'}}>Mark paid</button>}
                        <button onClick={()=>del(u.id)} style={{background:'transparent',border:'1px solid #FECACA',borderRadius:'6px',padding:'4px 8px',fontSize:'11px',cursor:'pointer',color:'#DC2626'}}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
    </>
  );
}
