import{useState,useEffect}from"react"
import{api}from"../../api/client"
export default function RoomsManagement(){
    const[rooms,setRooms]=useState([])
    const[hostels,setHostels]=useState([])
    const[loading,setLoading]=useState(true)
    const[tab,setTab]=useState("all")
    const[selectedHostel,setSelectedHostel]=useState("")
    useEffect(()=>{
        api.get("/api/hostels").then(h=>{
            setHostels(h)
            const promises=h.map(hostel=>api.get(`/api/rooms/hostel/${hostel.id}`).then(r=>r.map(rm=>({...rm,hostel_name:hostel.name}))))
            Promise.all(promises).then(results=>{setRooms(results.flat());setLoading(false)})
        }).catch(()=>setLoading(false))
    },[])
    const filtered=rooms.filter(r=>{
        if(tab!=="all"&&r.status!==tab)return false
        if(selectedHostel&&r.hostel_id!==selectedHostel)return false
        return true
    })
    const tabs=[{key:"all",label:"All Rooms"},{key:"available",label:"Available"},{key:"full",label:"Occupied"},{key:"maintenance",label:"Maintenance"}]
    const statusChip=(s)=>({available:"chip-success",full:"chip-warning",maintenance:"chip-danger"}[s]||"chip-neutral")
    if(loading)return <p>Loading...</p>
    return(
        <div className="animate-in">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
                <h1 className="page-title">Rooms Management</h1>
                <div style={{display:"flex",gap:12}}>
                    <button className="btn btn-secondary">⚙ Filter</button>
                    <button className="btn btn-primary">+ Add Room</button>
                </div>
            </div>
            <div style={{display:"flex",gap:0,marginBottom:24,border:"1px solid var(--outline-variant)",borderRadius:"var(--radius)",overflow:"hidden",width:"fit-content"}}>
                {tabs.map(t=>(
                    <button key={t.key} onClick={()=>setTab(t.key)} style={{padding:"10px 20px",fontSize:13,fontWeight:tab===t.key?600:400,background:tab===t.key?"var(--on-surface)":"transparent",color:tab===t.key?"var(--surface)":"var(--on-surface-variant)",border:"none",cursor:"pointer"}}>{t.label}</button>
                ))}
                {hostels.length>1&&<select style={{padding:"10px 16px",fontSize:13,border:"none",borderLeft:"1px solid var(--outline-variant)",background:"transparent",cursor:"pointer"}} value={selectedHostel} onChange={e=>setSelectedHostel(e.target.value)}><option value="">All Properties</option>{hostels.map(h=><option key={h.id} value={h.id}>{h.name}</option>)}</select>}
            </div>
            {filtered.length===0?<div className="card" style={{textAlign:"center",padding:60}}><p>No rooms match your filters</p></div>:(
                <div className="grid grid-3">
                    {filtered.map(r=>(
                        <div key={r.id} className="card">
                            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                                <div><div style={{fontSize:11,fontWeight:600,textTransform:"uppercase",letterSpacing:"0.08em",color:"var(--on-surface-variant)"}}>{r.hostel_name}</div><h3 style={{fontSize:20,fontWeight:700}}>Room {r.room_number}</h3></div>
                                <span className={`chip ${statusChip(r.status)}`} style={{textTransform:"capitalize"}}>{r.status}</span>
                            </div>
                            {r.status==="maintenance"?(
                                <div style={{padding:20,background:"var(--surface-container)",borderRadius:"var(--radius)",textAlign:"center",marginBottom:12}}><span style={{fontSize:24}}>🚫</span><p style={{fontSize:13,marginTop:8}}>Under maintenance</p></div>
                            ):(
                                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                                    <div style={{padding:12,background:"var(--surface-container)",borderRadius:"var(--radius)"}}><div style={{fontSize:11,color:"var(--on-surface-variant)"}}>👥 Occupancy</div><div style={{fontSize:18,fontWeight:700,marginTop:4}}>{r.occupancy} / {r.capacity}</div><div style={{fontSize:12,color:"var(--on-surface-variant)"}}>Beds</div></div>
                                    <div style={{padding:12,background:"var(--surface-container)",borderRadius:"var(--radius)"}}><div style={{fontSize:11,color:"var(--on-surface-variant)"}}>💲 Base Price</div><div style={{fontSize:18,fontWeight:700,marginTop:4}}>${Number(r.price_per_month).toFixed(0)}</div><div style={{fontSize:12,color:"var(--on-surface-variant)"}}>/month</div></div>
                                </div>
                            )}
                            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                                <span style={{fontSize:13,color:"var(--on-surface-variant)"}}>{r.is_ac?"AC":"Non-AC"}</span>
                                <button style={{fontSize:14,color:"var(--primary)",background:"none",border:"none",cursor:"pointer",fontWeight:500}}>Manage →</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
