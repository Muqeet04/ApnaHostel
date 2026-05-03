import{useState}from"react"
const tickets=[
    {id:"#TK-4092",room:"Dorm A - 104",issue:"Major water leak from ceiling",detail:"Reported 2 hrs ago",priority:"HIGH",status:"OPEN"},
    {id:"#TK-4088",room:"Kitchen (Main)",issue:"Stove burner #3 not igniting",detail:"Assigned to: Maintenance Team",priority:"MED",status:"IN-PROGRESS"},
    {id:"#TK-4085",room:"Private - 201",issue:"Window blind mechanism jammed",detail:"Reported yesterday",priority:"LOW",status:"OPEN"},
    {id:"#TK-4082",room:"Lobby Bathrooms",issue:"Toilet overflowing continuously",detail:"Assigned to: External Plumber",priority:"HIGH",status:"IN-PROGRESS"},
    {id:"#TK-4079",room:"Dorm B - 110",issue:"Replace squeaky bed hinge",detail:"Resolved today at 09:30 AM",priority:"LOW",status:"RESOLVED"}
]
export default function Maintenance(){
    const[search,setSearch]=useState("")
    const priorityColor=(p)=>({HIGH:"chip-danger",MED:"chip-warning",LOW:"chip-neutral"}[p])
    const statusColor=(s)=>({OPEN:"chip-warning","IN-PROGRESS":"chip-success",RESOLVED:"chip-neutral"}[s])
    const filtered=tickets.filter(t=>t.id.toLowerCase().includes(search.toLowerCase())||t.room.toLowerCase().includes(search.toLowerCase()))
    return(
        <div className="animate-in">
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32}}>
                <div><h1 className="page-title">Maintenance Management</h1><p className="page-subtitle">Track, assign, and resolve property maintenance requests.</p></div>
                <div style={{display:"flex",gap:12}}><button className="btn btn-secondary">⚙ Filter</button><button className="btn btn-primary">+ New Ticket</button></div>
            </div>
            <div className="grid grid-3" style={{marginBottom:32}}>
                <div className="stat-card"><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">High Priority Open</span><span style={{color:"var(--danger)"}}>⚠</span></div><div className="stat-value" style={{color:"var(--danger)"}}>12</div><div style={{fontSize:13,color:"var(--on-surface-variant)"}}>tickets requires attention</div></div>
                <div className="stat-card" style={{borderLeft:"3px solid var(--primary)"}}><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Currently In-Progress</span><span>🔧</span></div><div className="stat-value">34</div><div style={{fontSize:13,color:"var(--primary)"}}>↑ 12% vs last week</div></div>
                <div className="stat-card"><div style={{display:"flex",justifyContent:"space-between"}}><span className="stat-label">Resolved (7 Days)</span><span style={{color:"var(--primary)"}}>✓</span></div><div className="stat-value">128</div><div style={{fontSize:13,color:"var(--on-surface-variant)"}}>tickets closed</div></div>
            </div>
            <div className="card" style={{padding:0,overflow:"hidden"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:20,borderBottom:"1px solid var(--outline-variant)"}}>
                    <h2 className="section-title">Active Tickets</h2>
                    <input className="input" placeholder="🔍 Search ID or Room..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:240}}/>
                </div>
                <table>
                    <thead><tr><th>Ticket ID</th><th>Room / Area</th><th>Issue Description</th><th>Priority</th><th>Status</th><th>Action</th></tr></thead>
                    <tbody>
                        {filtered.map(t=>(
                            <tr key={t.id} style={{opacity:t.status==="RESOLVED"?0.5:1}}>
                                <td style={{color:"var(--primary)",fontWeight:500}}>{t.id}</td>
                                <td>{t.room}</td>
                                <td><div style={{fontWeight:500}}>{t.issue}</div><div style={{fontSize:12,color:"var(--on-surface-variant)"}}>{t.detail}</div></td>
                                <td><span className={`chip ${priorityColor(t.priority)}`}>{t.priority}</span></td>
                                <td><span className={`chip ${statusColor(t.status)}`}>{t.status}</span></td>
                                <td><button style={{background:"none",border:"none",fontSize:18,cursor:"pointer"}}>⋮</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div style={{padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",borderTop:"1px solid var(--outline-variant)"}}><span style={{fontSize:13,color:"var(--on-surface-variant)"}}>Showing 1-5 of 124 tickets</span><div className="pagination"><button>‹</button><button className="active">1</button><button>2</button><button>3</button><button>›</button></div></div>
            </div>
        </div>
    )
}
