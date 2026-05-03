import{useState,useEffect}from"react"
import{api}from"../../api/client"
export default function Dashboard(){
    const[analytics,setAnalytics]=useState(null)
    const[loading,setLoading]=useState(true)
    useEffect(()=>{api.get("/api/analytics/revenue").then(setAnalytics).catch(console.error).finally(()=>setLoading(false))},[])
    if(loading)return <p>Loading...</p>
    const data=analytics||{total_revenue:0,overall_occupancy:0,total_rooms:0,hostel_breakdown:[]}
    const months=["May","Jun","Jul","Aug","Sep","Oct"]
    return(
        <div className="animate-in">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
                <div><h1 className="page-title">Overview</h1><p className="page-subtitle">Welcome back. Here is the current status of your properties.</p></div>
                <div className="chip chip-neutral">{new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</div>
            </div>
            <div className="grid grid-3" style={{marginBottom:32}}>
                <div className="stat-card">
                    <div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Total Rooms</span><span style={{fontSize:20}}>🏢</span></div>
                    <div className="stat-value">{data.total_rooms}</div>
                    <div className="stat-change">↗ +4 this month</div>
                </div>
                <div className="stat-card" style={{borderLeft:"3px solid var(--primary)"}}>
                    <div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Occupied vs Vacant</span><span style={{fontSize:20}}>🏠</span></div>
                    <div className="stat-value">{data.overall_occupancy}%</div>
                    <div style={{marginTop:8}}>
                        <div style={{height:6,background:"var(--surface-container)",borderRadius:3}}><div style={{height:"100%",width:`${data.overall_occupancy}%`,background:"var(--primary)",borderRadius:3,transition:"width 0.5s"}}/></div>
                        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginTop:4,color:"var(--on-surface-variant)"}}><span style={{color:"var(--primary)"}}>Occupied</span><span>Vacant</span></div>
                    </div>
                </div>
                <div className="stat-card">
                    <div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Monthly Revenue</span><span style={{fontSize:20}}>💰</span></div>
                    <div className="stat-value">${(data.total_revenue/1000).toFixed(1)}k</div>
                    <div className="stat-change">↗ 12% YoY</div>
                </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:24}}>
                <div className="card">
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:24}}><h2 className="section-title">Revenue Trend</h2><span style={{cursor:"pointer"}}>⋯</span></div>
                    <div style={{height:200,display:"flex",alignItems:"flex-end",gap:8,padding:"0 16px"}}>
                        {months.map((m,i)=>{
                            const h=40+Math.random()*120
                            return <div key={i} style={{flex:1,textAlign:"center"}}>
                                <div style={{height:h,background:i===3?"var(--primary)":"var(--surface-container)",borderRadius:"var(--radius)",transition:"height 0.5s",position:"relative"}}>
                                    {i===3&&<span style={{position:"absolute",top:-24,left:"50%",transform:"translateX(-50%)",fontSize:12,fontWeight:600,background:"var(--on-surface)",color:"var(--surface)",padding:"2px 8px",borderRadius:"var(--radius)"}}>${(data.total_revenue/1000).toFixed(0)}k</span>}
                                </div>
                                <span style={{fontSize:12,color:i===3?"var(--on-surface)":"var(--on-surface-variant)",marginTop:8,display:"block",fontWeight:i===3?600:400}}>{m}</span>
                            </div>
                        })}
                    </div>
                </div>
                <div className="card">
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
                        <h2 className="section-title">Your Listings</h2>
                        <button className="btn btn-primary btn-sm">+ Add Room</button>
                    </div>
                    {data.hostel_breakdown.length>0?data.hostel_breakdown.map((h,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"12px 0",borderBottom:i<data.hostel_breakdown.length-1?"1px solid var(--outline-variant)":"none"}}>
                            <div style={{width:56,height:56,borderRadius:"var(--radius)",background:"var(--surface-container)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>🏠</div>
                            <div style={{flex:1}}>
                                <div style={{fontSize:14,fontWeight:500}}>{h.hostel_name}</div>
                                <div style={{fontSize:12,color:"var(--on-surface-variant)"}}>👥 {h.total_rooms} Rooms</div>
                            </div>
                            <div style={{textAlign:"right"}}>
                                <span className="chip chip-success" style={{fontSize:10}}>Active</span>
                                <div style={{fontSize:14,fontWeight:600,marginTop:4}}>${h.revenue}</div>
                            </div>
                        </div>
                    )):<p style={{color:"var(--on-surface-variant)",fontSize:14,textAlign:"center",padding:20}}>No properties yet</p>}
                    <button style={{width:"100%",textAlign:"center",padding:"12px 0",color:"var(--primary)",fontSize:14,fontWeight:500,background:"none",border:"none",marginTop:12,cursor:"pointer"}}>View All Listings</button>
                </div>
            </div>
        </div>
    )
}
