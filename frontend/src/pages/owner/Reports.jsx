import{useState,useEffect}from"react"
import{api}from"../../api/client"
export default function Reports(){
    const[analytics,setAnalytics]=useState(null)
    const[loading,setLoading]=useState(true)
    useEffect(()=>{api.get("/api/analytics/revenue").then(setAnalytics).catch(console.error).finally(()=>setLoading(false))},[])
    const data=analytics||{total_revenue:0,overall_occupancy:0,total_rooms:0,hostel_breakdown:[]}
    const expenses=Math.round(data.total_revenue*0.26)
    const profit=data.total_revenue-expenses
    if(loading)return <p>Loading...</p>
    return(
        <div className="animate-in">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
                <div><h1 className="page-title">Financial & Occupancy Reports</h1><p className="page-subtitle">Detailed metrics for all managed properties.</p></div>
                <div style={{display:"flex",gap:12}}><button className="btn btn-secondary">📅 This Month</button><button className="btn btn-primary">⬇ Export PDF</button></div>
            </div>
            <div className="grid grid-4" style={{marginBottom:32}}>
                <div className="stat-card" style={{borderLeft:"3px solid var(--primary)"}}><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Total Revenue</span><span>💰</span></div><div className="stat-value">${data.total_revenue.toLocaleString()}</div><div className="stat-change">↗ +12.5% from last month</div></div>
                <div className="stat-card" style={{borderLeft:"3px solid var(--primary)"}}><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Avg. Occupancy</span><span>🏠</span></div><div className="stat-value">{data.overall_occupancy}%</div><div className="stat-change">↗ +4.2% from last month</div></div>
                <div className="stat-card"><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Total Expenses</span><span>📊</span></div><div className="stat-value">${expenses.toLocaleString()}</div><div style={{fontSize:13,color:"var(--danger)"}}>↘ -2.1% from last month</div></div>
                <div className="stat-card" style={{borderLeft:"3px solid var(--primary)"}}><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Net Profit</span><span>🏦</span></div><div className="stat-value">${profit.toLocaleString()}</div><div className="stat-change">↗ +18.4% from last month</div></div>
            </div>
            <div className="card" style={{padding:0,overflow:"hidden"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:20,borderBottom:"1px solid var(--outline-variant)"}}>
                    <h2 className="section-title">Property Performance Breakdown</h2>
                    <button style={{color:"var(--primary)",background:"none",border:"none",fontSize:14,fontWeight:500,cursor:"pointer"}}>View All</button>
                </div>
                <table>
                    <thead><tr><th>Property Name</th><th>Revenue</th><th>Expenses</th><th>Occupancy</th><th>Status</th></tr></thead>
                    <tbody>
                        {data.hostel_breakdown.length>0?data.hostel_breakdown.map((h,i)=>{
                            const hExpense=Math.round(h.revenue*0.26)
                            return(
                                <tr key={i}>
                                    <td style={{fontWeight:500}}>{h.hostel_name}</td>
                                    <td>${h.revenue.toLocaleString()}</td>
                                    <td>${hExpense.toLocaleString()}</td>
                                    <td><div style={{display:"flex",alignItems:"center",gap:8}}><span>{h.occupancy}%</span><div style={{width:80,height:6,background:"var(--surface-container)",borderRadius:3}}><div style={{height:"100%",width:`${h.occupancy}%`,background:h.occupancy>=80?"var(--primary)":"var(--danger)",borderRadius:3}}/></div></div></td>
                                    <td><span className={`chip ${h.occupancy>=80?"chip-success":"chip-warning"}`}>{h.occupancy>=80?"Optimal":"Needs Attention"}</span></td>
                                </tr>
                            )
                        }):<tr><td colSpan={5} style={{textAlign:"center",padding:40,color:"var(--on-surface-variant)"}}>No property data available</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
