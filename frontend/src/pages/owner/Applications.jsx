import{useState,useEffect}from"react"
import{api}from"../../api/client"
export default function Applications(){
    const[bookings,setBookings]=useState([])
    const[loading,setLoading]=useState(true)
    const[selected,setSelected]=useState([])
    useEffect(()=>{api.get("/api/bookings").then(setBookings).catch(console.error).finally(()=>setLoading(false))},[])
    const toggle=(id)=>setSelected(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id])
    const toggleAll=()=>setSelected(selected.length===bookings.length?[]:bookings.map(b=>b.id))
    const approve=async(ids)=>{
        let i=0;while(i<ids.length){try{await api.patch(`/api/bookings/${ids[i]}/confirm`);setBookings(b=>b.map(x=>x.id===ids[i]?{...x,booking_status:"confirmed"}:x))}catch(e){};i++}
        setSelected([])
    }
    const reject=async(ids)=>{
        let i=0;while(i<ids.length){try{await api.patch(`/api/bookings/${ids[i]}/cancel`);setBookings(b=>b.map(x=>x.id===ids[i]?{...x,booking_status:"cancelled"}:x))}catch(e){};i++}
        setSelected([])
    }
    const statusChip=(s)=>({pending:"chip-warning",confirmed:"chip-success",cancelled:"chip-danger",completed:"chip-neutral"}[s]||"chip-neutral")
    if(loading)return <p>Loading...</p>
    return(
        <div className="animate-in">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:32}}>
                <div><h1 className="page-title">Applications & Bookings</h1><p className="page-subtitle">Review and manage incoming tenant applications.</p></div>
                <div style={{display:"flex",gap:12}}><input className="input" placeholder="🔍 Search applicants..." style={{width:240}}/><button className="btn btn-secondary">⚙ Filter</button></div>
            </div>
            {selected.length>0&&(
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 20px",background:"var(--surface-container)",borderRadius:"var(--radius)",marginBottom:16}}>
                    <span style={{fontSize:13,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.05em"}}>{selected.length} applications selected</span>
                    <div style={{display:"flex",gap:16}}><button style={{color:"var(--danger)",background:"none",border:"none",fontSize:14,fontWeight:500,cursor:"pointer"}} onClick={()=>reject(selected)}>Reject Selected</button><button style={{color:"var(--primary)",background:"none",border:"none",fontSize:14,fontWeight:500,cursor:"pointer"}} onClick={()=>approve(selected)}>Approve Selected</button></div>
                </div>
            )}
            <div className="card" style={{padding:0,overflow:"hidden"}}>
                <table>
                    <thead><tr>
                        <th style={{width:40}}><input type="checkbox" checked={selected.length===bookings.length&&bookings.length>0} onChange={toggleAll} style={{accentColor:"var(--primary)"}}/></th>
                        <th>Tenant</th><th>Booking ID</th><th>Room</th><th>Date Applied</th><th>Status</th><th>Actions</th>
                    </tr></thead>
                    <tbody>
                        {bookings.map(b=>(
                            <tr key={b.id}>
                                <td><input type="checkbox" checked={selected.includes(b.id)} onChange={()=>toggle(b.id)} style={{accentColor:"var(--primary)"}}/></td>
                                <td style={{display:"flex",alignItems:"center",gap:8}}><div style={{width:32,height:32,borderRadius:"var(--radius-full)",background:"var(--surface-container)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:600}}>{b.tenant_id?.toString().slice(0,2).toUpperCase()}</div>{b.tenant_id?.toString().slice(0,8)}</td>
                                <td>#{b.id.slice(0,8)}</td>
                                <td>{b.room_id?.toString().slice(0,8)}</td>
                                <td>{b.created_at?.split("T")[0]}</td>
                                <td><span className={`chip ${statusChip(b.booking_status)}`} style={{textTransform:"capitalize"}}>{b.booking_status}</span></td>
                                <td><button style={{background:"none",border:"none",fontSize:18,cursor:"pointer",color:"var(--on-surface-variant)"}}>⋮</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {bookings.length>0&&<div style={{padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid var(--outline-variant)"}}><span style={{fontSize:13,color:"var(--on-surface-variant)"}}>Showing {bookings.length} applications</span><div className="pagination"><button>Previous</button><button className="active">1</button><button>Next</button></div></div>}
            </div>
        </div>
    )
}
