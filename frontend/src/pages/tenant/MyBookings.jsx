import{useState,useEffect}from"react"
import{api}from"../../api/client"
export default function MyBookings(){
    const[bookings,setBookings]=useState([])
    const[loading,setLoading]=useState(true)
    useEffect(()=>{api.get("/api/bookings").then(setBookings).catch(console.error).finally(()=>setLoading(false))},[])
    const cancelBooking=async(id)=>{
        try{await api.patch(`/api/bookings/${id}/cancel`);setBookings(b=>b.map(x=>x.id===id?{...x,booking_status:"cancelled"}:x))}catch(err){alert(err.message)}
    }
    const statusColor=(s)=>({confirmed:"chip-success",pending:"chip-warning",cancelled:"chip-danger",completed:"chip-neutral"}[s]||"chip-neutral")
    if(loading)return <p>Loading...</p>
    const current=bookings.find(b=>b.booking_status==="confirmed")
    const past=bookings.filter(b=>b.id!==current?.id)
    return(
        <div className="animate-in">
            <h1 className="page-title" style={{marginBottom:8}}>My Bookings</h1>
            <p className="page-subtitle" style={{marginBottom:32}}>Manage your current stays and review past trips.</p>
            {current&&(
                <div className="card" style={{marginBottom:32,padding:0,overflow:"hidden"}}>
                    <div style={{padding:24}}>
                        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
                            <div style={{display:"flex",gap:8,alignItems:"center"}}>
                                <span className="chip chip-success">● Confirmed</span>
                                <span className="chip chip-neutral">Current Stay</span>
                            </div>
                            <div style={{textAlign:"right"}}><span style={{fontSize:24,fontWeight:700}}>${Number(current.monthly_rent).toFixed(0)}</span><span style={{color:"var(--on-surface-variant)",fontSize:14}}>/month</span></div>
                        </div>
                        <h2 style={{fontSize:22,fontWeight:700,marginBottom:4}}>Booking #{current.id.slice(0,8)}</h2>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:16,padding:16,background:"var(--surface-container)",borderRadius:"var(--radius)"}}>
                            <div><div style={{fontSize:12,color:"var(--on-surface-variant)",textTransform:"uppercase",letterSpacing:"0.05em"}}>Check-in</div><div style={{fontSize:16,fontWeight:500,marginTop:4}}>{current.check_in_date}</div></div>
                            <div><div style={{fontSize:12,color:"var(--on-surface-variant)",textTransform:"uppercase",letterSpacing:"0.05em"}}>Check-out</div><div style={{fontSize:16,fontWeight:500,marginTop:4}}>{current.check_out_date||"Open-ended"}</div></div>
                        </div>
                        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginTop:20}}>
                            <button className="btn btn-primary" style={{justifyContent:"center"}}>View Details</button>
                            <button className="btn btn-secondary" style={{justifyContent:"center"}} onClick={()=>cancelBooking(current.id)}>Cancel Booking</button>
                        </div>
                    </div>
                </div>
            )}
            {past.length>0&&(
                <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:20}}>
                    {past.map(b=>(
                        <div key={b.id} className="card">
                            <span className={`chip ${statusColor(b.booking_status)}`} style={{textTransform:"capitalize",marginBottom:12,display:"inline-block"}}>{b.booking_status}</span>
                            <h3 style={{fontSize:18,fontWeight:700,marginBottom:8}}>Booking #{b.id.slice(0,8)}</h3>
                            <div style={{display:"flex",justifyContent:"space-between",fontSize:14,color:"var(--on-surface-variant)",marginBottom:4}}><span>Dates</span><span>{b.check_in_date}{b.check_out_date?` - ${b.check_out_date}`:""}</span></div>
                            <div style={{display:"flex",justifyContent:"space-between",fontSize:14,color:"var(--on-surface-variant)",marginBottom:16}}><span>Total</span><span style={{fontWeight:600,color:"var(--on-surface)"}}>${Number(b.monthly_rent).toFixed(2)}</span></div>
                            {b.booking_status==="cancelled"?null:<button className="btn btn-secondary btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={()=>cancelBooking(b.id)}>Cancel</button>}
                        </div>
                    ))}
                </div>
            )}
            {bookings.length===0&&<div className="card" style={{textAlign:"center",padding:60}}><p style={{fontSize:18}}>No bookings yet</p><p style={{color:"var(--on-surface-variant)",marginTop:8}}>Search for rooms to make your first booking</p></div>}
        </div>
    )
}
