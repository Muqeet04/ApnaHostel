import{useState}from"react"
import{useNavigate}from"react-router-dom"
const cities=[
    {name:"Lahore",count:142,color:"linear-gradient(135deg,#006565,#008080)"},
    {name:"Islamabad",count:89,color:"linear-gradient(135deg,#1a365d,#2d3748)"},
    {name:"Karachi",count:64,color:"linear-gradient(135deg,#744210,#8b4823)"},
    {name:"Rawalpindi",count:112,color:"linear-gradient(135deg,#22543d,#276749)"}
]
export default function SearchLanding(){
    const[query,setQuery]=useState("")
    const[date,setDate]=useState("")
    const navigate=useNavigate()
    const handleSearch=(e)=>{
        e.preventDefault()
        navigate(`/search/results?city=${encodeURIComponent(query)}&date=${date}`)
    }
    const searchCity=(city)=>navigate(`/search/results?city=${encodeURIComponent(city)}`)
    return(
        <div className="animate-in">
            <div style={{background:"linear-gradient(135deg,var(--surface-container) 0%,var(--surface-container-high) 100%)",borderRadius:"var(--radius-lg)",padding:"60px 40px",textAlign:"center",marginBottom:48}}>
                <h1 style={{fontSize:36,fontWeight:700,letterSpacing:"-0.02em"}}>Find Your Next Home</h1>
                <p style={{color:"var(--on-surface-variant)",fontSize:16,marginTop:12,maxWidth:500,margin:"12px auto 0"}}>Discover comfortable, reliable, and verified hostels near your university or workplace.</p>
                <form onSubmit={handleSearch} style={{display:"flex",gap:0,maxWidth:640,margin:"32px auto 0",background:"var(--surface-container-low)",borderRadius:"var(--radius-lg)",border:"1px solid var(--outline-variant)",overflow:"hidden"}}>
                    <div style={{flex:1,display:"flex",alignItems:"center",padding:"0 16px",gap:8,borderRight:"1px solid var(--outline-variant)"}}>
                        <span style={{color:"var(--outline)"}}>📍</span>
                        <input style={{border:"none",background:"transparent",flex:1,padding:"14px 0",fontSize:14,color:"var(--on-surface)",outline:"none"}} value={query} onChange={e=>setQuery(e.target.value)} placeholder="City, University, or Workplace"/>
                    </div>
                    <div style={{display:"flex",alignItems:"center",padding:"0 16px",gap:8,borderRight:"1px solid var(--outline-variant)"}}>
                        <span style={{color:"var(--outline)"}}>📅</span>
                        <input type="date" style={{border:"none",background:"transparent",padding:"14px 0",fontSize:14,color:"var(--on-surface)",outline:"none"}} value={date} onChange={e=>setDate(e.target.value)}/>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{borderRadius:0,padding:"14px 28px"}}>🔍 Search</button>
                </form>
            </div>
            <div style={{marginBottom:48}}>
                <h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>Recent Searches</h2>
                <div style={{display:"flex",gap:16}}>
                    {["FAST University, Lahore","Johar Town, Lahore"].map((s,i)=>(
                        <button key={i} onClick={()=>searchCity(s.split(",")[1]?.trim()||s)} className="card" style={{display:"flex",alignItems:"center",gap:12,padding:"12px 20px",cursor:"pointer",border:"1px solid var(--outline-variant)"}}>
                            <span style={{color:"var(--outline)"}}>🕐</span>
                            <div style={{textAlign:"left"}}><div style={{fontSize:14,fontWeight:500}}>{s}</div><div style={{fontSize:12,color:"var(--on-surface-variant)"}}>Any dates</div></div>
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <h2 style={{fontSize:20,fontWeight:600,marginBottom:20}}>Popular Cities</h2>
                <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
                    {cities.map((c,i)=>(
                        <div key={i} onClick={()=>searchCity(c.name)} style={{background:c.color,borderRadius:"var(--radius-lg)",padding:"140px 24px 24px",cursor:"pointer",color:"#fff",position:"relative",overflow:"hidden",transition:"transform 0.2s",gridColumn:i===0?"span 1":"span 1"}} onMouseEnter={e=>e.currentTarget.style.transform="scale(1.02)"} onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
                            <h3 style={{fontSize:24,fontWeight:700}}>{c.name}</h3>
                            <p style={{fontSize:14,opacity:0.8}}>{c.count} verified properties</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
