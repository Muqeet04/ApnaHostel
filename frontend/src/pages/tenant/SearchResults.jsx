import{useState,useEffect}from"react"
import{useSearchParams,Link}from"react-router-dom"
import{api}from"../../api/client"
export default function SearchResults(){
    const[params]=useSearchParams()
    const[results,setResults]=useState([])
    const[loading,setLoading]=useState(true)
    const[filters,setFilters]=useState({price_min:params.get("price_min")||"",price_max:params.get("price_max")||"",gender_type:"",is_ac:""})
    const[view,setView]=useState("grid")
    const city=params.get("city")||""
    const fetchResults=async()=>{
        setLoading(true)
        try{
            let q=`/api/search?`
            if(city)q+=`city=${encodeURIComponent(city)}&`
            if(filters.price_min)q+=`price_min=${filters.price_min}&`
            if(filters.price_max)q+=`price_max=${filters.price_max}&`
            if(filters.gender_type)q+=`gender_type=${filters.gender_type}&`
            if(filters.is_ac)q+=`is_ac=${filters.is_ac==="true"}&`
            const data=await api.get(q)
            setResults(data.results||[])
        }catch(err){console.error(err)}finally{setLoading(false)}
    }
    useEffect(()=>{fetchResults()},[city])
    const applyFilters=()=>fetchResults()
    return(
        <div className="animate-in" style={{display:"flex",gap:32}}>
            <aside style={{width:240,flexShrink:0}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
                    <h2 style={{fontSize:20,fontWeight:600}}>Filters</h2>
                    <button style={{fontSize:14,color:"var(--primary)",background:"none",border:"none",cursor:"pointer"}} onClick={()=>setFilters({price_min:"",price_max:"",gender_type:"",is_ac:""})}>Clear all</button>
                </div>
                <div style={{marginBottom:24}}>
                    <label className="label">Price Range (Monthly)</label>
                    <div style={{display:"flex",gap:8}}>
                        <input className="input" type="number" placeholder="$ Min" value={filters.price_min} onChange={e=>setFilters(p=>({...p,price_min:e.target.value}))} style={{width:"50%"}}/>
                        <input className="input" type="number" placeholder="$ Max" value={filters.price_max} onChange={e=>setFilters(p=>({...p,price_max:e.target.value}))} style={{width:"50%"}}/>
                    </div>
                </div>
                <div style={{marginBottom:24}}>
                    <label className="label">Property Type</label>
                    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                        {["boys","girls","co-living"].map(t=>(
                            <button key={t} className={`chip ${filters.gender_type===t?"chip-success":"chip-neutral"}`} onClick={()=>setFilters(p=>({...p,gender_type:p.gender_type===t?"":t}))} style={{cursor:"pointer",textTransform:"capitalize"}}>{t}</button>
                        ))}
                    </div>
                </div>
                <div style={{marginBottom:24}}>
                    <label className="label">Room Features</label>
                    <label style={{display:"flex",alignItems:"center",gap:8,fontSize:14,cursor:"pointer",marginBottom:8}}>
                        <input type="checkbox" checked={filters.is_ac==="true"} onChange={e=>setFilters(p=>({...p,is_ac:e.target.checked?"true":""}))} style={{accentColor:"var(--primary)"}}/>AC Room
                    </label>
                </div>
                <button onClick={applyFilters} className="btn btn-primary" style={{width:"100%",justifyContent:"center"}}>Apply Filters</button>
            </aside>
            <div style={{flex:1}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
                    <div>
                        <h1 style={{fontSize:24,fontWeight:600}}>Available Rooms</h1>
                        <p style={{color:"var(--on-surface-variant)",fontSize:14}}>Showing {results.length} properties{city?` in ${city}`:""}</p>
                    </div>
                    <div style={{display:"flex",gap:4,border:"1px solid var(--outline-variant)",borderRadius:"var(--radius)",overflow:"hidden"}}>
                        <button onClick={()=>setView("grid")} style={{padding:"8px 12px",fontSize:12,background:view==="grid"?"var(--primary)":"transparent",color:view==="grid"?"var(--on-primary)":"var(--on-surface)",border:"none",cursor:"pointer"}}>⊞ Grid</button>
                        <button onClick={()=>setView("list")} style={{padding:"8px 12px",fontSize:12,background:view==="list"?"var(--primary)":"transparent",color:view==="list"?"var(--on-primary)":"var(--on-surface)",border:"none",cursor:"pointer"}}>☰ List</button>
                    </div>
                </div>
                {loading?<p>Loading...</p>:results.length===0?<div className="card" style={{textAlign:"center",padding:60}}><p style={{fontSize:18,fontWeight:500}}>No rooms found</p><p style={{color:"var(--on-surface-variant)",marginTop:8}}>Try adjusting your filters</p></div>:(
                    <div style={{display:"grid",gridTemplateColumns:view==="grid"?"repeat(3,1fr)":"1fr",gap:20}}>
                        {results.map((r,i)=>(
                            <Link to={`/room/${r.id}`} key={i} className="card" style={{padding:0,overflow:"hidden",textDecoration:"none",color:"inherit"}}>
                                <div style={{height:200,background:"linear-gradient(135deg,var(--surface-container),var(--surface-container-high))",position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
                                    {r.room_images?.length>0?<img src={`http://localhost:8000${r.room_images[0]}`} alt="" style={{width:"100%",height:"100%",objectFit:"cover"}}/>:<span style={{fontSize:48,opacity:0.3}}>🏠</span>}
                                    {r.verification_status==="verified"&&<span className="badge" style={{background:"var(--primary)",color:"var(--on-primary)"}}>✓ Verified</span>}
                                    <span className="badge" style={{left:"auto",right:12,background:"var(--surface-container)",color:"var(--on-surface)",border:"1px solid var(--outline-variant)",textTransform:"capitalize"}}>{r.gender_type}</span>
                                </div>
                                <div style={{padding:16}}>
                                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                                        <div><h3 style={{fontSize:16,fontWeight:600}}>Room {r.room_number}</h3><p style={{fontSize:13,color:"var(--on-surface-variant)"}}>📍 {r.hostel_name}</p></div>
                                        <div style={{textAlign:"right"}}><span style={{fontSize:20,fontWeight:700,color:"var(--primary)"}}>${r.price_per_month}</span><span style={{fontSize:12,color:"var(--on-surface-variant)"}}>/month</span></div>
                                    </div>
                                    <div style={{display:"flex",gap:8,marginTop:12,flexWrap:"wrap"}}>
                                        {r.is_ac&&<span className="chip chip-neutral" style={{fontSize:11}}>❄ AC</span>}
                                        {r.amenities?.slice(0,2).map((a,j)=><span key={j} className="chip chip-neutral" style={{fontSize:11}}>{a}</span>)}
                                    </div>
                                    <div style={{display:"flex",gap:8,marginTop:16}}>
                                        <span className="btn btn-secondary btn-sm" style={{flex:1,justifyContent:"center"}}>View Details</span>
                                        <span className="btn btn-primary btn-sm" style={{flex:1,justifyContent:"center"}}>Book Now</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
